# Independent checks for S1 Chapter 6 (s1t22–s1t24) and the Challenge Space (s1CZ).
from common import *
from fractions import Fraction as Fr
import math
def walk(n):  # zigzag: x = n, y cycles 2,0,1,0
    return (n, [2, 0, 1, 0][(n - 1) % 4])
assert walk(2027) == (2027, 1)
chk('s1t22/1a', [walk(10)]); chk('s1t22/1b', [walk(2025)])
def spiral(n):
    pts = [(1, 0)]; k = 1
    while len(pts) < n:
        last = pts[-1]
        m = len(pts) % 4
        if m == 1: pts.append((k, k))
        elif m == 2: pts.append((-k, k))
        elif m == 3: pts.append((-k, -k))
        else: k += 1; pts.append((k, -(k - 1)))
    return pts[n - 1]
assert [spiral(i) for i in range(1, 10)] == [(1,0),(1,1),(-1,1),(-1,-1),(2,-1),(2,2),(-2,2),(-2,-2),(3,-2)]
assert spiral(2026) == (507, 507)
chk('s1t22/2a', [spiral(20)]); p = spiral(2027); chk('s1t22/2b', 1 if p[0] < 0 < p[1] else -1)
chk('s1t22/a', 1); chk('s1t22/b', [4])
a = sp.Symbol('a'); av = sp.solve(2 * a - 1, a)[0]; chk('s1t22/c', [(0, av + 3)])
chk_ok = all((m + 2 > 0 and m - 1 < 0) == (-2 < m < 1) for m in [Fr(i, 10) for i in range(-50, 50)]); assert chk_ok; chk('s1t22/d', ['-2<m<1'])
P_ = (1, 1)
for n in range(1, 101): P_ = (P_[0] + 2, P_[1]) if n % 2 == 1 else (P_[0], P_[1] + 1)
chk('s1t22/e', [P_])
# s1t23
part = lambda p: (p[1] - 1, -p[0])
A = [(3, 1)]
for _ in range(2030): A.append(part(A[-1]))
assert A[2025] == (0, -3)
turn = lambda p: (1 - p[1], p[0] + 1)
B = [(2, 0)]
for _ in range(2030): B.append(turn(B[-1]))
chk('s1t23/1a', [B[2026]])
x, y = sp.symbols('x y'); s = sp.solve([x + 3 * y - 5, 3 * x + y - 7], [x, y]); assert (s[x], s[y]) == (2, 1)
chk('s1t23/2a', [sp.solve(a * -2 + 3, a)[0]])
taxi = lambda d: sum(1 for i in range(-10, 11) for j in range(-10, 11) if abs(i) + abs(j) == d)
assert taxi(2) == 8
chk('s1t23/3a', [3 + 4]); chk('s1t23/3b', [taxi(3)])
chk('s1t23/a', [(2, 3)]); chk('s1t23/b', [(1 - 3, -1 + 2)])
chk('s1t23/c', [sum(1 for i in range(-5, 6) for j in range(-5, 6) if max(abs(i), abs(j)) == 2)])
chk('s1t23/d', [next((i, j) for i in range(-10, 11) for j in range(-10, 11) if part((i, j)) == (2, 5))])
# s1t24 — shoelace
def area(*ps): return abs(sum(ps[i][0] * ps[(i + 1) % len(ps)][1] - ps[(i + 1) % len(ps)][0] * ps[i][1] for i in range(len(ps)))) / 2
assert area((0,0),(6,0),(5,4),(1,5)) == 22.5 and 30 - 2.5 - 2 - 2 - 1 == 22.5
chk('s1t24/1a', [area((-2,-1),(3,0),(1,4))]); chk('s1t24/1b', [area((0,0),(4,0),(6,3),(1,5))])
t = sp.Symbol('t'); assert sp.solve(sp.Rational(1, 2) * 2 * t * 6 - 15, t)[0] == sp.Rational(5, 2)
Pt = (10, 2 * 6 - 10); chk('s1t24/2a', [area((0, 0), Pt, (0, 6))])
chk('s1t24/2b', [set(q for q in range(-20, 21) if area((0, q), (0, 0), (10, 6)) == 20)])
chk('s1t24/a', [area((0,0),(4,0),(0,3))]); chk('s1t24/b', [area((1,1),(5,1),(3,6))])
chk('s1t24/c', [set(c for c in range(-20, 21) if area((-3,0),(5,0),(2,c)) == 12)])
chk('s1t24/d', [area((-2,0),(3,0),(4,3),(0,4))])
chk('s1t24/e', [set(T for T in range(0, 30) if area((0,4),(6,0),(T,0)) == 6)])
# s1CZ
for n in range(2, 60): assert sum(Fr(1, k * k) for k in range(1, n + 1)) < 2
for n in range(1, 60): assert sum(Fr(1, k) for k in range(n + 1, 2 * n + 1)) >= Fr(1, 2)
seen.update({'s1CZ/a', 's1CZ/b', 's1CZ/f', 's1CZ/k'})
pr = Fr(1)
for k in range(2, 51): pr *= 1 - Fr(1, k * k)
chk('s1CZ/c', [pr])
s = sp.solve([2 * x + 3 * y - 2, 4 * x - 3 * y - 1], [x, y]); u, v = s[x], s[y]
s2 = sp.solve([x + y - 1 / u, x - y - 1 / v], [x, y]); chk('s1CZ/d', [(s2[x], s2[y])])
chk('s1CZ/e', [len([(X, Y) for X in range(1, 40) for Y in range(1, 25) if 3 * X + 5 * Y == 100])])
for n in range(0, 50): r = math.isqrt(n * (n + 1) * (n + 2) * (n + 3) + 1); assert r * r == n * (n + 1) * (n + 2) * (n + 3) + 1
chk('s1CZ/g', [len([X for X in range(-50, 50) if abs(X - 1) + abs(X + 2) == 3])])
chk('s1CZ/h', [next(A_ for A_ in range(0, 10) if len([X for X in range(-50, 50) if abs(abs(X) - 2) == A_]) == 3)])
# real solutions for h: check no fractional a gives 3 solutions
for A_ in [Fr(i, 4) for i in range(0, 40)]:
    sols = set()
    for base in (2 + A_, 2 - A_):
        if base > 0: sols |= {base, -base}
        elif base == 0: sols.add(0)
    assert (len(sols) == 3) == (A_ == 2)
res = sorted({Fr(k, d) for d in range(1, 61) for k in range(1, d) if sum((m * Fr(k, d)).denominator == 1 for m in (2, 3, 4, 6, 12)) == 3})
chk('s1CZ/i', [set(res)])
chk('s1CZ/j', [min(abs(Fr(X, 10) - 1) + abs(Fr(X, 10) - 3) + abs(Fr(X, 10) - 8) for X in range(-100, 200))])
P_ = Fr(1)
for k in range(1, 100, 2): P_ *= Fr(k, k + 1)
assert P_ < Fr(1, 10)
from think21 import think
think(['s1t22', 's1t23', 's1t24', 's1CZ'])
done(['s1t22', 's1t23', 's1t24', 's1CZ'])
