import json, itertools, random, unicodedata
P = json.load(open('crucigramas_palabras.json'))
def norm(s): return ''.join(c for c in unicodedata.normalize('NFD', s.upper()) if unicodedata.category(c) != 'Mn' or c == '̃').replace('Ñ','Ñ')
def colocar(words):
    # coloca palabras con cruces; devuelve lista (w,r,c,dir) o None
    grid = {}; pl = []
    def puede(w, r, c, d):
        dr, dc = (0, 1) if d == 'H' else (1, 0)
        cruces = 0
        if (r - dr, c - dc) in grid or (r + dr*len(w), c + dc*len(w)) in grid: return -1
        for i, ch in enumerate(w):
            rr, cc = r + dr*i, c + dc*i
            g = grid.get((rr, cc))
            if g:
                if g[0] != ch or g[1] == d: return -1
                cruces += 1
            else:
                # vecinos laterales vacíos
                if d == 'H' and ((rr-1, cc) in grid or (rr+1, cc) in grid): return -1
                if d == 'V' and ((rr, cc-1) in grid or (rr, cc+1) in grid): return -1
        return cruces
    def poner(w, r, c, d):
        dr, dc = (0, 1) if d == 'H' else (1, 0)
        for i, ch in enumerate(w): grid[(r + dr*i, c + dc*i)] = (ch, d)
        pl.append((w, r, c, d))
    poner(words[0], 0, 0, 'H')
    for w in words[1:]:
        best = None
        for (pr, pc), (ch, d0) in list(grid.items()):
            for i, x in enumerate(w):
                if x != ch: continue
                d = 'V' if d0 == 'H' else 'H'
                r, c = (pr - i, pc) if d == 'V' else (pr, pc - i)
                k = puede(w, r, c, d)
                if k > 0:
                    rs = [p[0] for p in grid] + ([r, r+len(w)-1] if d=='V' else [r]); cs = [p[1] for p in grid] + ([c, c+len(w)-1] if d=='H' else [c])
                    area = (max(rs)-min(rs)+1) * (max(cs)-min(cs)+1)
                    sc = (k, -area)
                    if not best or sc > best[0]: best = (sc, (w, r, c, d))
        if not best: return None
        poner(*best[1])
    rs = [p[0] for p in grid]; cs = [p[1] for p in grid]
    r0, c0 = min(rs), min(cs)
    return [(w, r - r0, c - c0, d) for w, r, c, d in pl], max(rs)-r0+1, max(cs)-c0+1
out = {}
random.seed(7)
for t, lst in P.items():
    ws = [(norm(w), q) for w, q in lst]
    best = None
    for perm in itertools.permutations(range(len(ws))):
        res = colocar([ws[i][0] for i in perm])
        if not res: continue
        pl, H, W = res
        if max(H, W) > 11: continue
        sc = (max(H, W), H*W)
        if not best or sc < best[0]: best = (sc, pl, H, W)
    assert best, t
    _, pl, H, W = best
    pistas = {w: q for w, q in ws}
    # numeración por posición
    starts = sorted({(r, c) for w, r, c, d in pl})
    num = {s: i+1 for i, s in enumerate(starts)}
    out[t] = {'filas': H, 'columnas': W, 'palabras': [{'palabra': w, 'fila': r, 'col': c, 'dir': d, 'num': num[(r, c)], 'pista': pistas[w]} for w, r, c, d in pl]}
    print(t, H, 'x', W)
    g = [['·']*W for _ in range(H)]
    for w, r, c, d in pl:
        for i, ch in enumerate(w): g[r+(i if d=='V' else 0)][c+(i if d=='H' else 0)] = ch
    print('\n'.join(' '.join(x) for x in g))
json.dump(out, open('crucigramas.json', 'w'), ensure_ascii=False)
