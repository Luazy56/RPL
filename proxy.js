/**
 * CORS Proxy for football-data.org API with Simple User Authentication
 * Run: npm run dev (or: node proxy.js)
 * Serves frontend on http://localhost:3001/
 * API proxy: http://localhost:3001/api/...
 * Auth endpoints: http://localhost:3001/auth/register, /auth/login, /auth/me, /auth/logout
 */

import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import sqlite3 from "sqlite3";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;
const TOKEN = process.env.FOOTBALL_DATA_TOKEN || "1da9e6820e5f410582096e8975aca4be";
const BASE_URL = "https://api.football-data.org/v4";
const JWT_SECRET = process.env.JWT_SECRET || "your-super-secret-jwt-key-change-in-production";
const JWT_EXPIRES_IN = "7d";

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// ============================================
// DATABASE INITIALIZATION
// ============================================
let db;

// Initialize database connection
function initDatabase() {
    return new Promise((resolve, reject) => {
        db = new sqlite3.Database(join(__dirname, "users.db"), (err) => {
            if (err) {
                console.error("Database connection error:", err);
                reject(err);
                return;
            }
            console.log("Database connected");

            // Enable WAL mode for better concurrency
            db.exec("PRAGMA journal_mode = WAL", (err) => {
                if (err) console.warn("WAL mode warning:", err);

                // Create tables
                db.exec(`
                    CREATE TABLE IF NOT EXISTS users (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        email TEXT UNIQUE NOT NULL,
                        password_hash TEXT NOT NULL,
                        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                        last_login DATETIME
                    );

                    CREATE TABLE IF NOT EXISTS sessions (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        user_id INTEGER NOT NULL,
                        token TEXT UNIQUE NOT NULL,
                        expires_at DATETIME NOT NULL,
                        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                    );

                    CREATE TABLE IF NOT EXISTS user_teams (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        user_id INTEGER NOT NULL,
                        team_id INTEGER NOT NULL,
                        team_name TEXT NOT NULL,
                        competition_id TEXT NOT NULL,
                        competition_name TEXT NOT NULL,
                        added_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                        UNIQUE(user_id, team_id)
                    );

                    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
                    CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token);
                    CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
                    CREATE INDEX IF NOT EXISTS idx_user_teams_user_id ON user_teams(user_id);
                `, (err) => {
                    if (err) {
                        console.error("Table creation error:", err);
                        reject(err);
                        return;
                    }
                    console.log("Database initialized");
                    resolve();
                });
            });
        });
    });
}

// ============================================
// DATABASE HELPER FUNCTIONS
// ============================================

// Helper to promisify db.run
function dbRun(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function(err) {
            if (err) reject(err);
            else resolve({ lastID: this.lastID, changes: this.changes });
        });
    });
}

// Helper to promisify db.get
function dbGet(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
}

/**
 * Create a new user (email + password only)
 * @param {string} email - User's email
 * @param {string} password - Plain text password (will be hashed)
 * @returns {Object} Created user object (without password_hash)
 */
async function createUser(email, password) {
    const password_hash = bcrypt.hashSync(password, 10);
    const result = await dbRun(
        "INSERT INTO users (email, password_hash) VALUES (?, ?)",
        [email.toLowerCase().trim(), password_hash]
    );
    return getUserById(result.lastID);
}

/**
 * Find user by email with password hash
 * @param {string} email
 * @returns {Object|null} User object or null
 */
async function getUserByEmailWithHash(email) {
    return await dbGet(
        "SELECT * FROM users WHERE email = ?",
        email.toLowerCase().trim()
    ) || null;
}

/**
 * Find user by ID (without password hash)
 * @param {number} id
 * @returns {Object|null} User object or null
 */
async function getUserById(id) {
    return await dbGet(
        "SELECT id, email, created_at, last_login FROM users WHERE id = ?",
        id
    ) || null;
}

/**
 * Verify user password
 * @param {Object} user - User object from database
 * @param {string} password - Plain text password to verify
 * @returns {boolean}
 */
function verifyPassword(user, password) {
    return bcrypt.compareSync(password, user.password_hash);
}

/**
 * Update user's last_login timestamp
 * @param {number} userId
 */
async function updateLastLogin(userId) {
    await dbRun(
        "UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?",
        [userId]
    );
}

/**
 * Create a new session token for user
 * @param {number} userId
 * @returns {string} JWT token
 */
async function createSession(userId) {
    const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(); // 7 days

    await dbRun(
        "INSERT INTO sessions (user_id, token, expires_at) VALUES (?, ?, ?)",
        [userId, token, expiresAt]
    );

    return token;
}

/**
 * Validate session token and return user
 * @param {string} token
 * @returns {Object|null} User object or null if invalid
 */
async function validateSession(token) {
    if (!token) return null;

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        const session = await dbGet(
            "SELECT * FROM sessions WHERE token = ? AND expires_at > CURRENT_TIMESTAMP",
            token
        );

        if (!session) return null;

        return getUserById(decoded.userId);
    } catch (error) {
        return null;
    }
}

/**
 * Delete session (logout)
 * @param {string} token
 * @returns {boolean}
 */
async function deleteSession(token) {
    const result = await dbRun("DELETE FROM sessions WHERE token = ?", [token]);
    return result.changes > 0;
}

/**
 * Clean up expired sessions
 */
async function cleanupExpiredSessions() {
    await dbRun("DELETE FROM sessions WHERE expires_at <= CURRENT_TIMESTAMP", []);
}

// ============================================
// USER TEAMS HELPER FUNCTIONS
// ============================================

/**
 * Add a favorite team for a user
 * @param {number} userId
 * @param {Object} teamData - { team_id, team_name, competition_id, competition_name }
 * @returns {Object} Created user_team entry
 */
async function addUserTeam(userId, teamData) {
    const { team_id, team_name, competition_id, competition_name } = teamData;
    await dbRun(
        `INSERT OR REPLACE INTO user_teams (user_id, team_id, team_name, competition_id, competition_name)
         VALUES (?, ?, ?, ?, ?)`,
        [userId, team_id, team_name, competition_id, competition_name]
    );
    return getUserTeam(userId, team_id);
}

/**
 * Get user's favorite teams
 * @param {number} userId
 * @returns {Array} Array of team objects
 */
async function getUserTeams(userId) {
    return await new Promise((resolve, reject) => {
        db.all(
            "SELECT * FROM user_teams WHERE user_id = ? ORDER BY added_at DESC",
            [userId],
            (err, rows) => {
                if (err) reject(err);
                else resolve(rows || []);
            }
        );
    });
}

/**
 * Get a specific user team
 * @param {number} userId
 * @param {number} teamId
 * @returns {Object|null}
 */
async function getUserTeam(userId, teamId) {
    return await dbGet(
        "SELECT * FROM user_teams WHERE user_id = ? AND team_id = ?",
        [userId, teamId]
    ) || null;
}

/**
 * Remove a favorite team
 * @param {number} userId
 * @param {number} teamId
 * @returns {boolean}
 */
async function removeUserTeam(userId, teamId) {
    const result = await dbRun("DELETE FROM user_teams WHERE user_id = ? AND team_id = ?", [userId, teamId]);
    return result.changes > 0;
}

// Run cleanup on startup
async function initializeAuth() {
    await initDatabase();
    await cleanupExpiredSessions();
    console.log("Auth system initialized");
}

// ============================================
// MIDDLEWARE
// ============================================

/**
 * Authentication middleware - attaches user to req if valid token
 */
async function authMiddleware(req, res, next) {
    const token = req.cookies?.token || req.headers.authorization?.replace("Bearer ", "");
    const user = await validateSession(token);

    if (user) {
        req.user = user;
        req.token = token;
    }
    next();
}

/**
 * Require authentication middleware
 */
function requireAuth(req, res, next) {
    if (!req.user) {
        return res.status(401).json({ error: "Authentication required" });
    }
    next();
}

// ============================================
// AUTH ROUTES (SIMPLE - email/password only)
// ============================================

// Register new user - SIMPLE (email + password only)
app.post("/auth/register", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required" });
        }

        if (password.length < 6) {
            return res.status(400).json({ error: "Password must be at least 6 characters" });
        }

        const existingUser = await getUserByEmailWithHash(email);
        if (existingUser) {
            return res.status(409).json({ error: "Email already registered" });
        }

        const user = await createUser(email, password);
        const token = await createSession(user.id);

        // Set HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.status(201).json({ user, token });
    } catch (error) {
        console.error("[AUTH] Register error:", error);
        res.status(500).json({ error: "Registration failed" });
    }
});

// Login user - SIMPLE
app.post("/auth/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required" });
        }

        const user = await getUserByEmailWithHash(email);
        if (!user || !verifyPassword(user, password)) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        await updateLastLogin(user.id);
        const token = await createSession(user.id);

        // Return user without password_hash
        const { password_hash, ...userWithoutHash } = user;

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.json({ user: userWithoutHash, token });
    } catch (error) {
        console.error("[AUTH] Login error:", error);
        res.status(500).json({ error: "Login failed" });
    }
});

// Get current user (check session)
app.get("/auth/me", authMiddleware, (req, res) => {
    if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
    }
    res.json({ user: req.user });
});

// Logout
app.post("/auth/logout", authMiddleware, async (req, res) => {
    if (req.token) {
        await deleteSession(req.token);
    }
    res.clearCookie("token");
    res.json({ success: true });
});

// ============================================
// USER TEAMS ENDPOINTS (protected)
// ============================================

// Get user's favorite teams
app.get("/api/user/teams", authMiddleware, requireAuth, async (req, res) => {
    try {
        const teams = await getUserTeams(req.user.id);
        res.json({ teams });
    } catch (error) {
        console.error("[TEAMS] Get teams error:", error);
        res.status(500).json({ error: "Failed to get teams" });
    }
});

// Add favorite team
app.post("/api/user/teams", authMiddleware, requireAuth, async (req, res) => {
    try {
        const { team_id, team_name, competition_id, competition_name } = req.body;

        if (!team_id || !team_name || !competition_id || !competition_name) {
            return res.status(400).json({ error: "team_id, team_name, competition_id, competition_name are required" });
        }

        const team = await addUserTeam(req.user.id, { team_id, team_name, competition_id, competition_name });
        res.status(201).json({ team });
    } catch (error) {
        console.error("[TEAMS] Add team error:", error);
        res.status(500).json({ error: "Failed to add team" });
    }
});

// Remove favorite team
app.delete("/api/user/teams/:teamId", authMiddleware, requireAuth, async (req, res) => {
    try {
        const teamId = parseInt(req.params.teamId);
        if (isNaN(teamId)) {
            return res.status(400).json({ error: "Invalid team ID" });
        }

        const success = await removeUserTeam(req.user.id, teamId);
        if (!success) {
            return res.status(404).json({ error: "Team not found" });
        }
        res.json({ success: true });
    } catch (error) {
        console.error("[TEAMS] Remove team error:", error);
        res.status(500).json({ error: "Failed to remove team" });
    }
});

// Get team info + matches + standings (comprehensive team profile)
app.get("/api/teams/:teamId/profile", authMiddleware, async (req, res) => {
    try {
        const teamId = parseInt(req.params.teamId);
        if (isNaN(teamId)) {
            return res.status(400).json({ error: "Invalid team ID" });
        }

        const competitionId = req.query.competition_id || 'PL';
        const season = req.query.season || '2026';

        // Fetch team info, upcoming matches, previous matches, and standings
        const [teamInfo, upcomingMatches, previousMatches, standings] = await Promise.all([
            fetch(`${BASE_URL}/teams/${teamId}`, {
                headers: { "X-Auth-Token": TOKEN, "Accept": "application/json" }
            }).then(r => r.json()).catch(() => null),
            fetch(`${BASE_URL}/teams/${teamId}/matches?status=SCHEDULED&limit=10&season=${season}`, {
                headers: { "X-Auth-Token": TOKEN, "Accept": "application/json" }
            }).then(r => r.json()).catch(() => ({ matches: [] })),
            fetch(`${BASE_URL}/teams/${teamId}/matches?status=FINISHED&limit=10&season=${season}`, {
                headers: { "X-Auth-Token": TOKEN, "Accept": "application/json" }
            }).then(r => r.json()).catch(() => ({ matches: [] })),
            fetch(`${BASE_URL}/competitions/${competitionId}/standings?season=${season}`, {
                headers: { "X-Auth-Token": TOKEN, "Accept": "application/json" }
            }).then(r => r.json()).catch(() => null)
        ]);

        // Find team's position in standings
        let teamStanding = null;
        if (standings?.standings?.[0]?.table) {
            teamStanding = standings.standings[0].table.find(t => t.team.id === teamId) || null;
        }

        res.json({
            team: teamInfo,
            upcoming_matches: upcomingMatches.matches || [],
            previous_matches: previousMatches.matches || [],
            standing: teamStanding,
            competition_id: competitionId,
            season
        });
    } catch (error) {
        console.error("[TEAMS] Profile error:", error);
        res.status(500).json({ error: "Failed to get team profile" });
    }
});

// ============================================
// PROXY ENDPOINTS (with optional auth)
// ============================================

// Proxy endpoint for football-data.org
app.get("/api/*", authMiddleware, async (req, res) => {
    try {
        const path = req.params[0];
        const queryString = new URLSearchParams(req.query).toString();
        const url = `${BASE_URL}/${path}${queryString ? "?" + queryString : ""}`;

        console.log(`[PROXY] ${req.method} ${url} ${req.user ? `(user: ${req.user.email})` : "(unauthenticated)"}`);

        const response = await fetch(url, {
            headers: {
                "X-Auth-Token": TOKEN,
                "Accept": "application/json"
            }
        });

        const data = await response.json();

        // Forward rate limit headers
        const ratelimitRemaining = response.headers.get("x-requests-available-minute");
        if (ratelimitRemaining) {
            res.set("X-RateLimit-Remaining", ratelimitRemaining);
        }

        const ratelimitReset = response.headers.get("x-requests-available-daily");
        if (ratelimitReset) {
            res.set("X-RateLimit-Reset", ratelimitReset);
        }

        res.json(data);
    } catch (error) {
        console.error("[PROXY] Error:", error);
        res.status(500).json({ error: error.message });
    }
});

// ============================================
// STATIC FILES & SPA FALLBACK
// ============================================

// Serve static files
app.use(express.static(__dirname));

// SPA fallback
app.get("*", (req, res) => {
    res.sendFile(join(__dirname, "index.html"));
});

// Initialize database and start server
initializeAuth().then(() => {
    const server = app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
        console.log(`   API proxy: http://localhost:${PORT}/api/...`);
        console.log(`   Auth API:  http://localhost:${PORT}/auth/...`);
        console.log(`   Frontend:  http://localhost:${PORT}/`);
        console.log(`   Database:  ${join(__dirname, "users.db")}`);
    });

    server.on('error', (err) => {
        console.error('Server error:', err);
    });

    process.on('uncaughtException', (err) => {
        console.error('Uncaught Exception:', err);
    });

    process.on('unhandledRejection', (reason, promise) => {
        console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    });
}).catch(err => {
    console.error("Failed to initialize database:", err);
    process.exit(1);
});