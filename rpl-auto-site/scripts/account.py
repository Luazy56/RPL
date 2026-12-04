"""Adds the account section (account.js, next to this file) to site/index.html."""
import pathlib
js = (pathlib.Path(__file__).parent / "account.js").read_text(encoding="utf-8")
css = "<style>#account form{display:flex;flex-direction:column;gap:12px;align-items:flex-start}#account input:not([type=checkbox]){font:inherit;color:var(--fg);background:var(--panel);border:1px solid var(--line);border-radius:4px;padding:10px;width:min(100%,340px);box-sizing:border-box}.acc-teams{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px;width:100%}</style>\n"
add = css + '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>\n<script>\n' + js + "</script>\n"
p = pathlib.Path("site/index.html"); h = p.read_text(encoding="utf-8"); i = h.rindex("</body>")
p.write_text(h[:i] + add + h[i:], encoding="utf-8")
print("Account section added (hidden until account.js is filled in)")
