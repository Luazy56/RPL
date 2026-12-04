"""Downloads RPL matches from TheStatsAPI into data.json. Needs THESTATS_API_KEY."""
import json, os, sys, time, urllib.request, datetime

BASE = "https://api.thestatsapi.com/api/football/matches?competition_id=comp_5824"
SINCE = os.environ.get("SINCE") or "2026-07-01"   # earlier date = more history
NAMES = {"zen":["Zenit St. Petersburg","Zenit"],"dyn":["Dynamo Moscow","Dynamo"],"spa":["FC Spartak Moscow","Spartak"],
 "kra":["FK Krasnodar","Krasnodar"],"csk":["CSKA Moscow","CSKA"],"rub":["Rubin Kazan","Rubin"],"bal":["Baltika Kaliningrad","Baltika"],
 "ros":["FC Rostov","Rostov"],"kry":["Krylya Sovetov Samara","Krylya Sovetov"],"mah":["Dinamo Makhachkala"],
 "lok":["Lokomotiv Moscow","Lokomotiv"],"akh":["Akhmat Grozny","Akhmat"],"ore":["Orenburg"],"rod":["Rodina Moscow"],
 "akr":["Akron Togliatti","Akron"],"fak":["Fakel Voronezh","Fakel"]}
IDS = {n: k for k, v in NAMES.items() for n in v}

def fetch(status):
    found = {}
    for page in range(1, 41):
        req = urllib.request.Request(f"{BASE}&status={status}&per_page=50&page={page}",
            headers={"Authorization": "Bearer " + os.environ["THESTATS_API_KEY"], "User-Agent": "rpl-site"})
        with urllib.request.urlopen(req, timeout=30) as r:
            rows = json.load(r)["data"]
        new = [m for m in rows if m["id"] not in found]
        found.update({m["id"]: m for m in new})
        if not new or len(rows) < 50:
            break
        time.sleep(2.5)
    return list(found.values())

def convert(m):
    h, a = m["home_team"]["name"], m["away_team"]["name"]
    for n in (h, a):
        if n not in IDS: print("Unknown team, match skipped:", n, file=sys.stderr)
    if h not in IDS or a not in IDS: return None
    s = m.get("score") or {}
    return {"at": m["utc_date"][:19] + "Z", "h": IDS[h], "a": IDS[a], "hs": s.get("home"), "as": s.get("away")}

def main():
    out = {}
    for key, status in (("past", "finished"), ("next", "scheduled")):
        rows = [c for c in map(convert, fetch(status)) if c and c["at"][:10] >= SINCE]
        if key == "past": rows = [r for r in rows if r["hs"] is not None and r["as"] is not None]
        out[key] = sorted(rows, key=lambda r: r["at"], reverse=key == "past")
    if not out["past"]: sys.exit("No finished matches returned; keeping the old data.json")
    out["updated"] = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    with open("data.json", "w") as f: json.dump(out, f, indent=1)
    print(len(out["past"]), "past,", len(out["next"]), "upcoming")

if __name__ == "__main__":
    main()
