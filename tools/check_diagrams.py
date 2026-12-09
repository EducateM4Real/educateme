"""List every diagram in data.js, the page(s) that show it, and any problems.

Usage:  python3 tools/check_diagrams.py
Needs Node.js (to load data.js). Reports: diagrams not used on any page, pages
pointing at a missing key, steps that reference unknown nodes, and boxes that
fall outside the 720x440 drawing area.
"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
js = "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.DIAGRAMS))"
data = json.loads(subprocess.run(['node', '-e', js, str(ROOT / 'data.js')], capture_output=True, text=True, check=True).stdout)

used = {}
for f in sorted(ROOT.glob('*.html')):
    for k in re.findall(r'data-k="([^"]+)"', f.read_text(encoding='utf-8')):
        used.setdefault(k, []).append(f.name)

problems = 0
print(f"{'key':<14} {'steps':>5}  pages")
for k, d in data.items():
    steps = [s for s in d['steps'] if 'a' in s]
    print(f"{k:<14} {len(steps):>5}  {', '.join(used.get(k, ['(unused)']))}")
    for s in steps:
        for a, b, *_ in [[s['a'], s['b']]] + s.get('also', []):
            for n in (a, b):
                if n not in d['nodes']:
                    print(f"  ! {k}: step '{s.get('h')}' uses unknown node '{n}'"); problems += 1
    for n, box in d['nodes'].items():
        if box['x'] < 0 or box['y'] < 0 or box['x'] + box['w'] > 720 or box['y'] + box['h'] > 440:
            print(f"  ! {k}: node '{n}' is outside the 720x440 area"); problems += 1
for k, files in used.items():
    if k not in data:
        print(f"  ! {', '.join(files)} uses missing diagram key '{k}'"); problems += 1
print(f"\n{len(data)} diagrams, {problems} problem(s)")
sys.exit(1 if problems else 0)
