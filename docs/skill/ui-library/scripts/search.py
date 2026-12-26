"""Search the local UI archive without extracting repositories."""
from pathlib import Path
import argparse
import json
import zipfile
import re

repos = ['react-bits', 'Aceternity', 'motion-primitives', 'cult-ui', 'animate-ui', 'Libraries.dev']
parser = argparse.ArgumentParser()
parser.add_argument('query', help='component ID, English name or category')
parser.add_argument('--root', type=Path, help='UI-Archive directory')
parser.add_argument('--files', action='store_true', help='show candidate source paths')
args = parser.parse_args()
root = args.root or Path(__file__).resolve().parents[5] / 'html/docs/UI-Archive'
if not (root / 'final.json').is_file():
    parser.error('Missing final.json. Supply --root pointing to UI-Archive.')
def key(text):
    return re.sub(r'[\W_]+', '', text.casefold())
matches = 0
cache = {}
for i, num, name, tag, url, pic, video in json.loads((root / 'final.json').read_text(encoding='utf-8')):
    if args.query.isdigit():
        if num != args.query.zfill(3):
            continue
    elif not all(key(q) in key(' '.join([repos[i], name, tag])) for q in args.query.split()):
        continue
    matches += 1
    archive = 'source/' + repos[i] + '.zip'
    print(num, name, tag, archive, url, *['gallery/' + f for f in (pic, video) if f])
    if args.files:
        if i not in cache:
            with zipfile.ZipFile(root / archive) as z:
                cache[i] = z.namelist()
        hits = [p for p in cache[i] if p.endswith(('.tsx','.jsx','.vue','.ts','.js','.json','.css'))
                and (key(Path(p).stem) == key(name) or name in p.split('/'))]
        for path in hits[:12]:
            print('  ', path)
        if not hits:
            print('  No exact path match. Check the repository index.')
if not matches:
    print('No match. Try an English keyword or component ID.')
