"""Builds Loot La La. No installation needed, only Python 3.

  python3 src/build.py             writes index.html (the website)
  python3 src/build.py --one FILE  also writes FILE: the whole game in one file to double-click

The big models (gh, hunt, kk, lk) and textures (tx) stay next to index.html and load later.
"""
import base64, glob, json, os, sys
S = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(S)
read = lambda f: open(f, encoding='utf-8').read()
b64 = lambda f: base64.b64encode(open(f, 'rb').read()).decode()
name = lambda f: os.path.splitext(os.path.basename(f))[0]
files = lambda *p: sorted(glob.glob(os.path.join(*p)))

snd = {name(f): b64(f) for f in files(S, 'snd', '*.mp3')}
img = {name(f): 'data:image/jpeg;base64,' + b64(f) for f in files(S, 'img', '*.jpg')}
peer = read(S + '/peerjs.min.js').replace('//# sourceMappingURL=peerjs.min.js.map', '').replace('</script', '<\\/script')
js = ''.join(read(S + '/' + f) for f in read(S + '/order.txt').split())   # all modules share one scope, the order matters
h = read(S + '/page.html').replace('/*PEER*/', '<script>' + peer + '</script>')
h = h.replace('/*SND*/', '<script>window.IMG=' + json.dumps(img) + ';window.SND=' + json.dumps(snd) + '</script>').replace('/*JS*/', js)
open(R + '/index.html', 'w', encoding='utf-8').write(h)
print('index.html', len(h) // 1024, 'KB')

if '--one' in sys.argv:
    big = ''.join(read(f) for f in files(R, 'hunt', '*.js')) + ''.join(read(f) + '\n' for d in ('lk', 'gh', 'kk') for f in files(R, d, '*.js'))
    tx = {os.path.basename(f): 'data:image/' + ('webp' if f.endswith('webp') else 'jpeg') + ';base64,' + b64(f) for f in files(R, 'tx', '*')}
    big += 'globalThis.__TX=' + json.dumps(tx) + ';\n'
    one = h.replace('<script type="module">', '<script>' + big + '</script><script type="module">', 1)
    assert one != h
    out = sys.argv[sys.argv.index('--one') + 1]
    open(out, 'w', encoding='utf-8').write(one); print(out, len(one) // 1024, 'KB')
