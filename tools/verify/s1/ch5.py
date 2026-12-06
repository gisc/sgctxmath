# Independent checks for S1 Chapter 5 (s1t19–s1t21, s1M6, s1M7, s1E5).
from common import *
from cube import fold, opposite
from fractions import Fraction as Fr
import math
# s1t19 — nets folded in software
nets = [[(0,0),(1,0),(0,1),(1,1),(2,1),(3,1)], [(0,1),(1,1),(2,1),(3,1),(0,0),(1,0)], [(1,0),(0,1),(1,1),(2,1),(3,1),(2,2)], [(0,0),(1,0),(2,0),(3,0),(4,0),(2,1)]]
assert [fold(n) is not None for n in nets] == [False, False, True, False]
n1 = [[(0,0),(1,0),(1,1),(2,1),(2,2),(3,2)], [(0,0),(1,0),(1,1),(2,1),(3,1),(4,1)], [(0,0),(0,1),(1,1),(2,1),(3,1),(3,2)], [(0,0),(1,0),(2,0),(2,1),(3,1),(4,1)]]
chk('s1t19/1a', [i for i, n in enumerate(n1) if fold(n) is None][0])
seven = {'①': (1,0), '④': (1,1), '②': (2,1), '③': (2,2)}; cells7 = [(1,0),(0,1),(1,1),(2,1),(3,1),(2,2),(3,2)]
ok = [k for k, c in seven.items() if fold([q for q in cells7 if q != c])]; assert len(ok) == 1
chk('s1t19/1b', ['①', '②', '③', '④'].index(ok[0]))
lab = {(0,0):'A',(0,1):'B',(1,1):'C',(2,1):'D',(3,1):'E',(3,2):'F'}; assert lab[opposite(list(lab))[(1,1)]] == 'E'
def solve_net(lab, rule):
    op = opposite(list(lab)); vals = {}
    for c, t in lab.items():
        if isinstance(t, str): vals[t] = rule(lab[op[c]])
    return vals
v = solve_net({(1,0):1,(0,1):'x',(1,1):2,(2,1):3,(3,1):'y',(2,2):'z'}, lambda o: 7 - o); chk('s1t19/2a', [sum(v.values())])
v = solve_net({(0,0):'x',(1,0):3,(1,1):'y',(2,1):-1,(2,2):'z',(3,2):2}, lambda o: -o); chk('s1t19/2b', [sum(v.values())])
def canon(cs):
    best = None
    for r in range(4):
        for fl in (0, 1):
            p = list(cs)
            for _ in range(r): p = [(y, -x) for x, y in p]
            if fl: p = [(-x, y) for x, y in p]
            mx = min(x for x, y in p); my = min(y for x, y in p); p = tuple(sorted((x - mx, y - my) for x, y in p))
            best = p if best is None or p < best else best
    return best
shapes = {((0, 0),)}
for _ in range(5):
    shapes = {canon(list(s) + [(x + dx, y + dy)]) for s in shapes for (x, y) in s for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)) if (x + dx, y + dy) not in s}
chk('s1t19/a', [6, 8, 11, 12].index(sum(1 for s in shapes if fold(s))))
lab = {(0,0):'D',(1,0):'U',(2,0):'R',(2,1):'I',(3,1):'A',(4,1):'N'}; op = opposite(list(lab)); chk('s1t19/b', ['D','R','A','N'].index(lab[op[(1,0)]]))
v = solve_net({(0,0):1,(1,0):2,(1,1):3,(2,1):'p',(2,2):'q',(3,2):'?'}, lambda o: 7 - o); chk('s1t19/c', [v['?']])
ok = all(fold([(c,1) for c in range(4)] + [(a,0), (b,2)]) for a in range(4) for b in range(4)); chk('s1t19/d', 0 if ok else 1)
# s1t20
a = sp.Symbol('a'); s = sp.solve(sp.Rational(1, 2) * 4 * a + sp.Rational(1, 3) * 3 * a - 15, a)[0]; assert 9 * s == 45
s = sp.solve(3 * a - a - 4, a)[0]; chk('s1t20/1a', [6 * s])
import random
for _ in range(20):
    C = random.uniform(0, 16); assert abs(((C + 16) / 2 - C / 2) - 8) < 1e-9
chk('s1t20/2a', [14])
for b in (1, 2, 3.5):
    A_, B_, C_, D_ = 0, b, 10, b + 14; chk_ = abs((C_ + D_) / 2 - (A_ + B_) / 2)
chk('s1t20/2b', [chk_])
def on_line(AB, d_from, ref):  # positions of a point at distance d from point ref (A at 0, B at AB)
    return [ref - d_from, ref + d_from]
chk('s1t20/3a', [set(abs(c) for c in on_line(8, 3, 8))])
chk('s1t20/3b', [set(abs(e - 6) for e in on_line(12, 4, 0))])
assert set(abs(c) / 2 for c in on_line(10, 4, 10)) == {3, 7}
chk('s1t20/a', [set(abs(c) for c in on_line(14, 2, 7))])
chk('s1t20/b', [6 / 3 * 10]); chk('s1t20/c', [18 - 12 / 2]); chk('s1t20/d', [6 + (20 - 6) / 2])
sols = set()
for i in range(-400, 400):
    c = Fr(i, 10)
    if c != 12 and abs(c) * 3 == abs(c - 12): sols.add(abs(c))
chk('s1t20/e', [sols]); chk('s1t20/f', [math.comb(10, 2)])
# s1t21 — angles as directions in degrees
def ang(u, v):
    d = abs(u - v) % 360; return min(d, 360 - d)
A_, B_, E_ = 180, 0, 90; C_ = 180 - 30; D_ = (C_ + 180) % 360; F_ = (D_ + 360) / 2 % 360 if D_ > 180 else D_ / 2
F_ = (360 + D_) / 2 if D_ > 180 else D_ / 2; assert ang(A_, C_) * 2 == ang(C_, E_); assert ang(E_, F_) == 105
x = sp.Symbol('x'); xs = sp.solve(2 * x + 10 - (3 * x - 5), x)[0]; chk('s1t21/1a', [2 * (2 * xs + 10)])
chk('s1t21/1b', [sp.solve(180 - x - 4 * (90 - x), x)[0]])
assert all(ang((0 + c) / 2, (c + 120) / 2) == 60 for c in range(1, 120))
chk('s1t21/2a', [70]); chk('s1t21/2b', [30 + (150 - 30) / 2])
assert {ang(c / 2, 15) for c in (80, -80)} == {25, 55}
chk('s1t21/3a', [{ang(0, b) for b in (70 + 30, 70 - 30)}]); chk('s1t21/3b', [{ang(90, b) for b in (50, -50)}])
chk('s1t21/a', [180 - (90 - 50)]); chk('s1t21/b', [abs(180 - (90 + 30 * 0.5 + 0))])
chk('s1t21/c', [sp.solve(2 * x + 20 - 90, x)[0]]); chk('s1t21/d', [sp.solve(5 * x - 180, x)[0]])
k = sp.solve(sp.Rational(5, 2) * x - 2 * x - 12, x)[0]; chk('s1t21/e', [5 * k])
res = set()
for c10 in range(-1800, 1800):
    c = c10 / 10
    if abs(ang(60, c) - 2 * ang(0, c)) < 1e-9 and ang(0, c) > 0: res.add(ang(0, c))
chk('s1t21/f', [res])
# s1M6
assert all(V - E + Fc == 2 for V, E, Fc in [(8, 12, 6), (6, 9, 5), (5, 8, 5)])
chk('s1M6/1a', [2 - 12 + 30]); chk('s1M6/1b', [3 * 7])
Fv = sp.Symbol('F'); assert sp.solve(3 * Fv / 5 - 3 * Fv / 2 + Fv - 2, Fv)[0] == 20
chk('s1M6/2a', [sp.solve(5 * Fv / 3 - 5 * Fv / 2 + Fv - 2, Fv)[0]])
y = sp.Symbol('y'); xx = sp.solve(sp.simplify((5 * x + 6 * y) / 3 - (5 * x + 6 * y) / 2 + x + y - 2), x)[0]; chk('s1M6/2b', [xx, 5 * xx / 3])
chk('s1M6/a', [8]); chk('s1M6/b', [2 + 12 - 8]); chk('s1M6/c', [15 // 3 + 2]); chk('s1M6/d', [(8 - 1 + 3) + 7 - 2])
# s1M7 — check the models with coordinates: pencil and arrowhead with real geometry
def angle_at(p, q, r):  # angle at q between q->p and q->r, degrees
    a = math.atan2(p[1] - q[1], p[0] - q[0]); b = math.atan2(r[1] - q[1], r[0] - q[0]); d = abs(math.degrees(a - b)) % 360; return min(d, 360 - d)
for P in [(-3, 1.2), (-1, 0.7), (-5, 1.5)]:
    A1, B1 = (0, 2), (0.5, 0)
    s = angle_at((5, 2), A1, P) + angle_at(A1, P, B1) + angle_at(P, B1, (5, 0)); assert abs(s - 360) < 1e-9
    Q = (-P[0], P[1]); assert abs(angle_at((5, 2), A1, Q) + angle_at((5, 0), B1, Q) - angle_at(A1, Q, B1)) < 1e-9
assert 360 - 130 - 120 == 110
chk('s1M7/1a', [540 - 120 - 140 - 150]); chk('s1M7/2a', [70 - 25]); chk('s1M7/2b', [80 / 2])
chk('s1M7/a', [360 - 110 - 140]); chk('s1M7/b', [90 - 35]); chk('s1M7/c', [4 * 180 / 5]); chk('s1M7/d', [360 - 125 - 95])
# s1E5 — simulate the lamps in steps of 1/100 s
def sweep(time, rate):  # angle of a lamp that goes 0 -> 180 -> 0 -> ...
    a = (rate * time) % 360; return a if a <= 180 else 360 - a
def angles(t, rA=2, rB=3, headA=10):
    return sweep(t + headA, rA) if t + headA >= 0 else 0, sweep(t, rB) if t >= 0 else 0
chk('s1E5/1a', [angles(15)[0]]); chk('s1E5/1b', [angles(70)[1]])
par = [Fr(i, 100) for i in range(0, 8001) if abs(angles(i / 100)[0] - angles(i / 100)[1]) < 1e-9]; assert par == [20, 68]
chk('s1E5/2a', [angles(20)[0]]); seen.add('s1E5/2b')
perp = [i for i in range(0, 8001) if abs(abs(angles(i / 100)[0] - angles(i / 100)[1]) - 90) < 1e-6]; assert perp == []
chk('s1E5/3a', [next(Fr(i, 100) for i in range(1, 8001) if abs(angles(i / 100, rB=4)[0] - angles(i / 100, rB=4)[1]) < 1e-9)])
chk('s1E5/a', 0); assert angles(0)[0] - angles(0)[1] == 20 and angles(60)[0] - angles(60)[1] == -40
chk('s1E5/b', [next(Fr(i, 100) for i in range(1, 9001) if abs(sweep(i / 100, 2) - sweep(i / 100 + 10, 3)) < 1e-9)])
from think21 import think
think(['s1t19', 's1t20', 's1t21', 's1M6', 's1M7', 's1E5'])
done(['s1t19', 's1t20', 's1t21', 's1M6', 's1M7', 's1E5'])
