"""Rebuild the portable site in public/ using only the Python standard library."""
import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
OUT = ROOT / 'public'


def read(name):
    return (SRC / name).read_text(encoding='utf-8')


def asset(name):
    if name == 'starlight.webp':
        return 'data:image/webp;base64,' + base64.b64encode((SRC / name).read_bytes()).decode()
    return name if (OUT / name).is_file() else None


def files(keys, extension='webp'):
    return json.dumps([asset(f'{key}.{extension}') for key in keys])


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
    atmosphere = [asset(f'bank{i}.png') for i in range(5)]
    atmosphere.extend(asset(f'{i}{s}.webp') for i in range(17, 20) for s in 'smf')
    layers = [[asset(f'{i}{s}.webp') for s in 'bf'] for i in range(6, 13)]
    ids = [*range(23), -1, -1, 26, 27, 28, 29]
    html += ('const atmosphere=' + json.dumps(atmosphere) + ',vapor=' + json.dumps(asset('veil.webp'))
             + ',layers=' + json.dumps(layers) + ',images=' + files(ids) + ',movies=' + files(ids, 'webm')
             + ';\nconst mistURL=' + json.dumps(asset('plainFog.webp')) + ';\n' + read('plains.js')
             + '\nconst cabinURLs=' + files(['starlight', 'saturn', 'moonlet', 'vapour']) + ';')
    for module in ('cabin', 'scenery', 'summit', 'drift', 'weather', 'transient', 'interference'):
        html += read(module + '.js') + '\n'
    tracks = [f.name for prefix in ('rz', 'cc', 'zz') for f in sorted(OUT.glob(prefix + '*.mp3'))]
    if len(tracks) != 8 + len(json.loads(read('sources.json'))) + len(json.loads(read('earth.json'))):
        raise ValueError('Track count does not match credits')
    html += 'const references=' + read('sources.json') + ',discs=' + json.dumps(tracks) + ';\n'
    hook = 'switchTo(id);volume();apply();tick();'
    app = read('app.js')
    if app.count(hook) != 1:
        raise ValueError('Missing or ambiguous app startup hook')
    html += app.replace(hook, read('desk.js') + '\nconst earthRecords=' + read('earth.json')
                        + ';\n' + read('records.js') + '\n' + hook)
    html += '\n;const darkPics=' + files(range(23, 26)) + ';\n'
    html += read('dark.js') + '\n' + read('launch.js') + '</script></html>'
    (OUT / 'index.html').write_bytes(html.encode('utf-8'))


if __name__ == '__main__':
    build()
