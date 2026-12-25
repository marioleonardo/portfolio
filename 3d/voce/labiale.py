# Forme della bocca nel tempo, dal copione e dagli audio → public/voce/labbra.json
import re, json, subprocess, os, sys
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
DETTO = {'BitPolito': 'bitpolito', 'H-Cube': 'eic chiub', 'Newesis': 'niuesis', 'CluedoLive': 'cluedo laiv', 'Rust': 'rast', 'Argo CD': 'argo sidi', 'Git': 'ghit', 'AWS': 'a doppiavu esse', 'Three.js': 'tri gei es', 'SvelteKit': 'sveltchit', 'Supabase': 'supabeis', 'Django': 'giango', 'MongoDB': 'mongo dibi', 'Flutter': 'flater', 'React': 'riact', 'Python': 'paiton', 'iPhone': 'aifon', 'Bluetooth': 'blutut', 'TypeScript': 'taipscript', 'frontend': 'frontend', 'backend': 'bechend', 'full stack developer': 'ful stec developer', 'cloud': 'claud', 'software': 'softuer', 'dashboard': 'desbord', 'coach': 'coc', 'DevOps': 'devops', 'browser': 'brauser', 'LinkedIn': 'linchedin', 'patch': 'pec'}
FORMA = {**dict.fromkeys('aàá', 1), **dict.fromkeys('eèéy', 2), **dict.fromkeys('iìíj', 3), **dict.fromkeys('oòó', 4), **dict.fromkeys('uùúw', 5), **dict.fromkeys('mbp', 6), **dict.fromkeys('fv', 7)}
def suoni(t):
    for k, v in DETTO.items(): t = re.sub(r'\b' + re.escape(k) + r'\b', v, t)
    out = []; t = re.sub(r'h', '', re.sub(r"([cg])i([aou])", r'\1\2', t.lower().replace('gli', 'li').replace('gn', 'n').replace('qu', 'cu')))
    for p in re.findall(r"[a-zàáèéìíòóùú]+", t):
        for i, c in enumerate(p):
            f = FORMA.get(c, 8); d = 1. if f < 6 else .7
            if out and i and f == out[-1][0] and f > 5: out[-1][1] += .4; continue
            out.append([f, d])
    if out: out[-1][1] *= 1.5   # l'ultima sillaba si allunga
    return out
ris = {}
for i, t in re.findall(r'^\| `(\w+_\w+)` \| \d+ s \| .*? \| (.*) \|$', open('voce/copione.md').read(), re.M):
    f = f'public/voce/{i}.mp3'
    if not os.path.exists(f): continue
    a = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', f, '-f', 'f32le', '-ar', '16000', '-ac', '1', '-'], capture_output=True).stdout, np.float32)
    n = len(a) // 160; r = np.sqrt((a[:n * 160].reshape(n, 160) ** 2).mean(1)); r = np.convolve(r, np.ones(3) / 3, 'same'); on = r > max(.008, np.percentile(r, 95) * .06)
    fr = [s for s in (suoni(x) for x in re.split(r'\[.*?\]|\.\.\.|[.,:;?!]', t)) if s]
    if not fr or not on.any(): continue
    b, e = np.nonzero(on)[0][[0, -1]]; e += 1; vuoti = []; k = b
    while k < e:
        if not on[k]:
            j = k
            while not on[j]: j += 1
            if j - k >= 9: vuoti.append((k, j))
            k = j
        k += 1
    att = np.r_[0, np.cumsum(on)]; peso = np.array([sum(d for _, d in s) for s in fr]); tot = att[e] - att[b]; v = tot / peso.sum()
    # quali silenzi separano le frasi: scelta che tiene piu' costante la velocita' del parlato
    P = [(b, b)] + vuoti + [(e, e)]; D = {(0, 0): (0, None)}
    for q in range(1, len(P)):
        for u in range(1, len(fr) + 1):
            best = None
            for q0 in range(q):
                for u0 in range(max(0, u - 5), u):
                    if (q0, u0) not in D: continue
                    x = (att[P[q][0]] - att[P[q0][1]]); y = peso[u0:u].sum() * v; c = D[q0, u0][0] + (np.log(max(x, 3) / y)) ** 2 * y ** .5 + .25 * (u - u0 - 1) + .02 * (q - q0 - 1) * min(60, sum(z - w for w, z in P[q0 + 1:q]))
                    if best is None or c < best[0]: best = (c, (q0, u0))
            if best: D[q, u] = best
    c = (len(P) - 1, len(fr)); tr = []
    while c != (0, 0) and c in D: p = D[c][1]; tr.append((p, c)); c = p
    ev = []
    for (q0, u0), (q1, u1) in reversed(tr):
        s = [x for k in fr[u0:u1] for x in k]; g = np.nonzero(on[P[q0][1]:P[q1][0]])[0] + P[q0][1]; w = np.r_[0, np.cumsum([d for _, d in s])]; w /= w[-1]
        for (z, _), h in zip(s, w): ev += [int(g[min(len(g) - 1, int(h * len(g)))]), z]
        ev += [int(P[q1][0]), 0]
    ris[i] = ev
json.dump(ris, open('public/voce/labbra.json', 'w'), separators=(',', ':')); print(len(ris), 'labiali', os.path.getsize('public/voce/labbra.json') // 1024, 'KB')
