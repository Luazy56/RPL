/**
 * Live Sports Channels - Main Application
 * Video background + Channel iframes + Glow cycling + League table + Simple Auth
 */

// ============================================
// CONFIGURATION
// ============================================
const CONFIG = {
    // Proxy runs on port 3001 (Node.js Express proxy) at /api/
    proxyBase: 'http://localhost:3001/api',
    apiToken: '1da9e6820e5f410582096e8975aca4be',

    // Leagues available in football-data.org free tier
    leagues: [
        { id: 'PL', name: 'Premier League', country: 'England', icon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', season: '2026' },
        { id: 'PD', name: 'La Liga', country: 'Spain', icon: '🇪🇸', season: '2026' },
        { id: 'BL1', name: 'Bundesliga', country: 'Germany', icon: '🇩🇪', season: '2026' },
        { id: 'SA', name: 'Serie A', country: 'Italy', icon: '🇮🇹', season: '2026' },
        { id: 'FL1', name: 'Ligue 1', country: 'France', icon: '🇫🇷', season: '2026' },
        { id: 'DED', name: 'Eredivisie', country: 'Netherlands', icon: '🇳🇱', season: '2026' },
        { id: 'ELC', name: 'Championship', country: 'England', icon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', season: '2026' },
        { id: 'PPL', name: 'Primeira Liga', country: 'Portugal', icon: '🇵🇹', season: '2026' },
        { id: 'BSA', name: 'Brasileirão', country: 'Brazil', icon: '🇧🇷', season: '2026' },
        { id: 'CL', name: 'UEFA Champions League', country: 'Europe', icon: '🏆', season: '2026' }
    ],

    // Video Channels
    channels: [
        { id: 1, name: "PREMIER SPORTS 1", icon: "⚽", category: "sports", url: "https://sporrtsonline.top/channels/hd/hd1.php" },
        { id: 2, name: "PREMIER SPORTS 2", icon: "⚽", category: "sports", url: "https://sporrtsonline.top/channels/hd/hd1.php" },
        { id: 3, name: "PREMIER SPORTS 3", icon: "⚽", category: "sports", url: "https://sporrtsonline.top/channels/hd/hd2.php" },
        { id: 4, name: "SKY SPORTS PREMIER LEAGUE", icon: "🔴", category: "premier_league", url: "https://sporrtsonline.top/channels/hd/hd2.php" },
        { id: 5, name: "SKY SPORTS MAIN", icon: "📺", category: "sports", url: "https://sporrtsonline.top/channels/hd/hd9.php" },
        { id: 6, name: "LALIGA", icon: "⚽", category: "sports", url: "https://sporrtsonline.top/channels/hd/hd5.php" },
        { id: 7, name: "SKY SPORTS TENNIS", icon: "🎾", category: "tennis", url: "https://sporrtsonline.top/channels/hd/hd6.php" },
        { id: 8, name: "SKY SPORTS F1", icon: "🏎️", category: "f1", url: "https://sporrtsonline.top/channels/pt/sporttv1.php" },
        { id: 9, name: "NBA", icon: "🏀", category: "basketball", url: "https://sporrtsonline.top/channels/hd/hd4.php" },
        { id: 10, name: "NBC SPORTS", icon: "🔘", category: "football", url: "https://sporrtsonline.top/channels/hd/hd9.php" },
        { id: 11, name: "MATCH TV", icon: "⚽", category: "football", url: "https://sporrtsonline.top/channels/hd/hd3.php" }
    ],

    // Glow Themes for Channel Boxes
    glowThemes: [
        'linear-gradient(135deg, #6a11cb, #2575fc)',
        'linear-gradient(135deg, #f093fb, #f5576c)',
        'linear-gradient(135deg, #4facfe, #00f2fe)',
        'linear-gradient(135deg, #43e97b, #38f9d7)',
        'linear-gradient(135deg, #fa709a, #fee140)',
        'linear-gradient(135deg, #ff9a9e, #fecfef)',
        'linear-gradient(135deg, #a8edea, #fed6e3)',
        'linear-gradient(135deg, #a1c4fd, #c2e9fb)',
        'linear-gradient(135deg, #ffecd2, #fcb69f)',
        'linear-gradient(135deg, #d299c2, #fef9d7)',
        'linear-gradient(135deg, #84fab0, #8fd3f4)',
        'linear-gradient(135deg, #ff9a9e, #fad0c4)',
        'linear-gradient(135deg, #a18cd1, #fbc2eb)',
        'linear-gradient(135deg, #fad0c4, #ffd1ff)',
        'linear-gradient(135deg, #96fbc4, #f9f586)',
        'linear-gradient(135deg, #ffefba, #ffffff)',
    ],

    // Team Crest Fallback (TheSportsDB)
    teamCrests: {
        'Arsenal FC': 'https://www.thesportsdb.com/images/media/team/badge/arsenal.png',
        'Aston Villa FC': 'https://www.thesportsdb.com/images/media/team/badge/aston_villa.png',
        'Bournemouth': 'https://www.thesportsdb.com/images/media/team/badge/bournemouth.png',
        'Brentford FC': 'https://www.thesportsdb.com/images/media/team/badge/brentford.png',
        'Brighton & Hove Albion FC': 'https://www.thesportsdb.com/images/media/team/badge/brighton.png',
        'Burnley FC': 'https://www.thesportsdb.com/images/media/team/badge/burnley.png',
        'Chelsea FC': 'https://www.thesportsdb.com/images/media/team/badge/chelsea.png',
        'Crystal Palace FC': 'https://www.thesportsdb.com/images/media/team/badge/crystal_palace.png',
        'Everton FC': 'https://www.thesportsdb.com/images/media/team/badge/everton.png',
        'Fulham FC': 'https://www.thesportsdb.com/images/media/team/badge/fulham.png',
        'Liverpool FC': 'https://www.thesportsdb.com/images/media/team/badge/liverpool.png',
        'Luton Town FC': 'https://www.thesportsdb.com/images/media/team/badge/luton_town.png',
        'Manchester City FC': 'https://www.thesportsdb.com/images/media/team/badge/manchester_city.png',
        'Manchester United FC': 'https://www.thesportsdb.com/images/media/team/badge/manchester_united.png',
        'Newcastle United FC': 'https://www.thesportsdb.com/images/media/team/badge/newcastle_united.png',
        'Nottingham Forest FC': 'https://www.thesportsdb.com/images/media/team/badge/nottingham_forest.png',
        'Sheffield United FC': 'https://www.thesportsdb.com/images/media/team/badge/sheffield_united.png',
        'Tottenham Hotspur FC': 'https://www.thesportsdb.com/images/media/team/badge/tottenham_hotspur.png',
        'West Ham United FC': 'https://www.thesportsdb.com/images/media/team/badge/west_ham.png',
        'Wolverhampton Wanderers FC': 'https://www.thesportsdb.com/images/media/team/badge/wolverhampton.png',
        'Leicester City FC': 'https://www.thesportsdb.com/images/media/team/badge/leicester_city.png',
        'Leeds United FC': 'https://www.thesportsdb.com/images/media/team/badge/leeds_united.png',
        'Southampton FC': 'https://www.thesportsdb.com/images/media/team/badge/southampton.png',
        'Ipswich Town FC': 'https://www.thesportsdb.com/images/media/team/badge/ipswich_town.png',
        'Sunderland AFC': 'https://www.thesportsdb.com/images/media/team/badge/sunderland.png',
        'Coventry City FC': 'https://www.thesportsdb.com/images/media/team/badge/coventry_city.png',
        'Hull City AFC': 'https://www.thesportsdb.com/images/media/team/badge/hull_city.png',
    },

    settings: {
        glowCycleInterval: 3000,
        toastDuration: 3000,
        maxRetries: 3,
        retryDelay: 1000
    },

    // Auth API base URL (same as proxy)
    authBase: 'http://localhost:3001/auth'
};

// ============================================
// SIMPLE AUTH SERVICE (email + password only)
// ============================================
class AuthService {
    constructor(config) {
        this.config = config;
        this.tokenKey = 'football_auth_token';
        this.userKey = 'football_auth_user';
    }

    // Get stored token
    getToken() {
        return localStorage.getItem(this.tokenKey);
    }

    // Get stored user
    getStoredUser() {
        try {
            const userStr = localStorage.getItem(this.userKey);
            return userStr ? JSON.parse(userStr) : null;
        } catch {
            return null;
        }
    }

    // Check if user is authenticated (has valid token in localStorage)
    isAuthenticated() {
        const token = this.getToken();
        const user = this.getStoredUser();
        return !!(token && user);
    }

    // Get current user from localStorage
    getCurrentUser() {
        return this.getStoredUser();
    }

    // Register new user (SIMPLE - email + password only)
    async register(email, password) {
        const response = await fetch(`${this.config.authBase}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Registration failed');
        }

        // Store token and user
        this.setAuth(data.token, data.user);
        return data;
    }

    // Login user (SIMPLE)
    async login(email, password) {
        const response = await fetch(`${this.config.authBase}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Login failed');
        }

        // Store token and user
        this.setAuth(data.token, data.user);
        return data;
    }

    // Logout user
    async logout() {
        const token = this.getToken();
        try {
            await fetch(`${this.config.authBase}/logout`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include'
            });
        } catch (e) {
            console.warn('Logout request failed:', e);
        }
        this.clearAuth();
    }

    // Validate session with server
    async validateSession() {
        const token = this.getToken();
        if (!token) return null;

        try {
            const response = await fetch(`${this.config.authBase}/me`, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                credentials: 'include'
            });

            const data = await response.json();

            if (!response.ok) {
                this.clearAuth();
                return null;
            }

            // Update stored user
            this.setUser(data.user);
            return data.user;
        } catch (error) {
            console.warn('Session validation failed:', error);
            this.clearAuth();
            return null;
        }
    }

    // Store auth data in localStorage
    setAuth(token, user) {
        localStorage.setItem(this.tokenKey, token);
        localStorage.setItem(this.userKey, JSON.stringify(user));
    }

    // Update stored user only
    setUser(user) {
        localStorage.setItem(this.userKey, JSON.stringify(user));
    }

    // Clear auth data
    clearAuth() {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem(this.userKey);
    }

    // Get auth header for API requests
    getAuthHeader() {
        const token = this.getToken();
        return token ? { 'Authorization': `Bearer ${token}` } : {};
    }
}

// ============================================
// STATE
// ============================================
const State = {
    videoBg: { playing: true, muted: true },
    channels: { list: [], videoStates: new Map() },
    table: { data: null, loading: false, currentLeague: null },
    scorers: { data: null, loading: false },
    matches: { data: null, loading: false },
    ui: { currentGlowIndex: 0, glowInterval: null, deviceType: 'Unknown', currentTab: 'standings' }
};

// ============================================
// API SERVICE
// ============================================
class ApiService {
    constructor(config, authService) {
        this.config = config;
        this.auth = authService;
    }

    async fetchWithRetry(url, options = {}, retries = CONFIG.settings.maxRetries) {
        for (let i = 0; i <= retries; i++) {
            try {
                const response = await fetch(url, {
                    ...options,
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                        'X-Auth-Token': this.config.apiToken,
                        ...this.auth.getAuthHeader(),
                        ...options.headers
                    }
                });

                if (!response.ok) {
                    const text = await response.text();
                    throw new Error(`HTTP ${response.status}: ${text}`);
                }
                return await response.json();
            } catch (error) {
                if (i === retries) throw error;
                await new Promise(r => setTimeout(r, CONFIG.settings.retryDelay * (i + 1)));
            }
        }
    }

    async fetchStandings(competitionCode, season) {
        const url = `${this.config.proxyBase}/competitions/${competitionCode}/standings?season=${season}`;
        return this.fetchWithRetry(url);
    }

    async fetchScorers(competitionCode, season, limit = 10) {
        const url = `${this.config.proxyBase}/competitions/${competitionCode}/scorers?season=${season}&limit=${limit}`;
        return this.fetchWithRetry(url);
    }

    async fetchMatches(competitionCode, season, status = 'SCHEDULED', limit = 20) {
        const url = `${this.config.proxyBase}/competitions/${competitionCode}/matches?season=${season}&status=${status}&limit=${limit}`;
        return this.fetchWithRetry(url);
    }
}

// ============================================
// UI CONTROLLER (SIMPLE - no team/profile stuff)
// ============================================
class UIController {
    constructor(apiService) {
        this.api = apiService;
        this.elements = {};
        this.initElements();
    }

    initElements() {
        this.elements = {
            videoBg: document.getElementById('videoBackground'),
            videoOverlay: document.getElementById('videoOverlay'),
            plTableBody: document.getElementById('plTableBody'),
            scorersTableBody: document.getElementById('scorersTableBody'),
            matchesTableBody: document.getElementById('matchesTableBody'),
            tableTitle: document.getElementById('tableTitle'),
            leagueSelector: document.getElementById('leagueSelector'),
            allChannelsContainer: document.getElementById('allChannelsContainer'),
            toastContainer: document.getElementById('toastContainer'),
            deviceInfo: document.getElementById('deviceInfo'),
            standingsView: document.getElementById('standingsView'),
            scorersView: document.getElementById('scorersView'),
            matchesView: document.getElementById('matchesView'),
            // Auth elements
            authContainer: document.getElementById('authContainer'),
            authModal: document.getElementById('authModal'),
            authModalTitle: document.getElementById('authModalTitle'),
            authForm: document.getElementById('authForm'),
            authEmail: document.getElementById('authEmail'),
            authPassword: document.getElementById('authPassword'),
            authSubmit: document.getElementById('authSubmit'),
            authSwitch: document.getElementById('authSwitch'),
            authSwitchText: document.getElementById('authSwitchText'),
            authError: document.getElementById('authError'),
            authClose: document.getElementById('authClose'),
            userAvatar: document.getElementById('userAvatar'),
            userEmail: document.getElementById('userEmail'),
            logoutBtn: document.getElementById('logoutBtn'),
            // Profile elements
            profilePanel: document.getElementById('profilePanel'),
            profilePanelOverlay: document.getElementById('profilePanelOverlay'),
            profileClose: document.getElementById('profileClose'),
            profileTabs: document.getElementById('profileTabs'),
            profileTeamList: document.getElementById('profileTeamList'),
            profileAvailableTeams: document.getElementById('profileAvailableTeams'),
            profileCompetitionSelect: document.getElementById('profileCompetitionSelect'),
            profileLoadTeamsBtn: document.getElementById('profileLoadTeamsBtn'),
            profileTeamInfo: document.getElementById('profileTeamInfo'),
            profileUpcomingMatches: document.getElementById('profileUpcomingMatches'),
            profilePreviousMatches: document.getElementById('profilePreviousMatches'),
        };
    }

    // Toast (disabled)
    showToast(message, type = 'info', duration = CONFIG.settings.toastDuration) {
        // Disabled - no popup notifications
    }

    // ============================================
    // AUTHENTICATION UI (SIMPLE)
    // ============================================

    // Update auth UI based on user state
    updateAuthUI(user) {
        const { authContainer, userAvatar, userEmail, logoutBtn } = this.elements;
        if (!authContainer) return;

        if (user) {
            authContainer.classList.add('authenticated');
            if (userEmail) userEmail.textContent = user.email;
            if (userAvatar) userAvatar.textContent = user.email.charAt(0).toUpperCase();
            if (logoutBtn) {
                logoutBtn.onclick = () => app.handleLogout();
            }
        } else {
            authContainer.classList.remove('authenticated');
        }
    }

    // Open auth modal (login or register)
    openAuthModal(mode = 'login', pendingVideoIndex = null) {
        const { authModal, authModalTitle, authForm, authEmail, authPassword,
                authSubmit, authSwitch, authSwitchText, authError, authClose } = this.elements;
        if (!authModal) return;

        this.pendingVideoIndex = pendingVideoIndex;

        // Set mode
        const isLogin = mode === 'login';
        authModalTitle.textContent = isLogin ? '🔐 Login to Watch' : '📝 Create Account';
        authSubmit.textContent = isLogin ? 'Login' : 'Create Account';
        authSwitchText.innerHTML = isLogin
            ? `Don't have an account? <span id="authSwitchLink">Sign up</span>`
            : `Already have an account? <span id="authSwitchLink">Login</span>`;
        authError.textContent = '';
        authError.classList.remove('show');
        authEmail.value = '';
        authPassword.value = '';

        // No team selection dropdown - simple email/password only

        // Switch link handler
        const switchLink = document.getElementById('authSwitchLink');
        if (switchLink) {
            switchLink.onclick = (e) => {
                e.preventDefault();
                this.openAuthModal(isLogin ? 'register' : 'login', pendingVideoIndex);
            };
        }

        // Form submit
        authForm.onsubmit = (e) => this.handleAuthSubmit(e, isLogin);

        // Close button
        if (authClose) {
            authClose.onclick = () => this.closeAuthModal();
        }

        // Click outside to close
        authModal.onclick = (e) => {
            if (e.target === authModal) this.closeAuthModal();
        };

        // Show modal
        authModal.classList.add('show');
        setTimeout(() => authEmail.focus(), 100);
    }

    closeAuthModal() {
        const { authModal } = this.elements;
        if (authModal) {
            authModal.classList.remove('show');
        }
        this.pendingVideoIndex = null;
    }

    async handleAuthSubmit(event, isLogin) {
        event.preventDefault();

        const { authEmail, authPassword, authSubmit, authError } = this.elements;
        const email = authEmail.value.trim();
        const password = authPassword.value;

        if (!email || !password) {
            this.showAuthError('Please fill in all fields');
            return;
        }

        if (password.length < 6) {
            this.showAuthError('Password must be at least 6 characters');
            return;
        }

        authSubmit.disabled = true;
        authSubmit.textContent = isLogin ? 'Logging in...' : 'Creating account...';

        try {
            if (isLogin) {
                await app.auth.login(email, password);
            } else {
                await app.auth.register(email, password);
            }

            // Success
            const user = app.auth.getCurrentUser();
            this.updateAuthUI(user);
            this.closeAuthModal();
            this.showToast(isLogin ? 'Welcome back!' : 'Account created!', 'success');

            // If there was a pending video, show it now
            if (this.pendingVideoIndex !== null) {
                const index = this.pendingVideoIndex;
                this.pendingVideoIndex = null;
                setTimeout(() => this.showVideo(index), 100);
            }
        } catch (error) {
            this.showAuthError(error.message);
        } finally {
            authSubmit.disabled = false;
            authSubmit.textContent = isLogin ? 'Login' : 'Create Account';
        }
    }

    showAuthError(message) {
        const { authError } = this.elements;
        if (authError) {
            authError.textContent = message;
            authError.classList.add('show');
        }
    }

    // ============================================
    // PROFILE / FAVORITE TEAMS UI
    // ============================================

    // Open profile modal
    openProfilePanel() {
        const { profileModal, profileTeamList, profileTabs, profilePanelOverlay } = this.elements;
        const panel = document.getElementById('profilePanel');
        const overlay = document.getElementById('profilePanelOverlay');
        if (!panel) return;

        // Reset to first tab
        this.profileActiveTab = 'teams';
        this.updateProfileTabs();

        // Load user's favorite teams
        this.loadProfileTeams();

        // Initialize all teams cache for search
        this.initializeProfileTeams();

        // Show panel
        panel.classList.add('open');
        if (overlay) overlay.classList.add('show');

        // Close handlers
        if (this.elements.profileClose) {
            this.elements.profileClose.onclick = () => this.closeProfilePanel();
        }
    }

    closeProfilePanel() {
        const panel = document.getElementById('profilePanel');
        const overlay = document.getElementById('profilePanelOverlay');
        if (panel) panel.classList.remove('open');
        if (overlay) overlay.classList.remove('show');
    }

    updateProfileTabs() {
        const { profileTabs, profileTeamList, profileTeamInfo, profileUpcomingMatches, profilePreviousMatches } = this.elements;
        if (!profileTabs) return;

        const tabs = ['teams', 'info', 'upcoming', 'previous'];
        tabs.forEach(tab => {
            const btn = document.getElementById(`profileTab${tab.charAt(0).toUpperCase() + tab.slice(1)}`);
            const view = document.getElementById(`profileView${tab.charAt(0).toUpperCase() + tab.slice(1)}`);
            if (btn) btn.classList.toggle('active', tab === this.profileActiveTab);
            if (view) view.classList.toggle('hidden', tab !== this.profileActiveTab);
        });

        // Load data for active tab
        if (this.profileActiveTab === 'info') this.loadSelectedTeamProfile();
        else if (this.profileActiveTab === 'upcoming') this.loadSelectedTeamUpcoming();
        else if (this.profileActiveTab === 'previous') this.loadSelectedTeamPrevious();
    }

    switchProfileTab(tab) {
        this.profileActiveTab = tab;
        this.updateProfileTabs();
    }

    // Load user's favorite teams
    async loadProfileTeams() {
        const { profileTeamList } = this.elements;
        if (!profileTeamList) return;

        try {
            const token = app.auth.getToken();
            const res = await fetch(`${CONFIG.authBase}/../api/user/teams`, {
                headers: { 'Authorization': `Bearer ${token}` },
                credentials: 'include'
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Failed to load teams');

            if (data.teams.length === 0) {
                profileTeamList.innerHTML = `
                    <div style="text-align:center;padding:40px;opacity:0.7;">
                        <div style="font-size:48px;margin-bottom:16px;">⚽</div>
                        <div>No favorite teams yet</div>
                        <button onclick="app.ui.searchAndAddTeam()" style="margin-top:16px;padding:10px 20px;background:#6a11cb;border:none;border-radius:8px;color:white;cursor:pointer;">
                            🔍 Search & Add Team
                        </button>
                    </div>`;
                return;
            }

            profileTeamList.innerHTML = data.teams.map(team => `
                <div class="profile-team-item" data-team-id="${team.team_id}" data-competition="${team.competition_id}">
                    <div class="profile-team-info">
                        ${team.team_name ? `<img src="https://crests.football-data.org/${team.team_id}.png" alt="${team.team_name}" class="profile-team-crest" onerror="this.src='https://www.thesportsdb.com/images/media/team/badge/${team.team_name.toLowerCase().replace(/ /g, '_')}.png'">` : ''}
                        <div>
                            <strong>${team.team_name}</strong>
                            <span style="font-size:12px;opacity:0.7;">${team.competition_name}</span>
                        </div>
                    </div>
                    <div class="profile-team-actions">
                        <button class="profile-btn-view" onclick="app.ui.selectProfileTeam(${team.team_id}, '${team.competition_id}')">View</button>
                        <button class="profile-btn-remove" onclick="app.ui.removeProfileTeam(${team.team_id})">Remove</button>
                    </div>
                </div>
            `).join('');
        } catch (error) {
            profileTeamList.innerHTML = `<div style="text-align:center;padding:40px;color:#ff6b6b;">Failed to load teams: ${error.message}</div>`;
        }
    }

    // Load available teams from API for selection
    async loadAvailableTeams() {
        const { profileAvailableTeams, profileCompetitionSelect, profileLoadTeamsBtn } = this.elements;
        if (!profileAvailableTeams) return;

        const competitionId = profileCompetitionSelect?.value || 'PL';
        profileLoadTeamsBtn.textContent = 'Loading...';
        profileLoadTeamsBtn.disabled = true;

        try {
            const token = app.auth.getToken();
            const res = await fetch(`${CONFIG.proxyBase}/competitions/${competitionId}/teams`, {
                headers: { 'Authorization': `Bearer ${token}` },
                credentials: 'include'
            });
            const data = await res.json();

            if (data.teams && data.teams.length > 0) {
                // Check which teams are already in user's favorites
                const userTeamsRes = await fetch(`${CONFIG.authBase}/../api/user/teams`, {
                    headers: { 'Authorization': `Bearer ${token}` },
                    credentials: 'include'
                });
                const userTeamsData = await userTeamsRes.json();
                const favoriteTeamIds = new Set((userTeamsData.teams || []).map(t => t.team_id));

                profileAvailableTeams.innerHTML = data.teams.map(team => {
                    const isFavorite = favoriteTeamIds.has(team.id);
                    return `
                        <div class="profile-team-search-result" data-team-id="${team.id}" style="display: flex; align-items: center; gap: 10px; padding: 10px; background: rgba(255,255,255,0.03); border-radius: 8px; margin-bottom: 8px;">
                            <img src="${team.crest || `https://crests.football-data.org/${team.id}.png`}" alt="${team.name}" class="profile-team-crest" style="width:32px;height:32px;" onerror="this.src='https://www.thesportsdb.com/images/media/team/badge/${team.name.toLowerCase().replace(/ /g, '_')}.png'">
                            <div style="flex:1;">${team.name} <span style="font-size:11px;opacity:0.6;">(${team.area?.name || 'Unknown'})</span></div>
                            ${isFavorite ?
                                '<span style="color:#4CAF50;font-size:12px;font-weight:600;">✓ Added</span>' :
                                `<button onclick="app.ui.addTeamFromList(${team.id}, '${team.name.replace(/'/g, "\\'")}', '${competitionId}', '${(team.area?.name || 'Unknown').replace(/'/g, "\\'")}')" class="profile-btn-add" style="padding:6px 12px;white-space:nowrap;">Add</button>`
                            }
                        </div>
                    `;
                }).join('');
            } else {
                profileAvailableTeams.innerHTML = '<div style="text-align:center;padding:20px;opacity:0.7;">No teams found</div>';
            }
        } catch (error) {
            profileAvailableTeams.innerHTML = `<div style="color:#ff6b6b;text-align:center;padding:20px;">Failed to load: ${error.message}</div>`;
        } finally {
            profileLoadTeamsBtn.textContent = 'Load Teams';
            profileLoadTeamsBtn.disabled = false;
        }
    }

    // Add team from available teams list
    async addTeamFromList(teamId, teamName, competitionId, competitionName) {
        const token = app.auth.getToken();
        try {
            const res = await fetch(`${CONFIG.authBase}/../api/user/teams`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                credentials: 'include',
                body: JSON.stringify({
                    team_id: teamId,
                    team_name: teamName,
                    competition_id: competitionId,
                    competition_name: competitionName
                })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to add team');

            this.showToast('Team added to favorites!', 'success');
            this.loadProfileTeams();
            this.loadAvailableTeams(); // Refresh to show "Added" status

            // Automatically select this team to show its profile
            this.selectedProfileTeamId = teamId;
            this.selectedProfileCompetitionId = competitionId;
            this.profileActiveTab = 'info';
            this.updateProfileTabs();
            this.loadSelectedTeamProfile();
        } catch (error) {
            this.showToast(`Failed to add team: ${error.message}`, 'error');
        }
    }

    // Remove team from favorites
    async removeProfileTeam(teamId) {
        const token = app.auth.getToken();
        try {
            const res = await fetch(`${CONFIG.authBase}/../api/user/teams/${teamId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` },
                credentials: 'include'
            });
            if (!res.ok) throw new Error('Failed to remove team');

            this.showToast('Team removed', 'success');
            this.loadProfileTeams();
            // Clear team info if it was showing
            this.clearProfileTeamViews();
        } catch (error) {
            this.showToast(`Failed to remove: ${error.message}`, 'error');
        }
    }

    // Select team to view profile
    selectProfileTeam(teamId, competitionId) {
        this.selectedProfileTeamId = teamId;
        this.selectedProfileCompetitionId = competitionId;
        this.profileActiveTab = 'info';
        this.updateProfileTabs();
        this.loadSelectedTeamProfile();
    }

    clearProfileTeamViews() {
        const { profileTeamInfo, profileUpcomingMatches, profilePreviousMatches } = this.elements;
        if (profileTeamInfo) profileTeamInfo.innerHTML = '<div style="text-align:center;padding:40px;opacity:0.7;">Select a team to view details</div>';
        if (profileUpcomingMatches) profileUpcomingMatches.innerHTML = '<div style="text-align:center;padding:40px;opacity:0.7;">Select a team to view upcoming matches</div>';
        if (profilePreviousMatches) profilePreviousMatches.innerHTML = '<div style="text-align:center;padding:40px;opacity:0.7;">Select a team to view previous matches</div>';
    }

    // Load selected team comprehensive profile
    async loadSelectedTeamProfile() {
        const { profileTeamInfo } = this.elements;
        if (!profileTeamInfo || !this.selectedProfileTeamId) return;

        profileTeamInfo.innerHTML = '<div class="loading-spinner" style="margin:40px auto;"></div>';

        try {
            const token = app.auth.getToken();
            const res = await fetch(`${CONFIG.proxyBase}/teams/${this.selectedProfileTeamId}/profile?competition_id=${this.selectedProfileCompetitionId}&season=2026`, {
                headers: { 'Authorization': `Bearer ${token}` },
                credentials: 'include'
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Failed to load team profile');

            const team = data.team;
            const standing = data.standing;

            profileTeamInfo.innerHTML = `
                <div class="profile-team-header">
                    <img src="${team?.crest || `https://crests.football-data.org/${this.selectedProfileTeamId}.png`}" alt="${team?.name || 'Team'}" class="profile-team-crest-large">
                    <div>
                        <h2>${team?.name || 'Unknown Team'}</h2>
                        <p>${team?.area?.name || ''} | Founded: ${team?.founded || 'N/A'}</p>
                        <p>Stadium: ${team?.venue || 'N/A'}</p>
                    </div>
                </div>
                ${standing ? `
                    <div class="profile-standing-card">
                        <h3>📊 League Position</h3>
                        <div class="standing-stats">
                            <div class="stat"><span class="stat-label">Position</span><span class="stat-value">#${standing.position}</span></div>
                            <div class="stat"><span class="stat-label">Played</span><span class="stat-value">${standing.playedGames}</span></div>
                            <div class="stat"><span class="stat-label">Won</span><span class="stat-value">${standing.won}</span></div>
                            <div class="stat"><span class="stat-label">Drawn</span><span class="stat-value">${standing.draw}</span></div>
                            <div class="stat"><span class="stat-label">Lost</span><span class="stat-value">${standing.lost}</span></div>
                            <div class="stat"><span class="stat-label">Points</span><span class="stat-value">${standing.points}</span></div>
                            <div class="stat"><span class="stat-label">GF</span><span class="stat-value">${standing.goalsFor}</span></div>
                            <div class="stat"><span class="stat-label">GA</span><span class="stat-value">${standing.goalsAgainst}</span></div>
                            <div class="stat"><span class="stat-label">GD</span><span class="stat-value ${standing.goalDifference > 0 ? 'positive' : 'negative'}">${standing.goalDifference > 0 ? '+' : ''}${standing.goalDifference}</span></div>
                        </div>
                    </div>
                ` : ''}
            `;
        } catch (error) {
            profileTeamInfo.innerHTML = `<div style="text-align:center;padding:40px;color:#ff6b6b;">Failed to load: ${error.message}</div>`;
        }
    }

    // Load upcoming matches for selected team
    async loadSelectedTeamUpcoming() {
        const { profileUpcomingMatches } = this.elements;
        if (!profileUpcomingMatches || !this.selectedProfileTeamId) return;

        profileUpcomingMatches.innerHTML = '<div class="loading-spinner" style="margin:40px auto;"></div>';

        try {
            const token = app.auth.getToken();
            const res = await fetch(`${CONFIG.proxyBase}/teams/${this.selectedProfileTeamId}/profile?competition_id=${this.selectedProfileCompetitionId}&season=2026`, {
                headers: { 'Authorization': `Bearer ${token}` },
                credentials: 'include'
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Failed to load matches');

            const matches = data.upcoming_matches || [];
            if (matches.length === 0) {
                profileUpcomingMatches.innerHTML = '<div style="text-align:center;padding:40px;opacity:0.7;">No upcoming matches</div>';
                return;
            }

            profileUpcomingMatches.innerHTML = matches.map(match => `
                <div class="profile-match-item">
                    <div class="profile-match-date">${new Date(match.utcDate).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</div>
                    <div class="profile-match-teams">
                        <img src="${match.homeTeam?.crest || ''}" alt="${match.homeTeam?.name}" class="profile-match-crest">
                        <span>${match.homeTeam?.shortName || match.homeTeam?.name}</span>
                        <span class="vs">vs</span>
                        <span>${match.awayTeam?.shortName || match.awayTeam?.name}</span>
                        <img src="${match.awayTeam?.crest || ''}" alt="${match.awayTeam?.name}" class="profile-match-crest">
                    </div>
                    <span class="profile-match-status status-${match.status}">${match.status}</span>
                </div>
            `).join('');
        } catch (error) {
            profileUpcomingMatches.innerHTML = `<div style="text-align:center;padding:40px;color:#ff6b6b;">Failed to load: ${error.message}</div>`;
        }
    }

    // Load previous matches for selected team
    async loadSelectedTeamPrevious() {
        const { profilePreviousMatches } = this.elements;
        if (!profilePreviousMatches || !this.selectedProfileTeamId) return;

        profilePreviousMatches.innerHTML = '<div class="loading-spinner" style="margin:40px auto;"></div>';

        try {
            const token = app.auth.getToken();
            const res = await fetch(`${CONFIG.proxyBase}/teams/${this.selectedProfileTeamId}/profile?competition_id=${this.selectedProfileCompetitionId}&season=2026`, {
                headers: { 'Authorization': `Bearer ${token}` },
                credentials: 'include'
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Failed to load matches');

            const matches = data.previous_matches || [];
            if (matches.length === 0) {
                profilePreviousMatches.innerHTML = '<div style="text-align:center;padding:40px;opacity:0.7;">No previous matches</div>';
                return;
            }

            profilePreviousMatches.innerHTML = matches.map(match => `
                <div class="profile-match-item">
                    <div class="profile-match-date">${new Date(match.utcDate).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</div>
                    <div class="profile-match-teams">
                        <img src="${match.homeTeam?.crest || ''}" alt="${match.homeTeam?.name}" class="profile-match-crest">
                        <span>${match.homeTeam?.shortName || match.homeTeam?.name}</span>
                        <span class="score">${match.score?.fullTime?.home ?? '-'} - ${match.score?.fullTime?.away ?? '-'}</span>
                        <span>${match.awayTeam?.shortName || match.awayTeam?.name}</span>
                        <img src="${match.awayTeam?.crest || ''}" alt="${match.awayTeam?.name}" class="profile-match-crest">
                    </div>
                    <span class="profile-match-status status-${match.status}">${match.status}</span>
                </div>
            `).join('');
        } catch (error) {
            profilePreviousMatches.innerHTML = `<div style="text-align:center;padding:40px;color:#ff6b6b;">Failed to load: ${error.message}</div>`;
        }
    }

    // Device Detection
    detectDevice() {
        const ua = navigator.userAgent.toLowerCase();
        let device = 'Unknown Device';
        if (ua.includes('android')) device = '📱 Android Device';
        else if (ua.includes('iphone') || ua.includes('ipad')) device = '📱 iOS Device';
        else if (ua.includes('windows') || ua.includes('macintosh') || ua.includes('linux')) device = '💻 Laptop/Desktop';
        State.ui.deviceType = device;
        if (this.elements.deviceInfo) this.elements.deviceInfo.textContent = device;
        return device;
    }

    // Glow Cycling
    applyGlowTheme() {
        const containers = document.querySelectorAll('.channel-video-container');
        const glow = CONFIG.glowThemes[State.ui.currentGlowIndex];
        containers.forEach(c => c.style.setProperty('--glow-color', glow));
    }

    nextGlow() {
        State.ui.currentGlowIndex = (State.ui.currentGlowIndex + 1) % CONFIG.glowThemes.length;
        this.applyGlowTheme();
    }

    startGlowCycle() {
        if (State.ui.glowInterval) clearInterval(State.ui.glowInterval);
        State.ui.glowInterval = setInterval(() => this.nextGlow(), CONFIG.settings.glowCycleInterval);
    }

    stopGlowCycle() {
        if (State.ui.glowInterval) { clearInterval(State.ui.glowInterval); State.ui.glowInterval = null; }
    }

    // League Selector
    populateLeagueSelector() {
        const selector = this.elements.leagueSelector;
        if (!selector) return;
        selector.innerHTML = '';
        CONFIG.leagues.forEach(league => {
            const opt = document.createElement('option');
            opt.value = league.id;
            opt.dataset.season = league.season;
            opt.textContent = `${league.icon} ${league.name} (${league.season})`;
            if (league.id === 'PL') opt.selected = true;
            selector.appendChild(opt);
        });
        selector.addEventListener('change', () => {
            const opt = selector.options[selector.selectedIndex];
            const leagueId = selector.value;
            const season = opt.dataset.season;
            // Clear other tabs data so they reload for new league
            State.scorers.data = null;
            State.matches.data = null;
            this.loadTable(leagueId, season);
            if (State.ui.currentTab === 'scorers') this.loadScorers(leagueId, season);
            else if (State.ui.currentTab === 'matches') this.loadMatches(leagueId, season);
        });
    }

    // Load League Table
    async loadTable(leagueId = 'PL', season = '2026') {
        if (State.table.loading) return;
        const league = CONFIG.leagues.find(l => l.id === leagueId) || CONFIG.leagues[0];

        State.table.loading = true;
        State.table.currentLeague = league;
        this.renderTableLoading(league);

        try {
            const data = await this.api.fetchStandings(leagueId, season);
            State.table.data = data;
            this.renderTable(data, league);
            this.updateTabTitle('standings');
            this.showToast(`${league.name} table loaded!`, 'success');
        } catch (error) {
            this.renderTableError(error.message, league);
            this.showToast(`Failed to load ${league.name} table`, 'error');
        } finally {
            State.table.loading = false;
        }
    }

    renderTableLoading(league) {
        const tbody = this.elements.plTableBody;
        if (!tbody) return;
        tbody.innerHTML = `<tr><td colspan="11" style="text-align:center;padding:40px;"><div class="loading-spinner" style="margin:0 auto 10px;"></div><div>Loading ${league.name} table...</div></tr>`;
    }

    renderTableError(message, league) {
        const tbody = this.elements.plTableBody;
        if (!tbody) return;
        tbody.innerHTML = `<tr><td colspan="11" style="text-align:center;padding:40px;color:#ff6b6b;"><div>❌ Failed to load ${league.name}</div><div style="font-size:13px;margin-top:10px;opacity:0.7;">${message}</div><button onclick="app.ui.loadTable('${league.id}','${league.season}')" style="margin-top:10px;padding:8px 16px;background:#ff9a00;border:none;border-radius:5px;color:white;cursor:pointer;">🔄 Try Again</button></td></tr>`;
    }

    renderTable(data, league) {
        const tbody = this.elements.plTableBody;
        if (!tbody) return;

        // football-data.org returns standings array with TOTAL, HOME, AWAY
        const totalTable = data.standings?.find(s => s.type === 'TOTAL')?.table || [];

        tbody.innerHTML = totalTable.map(team => {
            const pos = team.position;
            const name = team.team.name;
            const played = team.playedGames;
            const won = team.won;
            const drawn = team.draw;
            const lost = team.lost;
            const gf = team.goalsFor;
            const ga = team.goalsAgainst;
            const gd = team.goalDifference;
            const pts = team.points;
            const form = team.form || '';

            // Crest from API or fallback
            const crestUrl = team.team.crest || CONFIG.teamCrests[name] || '';

            return `<tr>
                <td class="pos">${pos}</td>
                <td class="team">
                    ${crestUrl ? `<img src="${crestUrl}" alt="${name}" class="team-crest" loading="lazy">` : '<span style="width:24px;height:24px;display:inline-block;"></span>'}
                    <span class="team-name">${name}</span>
                </td>
                <td class="stat">${played}</td>
                <td class="stat">${won}</td>
                <td class="stat">${drawn}</td>
                <td class="stat">${lost}</td>
                <td class="stat">${gf}</td>
                <td class="stat">${ga}</td>
                <td class="stat ${gd > 0 ? 'gd-positive' : gd < 0 ? 'gd-negative' : 'gd-zero'}">${gd > 0 ? '+' : ''}${gd}</td>
                <td class="stat" style="font-weight:700;">${pts}</td>
                <td class="stat"><div class="form">${form.split('').slice(-5).map(f => `<span class="form-${f}">${f}</span>`).join('')}</div></td>
            </tr>`;
        }).join('');

        // Update title
        if (this.elements.tableTitle) {
            this.elements.tableTitle.textContent = `${league.icon} ${league.name} ${league.season} Standings`;
        }
    }

    // Tab Switching
    switchTab(tabName) {
        State.ui.currentTab = tabName;

        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        // Update views
        ['standingsView', 'scorersView', 'matchesView'].forEach(viewKey => {
            const view = this.elements[viewKey];
            if (view) view.classList.toggle('hidden', viewKey !== `${tabName}View`);
        });

        // Update title based on tab
        this.updateTabTitle(tabName);

        // Load data for the selected tab if not already loaded
        const league = State.table.currentLeague || CONFIG.leagues[0];
        const season = league.season || '2026';

        if (tabName === 'scorers' && !State.scorers.data) {
            this.loadScorers(league.id, season);
        } else if (tabName === 'matches' && !State.matches.data) {
            this.loadMatches(league.id, season);
        }
    }

    updateTabTitle(tabName) {
        const league = State.table.currentLeague || CONFIG.leagues[0];
        const titles = {
            standings: `${league.icon} ${league.name} ${league.season} Standings`,
            scorers: `⚽ ${league.name} ${league.season} Top Scorers`,
            matches: `📅 ${league.name} ${league.season} Upcoming Matches`
        };
        if (this.elements.tableTitle) {
            this.elements.tableTitle.textContent = titles[tabName] || titles.standings;
        }
    }

    // Refresh current tab data
    refreshCurrentTab() {
        const league = State.table.currentLeague || CONFIG.leagues[0];
        const season = league.season || '2026';
        const tab = State.ui.currentTab;

        if (tab === 'standings') {
            this.loadTable(league.id, season);
        } else if (tab === 'scorers') {
            this.loadScorers(league.id, season);
        } else if (tab === 'matches') {
            this.loadMatches(league.id, season);
        }
    }

    // Load Top Scorers
    async loadScorers(leagueId = 'PL', season = '2026') {
        if (State.scorers.loading) return;
        const league = CONFIG.leagues.find(l => l.id === leagueId) || CONFIG.leagues[0];

        State.scorers.loading = true;
        this.renderScorersLoading(league);

        try {
            const data = await this.api.fetchScorers(leagueId, season, 10);
            State.scorers.data = data;
            this.renderScorers(data, league);
            this.showToast(`${league.name} scorers loaded!`, 'success');
        } catch (error) {
            this.renderScorersError(error.message, league);
            this.showToast(`Failed to load ${league.name} scorers`, 'error');
        } finally {
            State.scorers.loading = false;
        }
    }

    renderScorersLoading(_league) {
        const tbody = this.elements.scorersTableBody;
        if (!tbody) return;
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:40px;"><div class="loading-spinner" style="margin:0 auto 10px;"></div><div>Loading top scorers...</div></tr>`;
    }

    renderScorersError(message, league) {
        const tbody = this.elements.scorersTableBody;
        if (!tbody) return;
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:40px;color:#ff6b6b;"><div>❌ Failed to load scorers</div><div style="font-size:13px;margin-top:10px;opacity:0.7;">${message}</div><button onclick="app.ui.loadScorers('${league.id}','${league.season}')" style="margin-top:10px;padding:8px 16px;background:#ff9a00;border:none;border-radius:5px;color:white;cursor:pointer;">🔄 Try Again</button></td></tr>`;
    }

    renderScorers(data, league) {
        const tbody = this.elements.scorersTableBody;
        if (!tbody) return;

        const scorers = data.scorers || [];

        tbody.innerHTML = scorers.map((item, index) => {
            const player = item.player.name;
            const team = item.team.name;
            const goals = item.goals;
            const assists = item.assists ?? 0;
            const penalties = item.penalties ?? 0;
            const crestUrl = item.team.crest || '';

            return `<tr>
                <td class="pos">${index + 1}</td>
                <td class="player"><strong>${player}</strong></td>
                <td class="team">
                    ${crestUrl ? `<img src="${crestUrl}" alt="${team}" class="team-crest" loading="lazy">` : '<span style="width:24px;height:24px;display:inline-block;"></span>'}
                    <span>${team}</span>
                </td>
                <td class="stat goals">${goals}</td>
                <td class="stat">${assists}</td>
                <td class="stat">${penalties}</td>
            </tr>`;
        }).join('');

        this.updateTabTitle('scorers');
    }

    // Load Upcoming Matches
    async loadMatches(leagueId = 'PL', season = '2026') {
        if (State.matches.loading) return;
        const league = CONFIG.leagues.find(l => l.id === leagueId) || CONFIG.leagues[0];

        State.matches.loading = true;
        this.renderMatchesLoading(league);

        try {
            const data = await this.api.fetchMatches(leagueId, season, 'SCHEDULED', 20);
            State.matches.data = data;
            this.renderMatches(data, league);
            this.showToast(`${league.name} matches loaded!`, 'success');
        } catch (error) {
            this.renderMatchesError(error.message, league);
            this.showToast(`Failed to load ${league.name} matches`, 'error');
        } finally {
            State.matches.loading = false;
        }
    }

    renderMatchesLoading(_league) {
        const tbody = this.elements.matchesTableBody;
        if (!tbody) return;
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:40px;"><div class="loading-spinner" style="margin:0 auto 10px;"></div><div>Loading upcoming matches...</div></tr>`;
    }

    renderMatchesError(message, league) {
        const tbody = this.elements.matchesTableBody;
        if (!tbody) return;
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:40px;color:#ff6b6b;"><div>❌ Failed to load matches</div><div style="font-size:13px;margin-top:10px;opacity:0.7;">${message}</div><button onclick="app.ui.loadMatches('${league.id}','${league.season}')" style="margin-top:10px;padding:8px 16px;background:#ff9a00;border:none;border-radius:5px;color:white;cursor:pointer;">🔄 Try Again</button></td></tr>`;
    }

    renderMatches(data, league) {
        const tbody = this.elements.matchesTableBody;
        if (!tbody) return;

        const matches = data.matches || [];

        if (matches.length === 0) {
            tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:40px;opacity:0.7;">No upcoming scheduled matches found.</td></tr>`;
            return;
        }

        tbody.innerHTML = matches.map(match => {
            const utcDate = new Date(match.utcDate);
            const localDate = utcDate.toLocaleString([], {
                month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
            });
            const matchday = match.matchday ?? '-';
            const homeTeam = match.homeTeam?.shortName ?? match.homeTeam?.name ?? 'TBD';
            const awayTeam = match.awayTeam?.shortName ?? match.awayTeam?.name ?? 'TBD';
            const homeCrest = match.homeTeam?.crest || '';
            const awayCrest = match.awayTeam?.crest || '';
            const status = match.status ?? 'SCHEDULED';

            return `<tr>
                <td class="match-date">${localDate}</td>
                <td class="stat">MD ${matchday}</td>
                <td class="match-teams">
                    ${homeCrest ? `<img src="${homeCrest}" alt="${homeTeam}" class="team-crest">` : ''}
                    <strong>${homeTeam}</strong>
                    <span class="vs">vs</span>
                    <strong>${awayTeam}</strong>
                    ${awayCrest ? `<img src="${awayCrest}" alt="${awayTeam}" class="team-crest">` : ''}
                </td>
                <td class="stat status status-${status}">${status}</td>
            </tr>`;
        }).join('');

        this.updateTabTitle('matches');
    }

    // Channel Players
    loadChannels() {
        const container = this.elements.allChannelsContainer;
        if (!container) return;

        State.channels.list = CONFIG.channels;
        State.channels.videoStates.clear();
        container.innerHTML = '';

        CONFIG.channels.forEach((channel, index) => {
            State.channels.videoStates.set(index, { isVisible: false, loading: false, error: null });
            const div = document.createElement('div');
            div.className = 'channel-video-container';
            div.id = `channel-${index}`;
            div.innerHTML = `
                <div class="channel-title"><span class="channel-icon">${channel.icon}</span>${channel.name}</div>
                <div class="channel-video" id="video-container-${index}">
                    <div class="video-placeholder" id="placeholder-${index}">
                        <div class="loading-spinner"></div><div>Loading ${channel.name} stream...</div>
                    </div>
                    <iframe id="video-${index}" width="100%" height="100%" src="${channel.url}" style="border:none;" allow="clipboard-write; autoplay" allowFullScreen class="hidden" onload="app.ui.handleVideoLoad(${index})" onerror="app.ui.handleVideoError(${index})"></iframe>
                </div>
                <div class="channel-controls">
                    <button class="show-btn" onclick="app.ui.showVideo(${index})" id="show-btn-${index}">▶️ Show</button>
                    <button class="hide-btn hidden" onclick="app.ui.hideVideo(${index})" id="hide-btn-${index}">⏸️ Hide</button>
                    <button class="reload-btn" onclick="app.ui.reloadVideo(${index})">🔄 Reload</button>
                </div>
            `;
            container.appendChild(div);
        });
        this.applyGlowTheme();
    }

    showVideo(index) {
        // Check authentication first
        if (!app.auth.isAuthenticated()) {
            this.openAuthModal('login', index);
            return;
        }

        const video = document.getElementById(`video-${index}`);
        const placeholder = document.getElementById(`placeholder-${index}`);
        const showBtn = document.getElementById(`show-btn-${index}`);
        const hideBtn = document.getElementById(`hide-btn-${index}`);
        if (video && placeholder) {
            video.classList.remove('hidden');
            placeholder.classList.add('hidden');
            State.channels.videoStates.get(index).isVisible = true;
            showBtn?.classList.add('hidden');
            hideBtn?.classList.remove('hidden');
        }
    }

    hideVideo(index) {
        const video = document.getElementById(`video-${index}`);
        const placeholder = document.getElementById(`placeholder-${index}`);
        const showBtn = document.getElementById(`show-btn-${index}`);
        const hideBtn = document.getElementById(`hide-btn-${index}`);
        if (video && placeholder) {
            video.classList.add('hidden');
            placeholder.classList.remove('hidden');
            State.channels.videoStates.get(index).isVisible = false;
            showBtn?.classList.remove('hidden');
            hideBtn?.classList.add('hidden');
        }
    }

    handleVideoLoad(index) {
        const placeholder = document.getElementById(`placeholder-${index}`);
        const video = document.getElementById(`video-${index}`);
        const showBtn = document.getElementById(`show-btn-${index}`);
        const hideBtn = document.getElementById(`hide-btn-${index}`);
        if (placeholder) placeholder.classList.add('hidden');
        if (video) {
            video.classList.remove('hidden');
            State.channels.videoStates.get(index).isVisible = true;
            showBtn?.classList.add('hidden');
            hideBtn?.classList.remove('hidden');
        }
    }

    handleVideoError(index) {
        const placeholder = document.getElementById(`placeholder-${index}`);
        const name = CONFIG.channels[index]?.name;
        if (placeholder) {
            placeholder.innerHTML = `<div>❌ Stream Error - ${name}</div><div style="font-size:13px;margin-top:10px;">Failed to load stream. The source may be blocked or unavailable.</div><button onclick="app.ui.reloadVideo(${index})" style="margin-top:10px;padding:8px 12px;background:#ff9a00;border:none;border-radius:5px;color:white;cursor:pointer;">🔄 Try Reload</button>`;
            placeholder.classList.add('video-error');
            placeholder.classList.remove('hidden');
        }
        this.showToast(`Failed to load ${name}`, 'error');
    }

    reloadVideo(index) {
        const video = document.getElementById(`video-${index}`);
        const placeholder = document.getElementById(`placeholder-${index}`);
        const showBtn = document.getElementById(`show-btn-${index}`);
        const hideBtn = document.getElementById(`hide-btn-${index}`);
        const name = CONFIG.channels[index]?.name;
        if (video && placeholder) {
            placeholder.innerHTML = `<div class="loading-spinner"></div><div>Reloading ${name} stream...</div>`;
            placeholder.classList.remove('video-error', 'hidden');
            video.classList.add('hidden');
            showBtn?.classList.remove('hidden');
            hideBtn?.classList.add('hidden');
            State.channels.videoStates.get(index).isVisible = false;
            const src = video.src;
            video.src = '';
            setTimeout(() => { video.src = src; }, 100);
            this.showToast(`Reloading ${name}...`, 'info');
        }
    }

    // Info
    showInfo() {
        alert(`Live Sports Channels\n\n📺 Channels: ${CONFIG.channels.length}\n⚽ Football, 🏀 Basketball, 🎾 Tennis, 🏎️ F1\n🏆 Leagues: ${CONFIG.leagues.length}\n\nFeatures:\n• Split screen: Table (left) + Channels (right)\n• Click "Show" to load stream\n• Click "Hide" to pause\n• Click "Reload" if stream fails\n• Channel boxes glow cycle every 3s\n• League table from football-data.org\n• Full-screen video background (97MB)\n• Video controls: pause/play, mute/unmute\n• Responsive: stacks on mobile\n• Simple login: email + password`);
    }
}

// ============================================
// MAIN APP
// ============================================
class SportsChannelsApp {
    constructor() {
        this.auth = new AuthService(CONFIG);
        this.api = new ApiService(CONFIG, this.auth);
        this.ui = new UIController(this.api);
        this.initialized = false;
        this.pendingVideoIndex = null; // For video access after login
    }

    async init() {
        if (this.initialized) return;

        // Check for existing session on load
        if (this.auth.isAuthenticated()) {
            const user = await this.auth.validateSession();
            if (user) {
                this.ui.updateAuthUI(user);
            } else {
                this.auth.clearAuth();
            }
        }

        this.ui.detectDevice();
        this.ui.populateLeagueSelector();
        this.ui.loadChannels();
        await this.ui.loadTable('PL', '2026');
        this.ui.startGlowCycle();

        this.ui.elements.videoBg?.addEventListener('error', (e) => {
            console.error('Video background error:', e);
        });

        this.initialized = true;
    }

    getState() { return State; }
    getConfig() { return CONFIG; }

    // Handle logout
    async handleLogout() {
        await this.auth.logout();
        this.ui.updateAuthUI(null);
        // Redirect to login page
        window.location.href = 'login.html';
    }
}

// Global init
const app = new SportsChannelsApp();
window.app = app;
document.addEventListener('DOMContentLoaded', () => app.init());