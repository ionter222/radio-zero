"""Rebuild the portable site in public/ using only the Python standard library."""
import hashlib
import re
import shutil
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
OUT = ROOT / 'public'


def read(name):
    return (SRC / name).read_text(encoding='utf-8')


def scene_bundle():
    catalog = json.loads(read('catalog.json'))
    factories = json.loads(read('renderers.json'))
    shutil.copyfile(SRC / 'starlight.webp', OUT / 'starlight.webp')
    scripts = {}
    for key, (modules, export) in factories.items():
        if not all(re.fullmatch(r'[a-z0-9_-]+', part) for part in [key, *modules]):
            raise ValueError(key)
        code = '\n'.join(read(name + '.js') for name in modules)
        source = f'sceneFactories.set("{key}", function(plates) {{\n{code}\nreturn {export}\n}})\n'
        name = f'scene-{key}.js'
        data = source.encode()
        (OUT / name).write_bytes(data)
        scripts[key] = name + '?v=' + hashlib.sha256(data).hexdigest()[:12]
    keys = set()
    for group in ('stations', 'omega'):
        for index, row in enumerate(catalog[group]):
            normal = group == 'stations'
            if row['id'] != index + (0 if normal else 1):
                raise ValueError(f'Keep IDs stable: {group} {index}')
            slug = row['slug'] if normal else f"omega-{row['id']}"
            if slug in keys or not re.fullmatch('[a-z0-9-]+', slug):
                raise ValueError(slug)
            keys.add(slug)
            if normal:
                if len(row['info']) != 11 or row['info'][10] <= 0:
                    raise ValueError(slug)
            elif not row['title'] or not row['log'] or not 0 < row['hz'] < 500:
                raise ValueError(slug)
            if row['renderer'] not in scripts and (not normal or row['renderer'] is not None):
                raise ValueError(slug)
            files = list(row.get('layers', []))
            if not normal and row['renderer'] in ('depth','dream','dusk'):
                if files or row.get('poster') or row.get('video') or row.get('thumb') or row['variant'] != row['id']:
                    raise ValueError(f'Procedural scene must be asset-free: {slug}')
            elif not normal or index not in (23, 24):
                files.append(row['poster'])
                if normal and not row.get("thumb") and (OUT / ("thumb-" + row["poster"])).is_file():
                    row["thumb"] = "thumb-" + row["poster"]
            files.extend(row[k] for k in ('video', 'thumb') if row.get(k))
            for path in files:
                if not path or not re.fullmatch(r'[A-Za-z0-9_./-]+', path) or '..' in path or path.startswith('/') or not (OUT / path).is_file():
                    raise ValueError(f'Missing or invalid asset for {slug}: {path}')
    data = json.dumps(dict(**catalog, scripts=scripts), ensure_ascii=False, separators=(',', ':'))
    if '<' in data:
        raise ValueError('No markup in the station catalog')
    return ('const {stations,omega:omegaCatalog,scripts:sceneFiles}=' + data +
            ';\nconst images=stations.map(s=>s.poster),movies=stations.map(s=>s.video);\n')


def build():
    html = read('base.html').replace('<!--MARK-->', (OUT / 'mark.svg').read_text(encoding='utf-8'))
    html = html.replace('ICON32', 'icon-32.png').replace('<!--WEBAPP-->',
        '<link rel="manifest" href="app.webmanifest"><link rel="apple-touch-icon" href="icon-180.png">'
        '<link rel="icon" type="image/svg+xml" href="mark.svg">')
    # Keep the introduction near the start of the HTML and the optional font off the critical path.
    (OUT / 'note.css').write_bytes((SRC / 'note.css').read_bytes())
    head, styles = html.split('<style>', 1)
    css, body = styles.split('</style>', 1)
    css = '\n'.join((css, read('launch.css'), read('dark.css')))
    (OUT / 'station.css').write_bytes(css.encode('utf-8'))
    html = head + '<link rel="stylesheet" href="station.css">\n</head>' + body
    html += scene_bundle()
    for module in ('field', 'loader', 'transient', 'interference'):
        html += read(module + '.js') + '\n'
    tracks = [f.name for prefix in ('rz', 'cc', 'zz') for f in sorted(OUT.glob(prefix + '*.mp3'))]
    if len(tracks) != 8 + len(json.loads(read('sources.json'))) + len(json.loads(read('earth.json'))):
        raise ValueError('Track count does not match credits')
    html += 'const references=' + read('sources.json') + ',discs=' + json.dumps(tracks) + ';\n'
    hook = 'const sharedSlug='
    app = read('app.js')
    if app.count(hook) != 1:
        raise ValueError('Missing or ambiguous app startup hook')
    html += app.replace(hook, read('desk.js') + '\nconst earthRecords=' + read('earth.json')
                        + ';\n' + read('records.js') + '\n' + hook)
    html += read('dark.js') + '\n' + read('launch.js') + '</script></html>'
    (OUT / 'index.html').write_bytes(html.encode('utf-8'))


if __name__ == '__main__':
    build()
