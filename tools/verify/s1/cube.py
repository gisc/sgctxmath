# Fold a net of unit squares onto a cube by rolling. Returns {cell: face} or None if two cells land on the same face.
def fold(cells):
    cells = [tuple(c) for c in cells]
    S = set(cells)
    if len(S) != 6: return None
    # orientation: which face is down, north, east (as face names U D N S E W fixed to cube)
    start = cells[0]
    # state: mapping of directions (down, n, s, e, w, up) -> cube face id
    st = {'d': 0, 'u': 1, 'n': 2, 's': 3, 'e': 4, 'w': 5}
    res = {start: st['d']}
    stack = [(start, st)]
    seen = {start}
    def roll(s, dirn):
        s = dict(s)
        if dirn == 'e': s['d'], s['e'], s['u'], s['w'] = s['e'], s['u'], s['w'], s['d']
        if dirn == 'w': s['d'], s['w'], s['u'], s['e'] = s['w'], s['u'], s['e'], s['d']
        if dirn == 'n': s['d'], s['n'], s['u'], s['s'] = s['n'], s['u'], s['s'], s['d']
        if dirn == 's': s['d'], s['s'], s['u'], s['n'] = s['s'], s['u'], s['n'], s['d']
        return s
    moves = {'e': (1, 0), 'w': (-1, 0), 'n': (0, -1), 's': (0, 1)}
    while stack:
        c, s = stack.pop()
        for d, (dx, dy) in moves.items():
            nc = (c[0] + dx, c[1] + dy)
            if nc in S and nc not in seen:
                ns = roll(s, d); seen.add(nc); res[nc] = ns['d']; stack.append((nc, ns))
    if len(seen) != 6 or len(set(res.values())) != 6: return None
    return res
def opposite(cells):
    f = fold(cells)
    if f is None: return None
    opp = {0: 1, 1: 0, 2: 3, 3: 2, 4: 5, 5: 4}
    inv = {v: k for k, v in f.items()}
    return {c: inv[opp[f[c]]] for c in f}
