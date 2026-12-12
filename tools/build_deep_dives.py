"""Generate the deep-dive pages from Python specs.

Usage (from the repo root or anywhere):
    python3 tools/build_deep_dives.py

Each spec (in tools/specs_*.py) describes one page:
    file      output file name, e.g. 'auth-jwt.html'
    title     page heading; lede: intro paragraph
    diagrams  list of (data.js key, section heading, section intro, aria-label)
    ref       HTML for the Reference section, built with the helpers
              tbl(), code(), box(), ul() from specs_auth.py
    sources   list of (title, url)
Diagrams themselves live in data.js; this script only writes the HTML around them.
Standard library only; no dependencies.
"""
import sys
from html import escape as E
from pathlib import Path

TOOLS = Path(__file__).resolve().parent
ROOT = TOOLS.parent
sys.path.insert(0, str(TOOLS))

from specs_auth import SPECS as AUTH_SPECS          # noqa: E402
from specs_containers import SPECS2 as CONTAINER_SPECS  # noqa: E402
from specs_frontend import SPECS3 as FRONTEND_SPECS  # noqa: E402
from specs_devops import SPECS4 as DEVOPS_SPECS  # noqa: E402
from specs_ai import SPECS5 as AI_SPECS  # noqa: E402
from specs_db import SPECS6 as DB_SPECS  # noqa: E402
from specs_messaging import SPECS7 as MSG_SPECS  # noqa: E402
from specs_distributed import SPECS8 as DIST_SPECS  # noqa: E402
from specs_protocols import SPECS9 as PROTO_SPECS  # noqa: E402
from specs_security import SPECS10 as SEC_SPECS  # noqa: E402

FONT = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;800&display=swap">')

AUTH_ANCHORS = ['sessions', 'jwt', 'oauth', 'oidc', 'saml', 'access']


def page(s, back_href, back_label, series_note):
    pills = ''.join(f'<a href="#{k}">{E(h)}</a>' for k, h, _, _ in s['diagrams']) + '<a href="#reference">Reference</a>'
    search = (f"{s['title']}. An animated explainer page with {len(s['diagrams'])} step-by-step diagrams where a magenta "
              "token carries real protocol messages between components, followed by reference tables, code samples and "
              "sources. Part of an EducateMe series; styled like a survey map.")
    out = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(s.get('tab', s['title'].replace('Deep dive: ', '')))}</title>
<meta name="claude:search" content="{E(search)}">
{FONT}
<link rel="stylesheet" href="diagrams.css">
</head>
<body>
<header class="band top"><div class="wrap">
<a class="back" href="{back_href}">← {E(back_label)}</a>
<h1>{E(s['title'])}</h1>
<p>{E(s['lede'])}</p>
<nav class="pills" aria-label="On this page">{pills}</nav>
</div></header>
'''
    for k, h, lede, aria in s['diagrams']:
        out += f'''
<section class="band sec" id="{k}"><div class="wrap">
<h2>{E(h)}</h2>
<p class="lede">{E(lede)}</p>
<div class="grid"><div class="figcol"><div class="card fig" data-k="{k}"><div class="figwrap"><svg viewBox="0 0 720 440" role="img" aria-label="{E(aria)}"></svg></div><div class="cap"></div></div></div>
<div><ol class="steps"></ol></div></div>
</div></section>
'''
    src = ''.join(f'<li><a href="{E(u)}">{E(t)}</a></li>' for t, u in s['sources'])
    out += f'''
<section class="band ref" id="reference"><div class="wrap">
<h2>Reference</h2>
<p>Tables, settings and code to keep beside you while building.</p>
<div class="refgrid">{s['ref']}
<div class="wide"><h3>Sources</h3><ul class="sources">{src}</ul></div>
</div>
</div></section>

<footer class="band foot"><div class="wrap">{series_note} <a href="{back_href}">{E(back_label)}</a></div></footer>

<script src="data.js"></script>
<script src="engine.js"></script>
<script src="site-tools.js"></script>
</body>
</html>
'''
    return out


def main():
    for s in AUTH_SPECS:
        html = page(s, f"auth.html#{AUTH_ANCHORS[s['ch'] - 1]}",
                    f"Auth series, chapter {s['ch']}: {s['chname']}",
                    'Sample values are marked; standards cited were checked in December 2026.')
        (ROOT / s['file']).write_text(html, encoding='utf-8')
        print('wrote', s['file'])
    for s in CONTAINER_SPECS:
        html = page(s, f"containers.html#{s['anchor']}", f"Container orchestration: {s['chname']}",
                    'Versions and statuses checked in December 2026.')
        (ROOT / s['file']).write_text(html, encoding='utf-8')
        print('wrote', s['file'])
    for s in FRONTEND_SPECS:
        html = page(s, f"frontend.html#{s['anchor']}", 'Frontend frameworks', 'Behaviour described for React 19, Angular 22 and TypeScript 7, checked in December 2026.')
        (ROOT / s['file']).write_text(html, encoding='utf-8')
        print('wrote', s['file'])
    for s in DB_SPECS:
        html = page(s, f"databases.html#{s['anchor']}", f"Database series: {s['chname']}",
                    'Behaviour described for PostgreSQL 18, SQL Server 2025, MySQL 8 and MongoDB 8; checked in December 2026.')
        (ROOT / s['file']).write_text(html, encoding='utf-8')
        print('wrote', s['file'])
    for s in AI_SPECS:
        html = page(s, f"ai.html#{s['anchor']}", f"AI and ML: {s['chname']}",
                    'Specifications and tools checked in December 2026; sample names and numbers are marked.')
        (ROOT / s['file']).write_text(html, encoding='utf-8')
        print('wrote', s['file'])
    for s in DEVOPS_SPECS:
        html = page(s, f"devops.html#{s['anchor']}", f"DevOps: {s['chname']}",
                    'Tool versions and practices checked in December 2026; sample names and values are marked.')
        (ROOT / s['file']).write_text(html, encoding='utf-8')
        print('wrote', s['file'])
    for s in MSG_SPECS:
        html = page(s, f"messaging.html#{s['anchor']}", f"Messaging platforms: {s['chname']}",
                    'Behaviour described for Apache Kafka 4.4; checked in December 2026. Sample names and values are marked.')
        (ROOT / s['file']).write_text(html, encoding='utf-8')
        print('wrote', s['file'])
    for s in DIST_SPECS:
        html = page(s, f"distributed.html#{s['anchor']}", f"Distributed systems: {s['chname']}",
                    'Product defaults checked in December 2026; sample names and values are marked.')
        (ROOT / s['file']).write_text(html, encoding='utf-8')
        print('wrote', s['file'])
    for s in PROTO_SPECS:
        html = page(s, f"protocols.html#{s['anchor']}", f"Internet protocols: {s['chname']}",
                    'Standards and limits checked in December 2026; addresses are from the documentation ranges.')
        (ROOT / s['file']).write_text(html, encoding='utf-8')
        print('wrote', s['file'])
    for s in SEC_SPECS:
        html = page(s, f"security.html#{s['anchor']}", f"Security: {s['chname']}",
                    'Versions and recommendations checked in December 2026; account numbers and names are samples.')
        (ROOT / s['file']).write_text(html, encoding='utf-8')
        print('wrote', s['file'])


if __name__ == '__main__':
    main()
