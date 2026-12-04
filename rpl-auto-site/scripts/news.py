"""Adds fresh club headlines from RSS feeds to site/index.html. Failing feeds are skipped."""
import json, re, sys, html, urllib.request, datetime
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

FEEDS = [
    "https://www.sport-express.ru/services/materials/news/football/se/",
    "https://www.championat.com/rss/news/football/",
    "https://www.sports.ru/rss/rubric.xml?s=208",
]
CLUBS = {"zen":r"Зенит","dyn":r"Динамо(?!\s*(?:Мах|Мх|Минск|Киев|Загреб|Брест|Тбилиси))","spa":r"Спартак","kra":r"Краснодар(?!ск)",
 "csk":r"ЦСКА","rub":r"Рубин(?:а|у|ом|е)?\b","bal":r"Балтик","ros":r"Ростов(?:а|у|ом|е)?\b","kry":r"Крыл(?:ья|ьев|ьям|ьями) Советов",
 "mah":r"Динамо\W*(?:Мах|Мх)|махачкалинск","lok":r"Локомотив","akh":r"Ахмат(?:а|у|ом|е)?\b","ore":r"Оренбург(?:а|у|ом|е)?\b",
 "rod":r"[«\"]Родин","akr":r"Акрон","fak":r"Факел"}

def parse(data):
    for i in ET.fromstring(data).iter("item"):
        title = html.unescape((i.findtext("title") or "").strip())
        link = (i.findtext("link") or "").strip()
        teams = [k for k, p in CLUBS.items() if re.search(p, title)]
        if not teams or not link.startswith("http"): continue
        try: when = parsedate_to_datetime(i.findtext("pubDate")).timestamp()
        except Exception: when = 0
        yield {"t": teams, "s": link, "x": [title] * 4, "w": when}

def collect():
    found = {}
    for url in FEEDS:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "rpl-site (headline links)"})
            with urllib.request.urlopen(req, timeout=30) as r: items = list(parse(r.read()))
            print(url, "->", len(items), "club headlines")
            for n in sorted(items, key=lambda n: -n["w"])[:30]: found[n["s"]] = n
        except Exception as e:
            print("FEED FAILED:", url, e, file=sys.stderr)
    return sorted(found.values(), key=lambda n: -n["w"])[:60]

def inject(path, items):
    if not items: return print("No headlines; keeping the built-in news")
    data = json.dumps(items, ensure_ascii=False).replace("<", "\\u003c")
    js = ("<script>(()=>{const esc=s=>s.replace(/[&<>\"']/g,c=>'&#'+c.charCodeAt(0)+';');"
          "const items=" + data + ";items.forEach(n=>{n.x=n.x.map(esc);n.s=esc(n.s)});"
          "news.length=0;news.push(...items);render()})();</script>\n")
    page = open(path, encoding="utf-8").read()
    i = page.rindex("</body>")
    open(path, "w", encoding="utf-8").write(page[:i] + js + page[i:])
    print("Added", len(items), "headlines")

if __name__ == "__main__":
    inject("site/index.html", collect())
