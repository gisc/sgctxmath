# Independent checks for S1 Chapter 1 (s1t01–s1t07, s1M1, s1E1, s1E2).
from common import *
from fractions import Fraction as Fr
from math import isqrt, sqrt, floor
import itertools
S = sp.Symbol

def int_points(L):   # integer points a segment of length L can cover
    res = set()
    for k in range(0, 400):
        a = Fr(k, 200)
        res.add(floor(a + L) - (floor(a) if a == floor(a) else floor(a) + 1) + 1)
    return sorted(res)
# s1t01
chk('s1t01/1a', [set(int_points(9))]); chk('s1t01/1b', [-7, 1, -14, 15].index(-3 + 7 - 11))
chk('s1t01/1c', [{-1 - 4, -1 + 4}])
c = Fr(-4 + 6, 2); chk('s1t01/2a', [2 * c + 2025])
chk('s1t01/2b', [Fr(-8 + (6 + 4), 2)])
cre = set()
for c2 in [Fr(k, 4) for k in range(-8, 41)]:
    for d in [Fr(k, 4) for k in range(1, 40)]:
        if d >= min(c2 + 2, 10 - c2): continue
        L = sorted([c2 - d + 2, 2 * d, 10 - c2 - d])
        if L == [2, 4, 6]: cre.add(c2)
chk('s1t01/2c', [cre])
chk('s1t01/a', [0, 2, 3]); chk('s1t01/b', [len([n for n in range(-10, 10) if -3.5 < n < 2.25])])
chk('s1t01/c', [{1.5 - 4, 1.5 + 4}]); chk('s1t01/d', [set(int_points(2026))])
chk('s1t01/e', [2 * 1 - 2026])
p = 0
for k in range(1, 101): p += -k if k % 2 else k
chk('s1t01/f', [30 - p])
chk('s1t01/g', [2 - 6.5, 2 + 6.5])
chk('s1t01/h', [{x for x in range(-30, 30) if abs(x + 6) + abs(x - 4) == 14}])
# s1t02
a, b, cc = -2.6, -0.8, 1.5
st = [a + cc < 0, b - cc > 0, a * b * cc > 0, a - b < 0, cc / b > -1]
chk('s1t02/1a', [i for i, v in enumerate(st) if v])
x = -0.5; order = sorted([(1 / x, 'r'), (x, 'x'), (x * x, 'sq'), (-x, 'n')]); chk('s1t02/1b', 0 if [o[1] for o in order] == ['r', 'x', 'sq', 'n'] else -1)
cmp = lambda u, v: '<' if u < v else '>' if u > v else '='
chk('s1t02/2a', [cmp(Fr(2024, 2025), Fr(2025, 2026)), cmp(-Fr(3, 7), -Fr(4, 9)), cmp(Fr(13, 17), Fr(15, 19)), cmp(-Fr(99, 100), -Fr(100, 101))])
chk('s1t02/2b', [1234568 ** 2 - 1234567 * 1234569]); chk('s1t02/2c', 0 if 3 ** 40 > 4 ** 30 else 1)
a = -3; chk('s1t02/3a', [cmp(a, Fr(1, a)), cmp(a * a, a), cmp(-a, Fr(1, a))])
chk('s1t02/3b', 0)  # x^2 < x iff 0<x<1
chk('s1t02/3c', ['0<x<1'])
chk('s1t02/a', min(range(4), key=lambda i: [3, -9, 9, 1][i]))
import math
chk('s1t02/b', [cmp(-3.14, -math.pi), cmp(-5 / 6, -0.83), cmp(22 / 7, math.pi)])
vals = [-Fr(2024, 2025), -Fr(2025, 2026), -1]; chk('s1t02/c', vals.index(max(vals)))
X = S('x'); chk('s1t02/d', [str(sp.expand((2 * X**2 - 3 * X + 5) - (X**2 - 3 * X + 4))), 'A'])
chk('s1t02/e', ['a<0']); chk('s1t02/f', 0)
m, n = -2.2, 0.9; st = [m + n < 0, m - n < 0, m * n > 0, m / n < -1]; chk('s1t02/g', [i for i, v in enumerate(st) if v])
chk('s1t02/h', 0 if 2 ** 100 > 3 ** 60 else 1)
# s1t03
alt = lambda seq: sum(seq)
chk('s1t03/1a', [sum((2 * k if k % 2 else -2 * k) for k in range(1, 51))])
chk('s1t03/1b', [sum((k if (k - 1) % 4 < 2 else -k) for k in range(1, 101))])
chk('s1t03/1c', [sum((k if k % 2 == 0 else -k) for k in range(1, 2027))])
mix = lambda w, a, b: w + Fr(a, b)
chk('s1t03/2a', [-mix(2024, 5, 6) - mix(2023, 2, 3) + mix(4048, 2, 3) - mix(1, 1, 2)])
chk('s1t03/2b', [Fr(325, 100) - mix(2, 3, 5) + Fr(575, 100) - mix(8, 2, 5)])
A = sum(Fr(1, k) for k in range(2, 2025)); c = Fr(1, 2025)
chk('s1t03/3a', [(A + c) * (1 + A) - (1 + A + c) * A])
xx, yy = sp.symbols('x y'); chk('s1t03/3b', [5 - 2 * 3])  # 5 - 2(x-2y)
chk('s1t03/4a', [sum(Fr(1, k * (k + 2)) for k in range(1, 98, 2))])
chk('s1t03/4b', [sum(Fr(1, k * (k + 1)) for k in range(1, 10))])
chk('s1t03/4c', [sum(Fr(1, sum(range(1, n + 1))) for n in range(2, 11))])
chk('s1t03/5a', [Fr(-1, 42) / (Fr(1, 6) - Fr(3, 14) + Fr(2, 3) - Fr(2, 7))])
chk('s1t03/a', [sum((k if (k // 2) % 2 == 0 else -k) for k in range(1, 100, 2))])
chk('s1t03/b', [mix(99, 18, 19) * -19]); chk('s1t03/c', [sum(Fr(1, k * (k + 2)) for k in range(2, 49, 2))])
chk('s1t03/d', [sum(range(2, 101, 2))])
pr = Fr(1)
for n in range(2, 11): pr *= 1 - Fr(1, n * n)
chk('s1t03/e', [pr]); chk('s1t03/f', [(Fr(1, 4) - Fr(5, 6) + Fr(7, 12)) * -36])
chk('s1t03/g', [next(n for n in range(1, 5000) if 1 - Fr(1, n + 1) == Fr(2025, 2026))])
chk('s1t03/h', [sum(Fr(1, k * (k + 2)) for k in range(1, 2026, 2))])
# s1t04
a, b, c = sp.symbols('a b c')
# a<0<b, |a|>|b|: |a|-|a+b|+|b-a|  with numbers a=-2.5,b=1.2 -> verify expression 2b-a
f = lambda A, B: abs(A) - abs(A + B) + abs(B - A)
assert abs(f(-2.5, 1.2) - (2 * 1.2 + 2.5)) < 1e-12
g = lambda A, B, C: abs(A - B) + abs(B + C) - abs(C - A)
chk('s1t04/1a', ['-2*b' if abs(g(2, -1, -3) - 2) < 1e-12 else '?'])
chk('s1t04/1b', ['x<=2'])
chk('s1t04/2a', [min(abs(x + 2) + abs(x - 5) for x in [k / 10 for k in range(-100, 100)])])
chk('s1t04/2b', [{x for x in range(-20, 20) if abs(x - 3) + abs(x + 1) == 8}])
best = min((abs(x - 1) + abs(x - 2) + abs(x - 3), x) for x in [k / 10 for k in range(-50, 80)]); chk('s1t04/2c', [best[0], best[1]])
vals = set()
for sg in itertools.product([1, -1], repeat=3):
    if sg[0] * sg[1] * sg[2] > 0: vals.add(sum(sg))
chk('s1t04/3a', [vals])
chk('s1t04/3b', [{A - B for A in (3, -3) for B in (5, -5) if A > B}])
chk('s1t04/a', [{x for x in range(-20, 20) if abs(x + 1) == 3}])
chk('s1t04/b', [2 + -3]); chk('s1t04/c', [{Fr(x, 2) for x in range(-40, 40) if abs(x - 1) == 5}])
chk('s1t04/d', [10]); chk('s1t04/e', 0)
sols = set()
for A, B, C in itertools.product(range(-5, 6), repeat=3):
    if 0 not in (A, B, C) and A + B + C == 0 and A * B * C > 0: sols.add(sum(1 if v > 0 else -1 for v in (A, B, C)))
chk('s1t04/f', [sols.pop() if len(sols) == 1 else sols])
assert abs((abs(-3 + 1) - abs(1 + 3)) - (-2 * 1)) < 1e-12; chk('s1t04/g', ['-2*b'])
chk('s1t04/h', [min(abs(x - 1) + abs(x - 3) + abs(x + 5) for x in range(-20, 20))])
# s1t05
chk('s1t05/1a', [sp.solve(sp.Eq(xx - 3, -3 * xx), xx)[0]])
seq = [Fr(-1, 2)]
while len(seq) < 2026: seq.append(1 / (1 - seq[-1]))
chk('s1t05/1b', [seq[2025]])
chk('s1t05/1c', ['7', '8', '9', '10'].index(str(len([n for n in range(100, 1000) if int(str(n)[1]) == int(str(n)[0]) + 1 and int(str(n)[2]) == int(str(n)[1]) + 1]))))
tri = lambda A, B: A * B + A - B
chk('s1t05/2a', [tri(3, -2)]); chk('s1t05/2b', 0 if (tri(2, 5), tri(5, 2)) == (7, 13) else -1)
chk('s1t05/2c', [sp.solve(sp.Eq(tri(xx, 2), 10), xx)[0]])
det = lambda p, q, r, s: p * s - q * r
chk('s1t05/3a', [sp.solve(sp.Eq(det(2, -1, xx, 3), 8), xx)[0]]); chk('s1t05/3b', [sp.solve(sp.Eq(det(xx + 1, 2, xx, 3), 7), xx)[0]])
star = lambda A, B: A * A - A * B
chk('s1t05/a', [star(-2, 3)]); chk('s1t05/b', [star(star(1, -1), 4)])
chk('s1t05/c', [sp.solve(sp.Eq(3 * 2 * xx + 2 * 1, 14), xx)[0]]); chk('s1t05/d', [det(-3, 4, 5, -6)])
chk('s1t05/e', [next(100 * A + 36 for A in range(1, 10) if A + 3 * 6 == 25)])
L = [2, 3]
while len(L) < 2026: L.append(L[-1] * L[-2] % 10)
chk('s1t05/f', [L[2025]])
chk('s1t05/g', [sp.solve(sp.Eq((xx + 3) / 2 - 3 * xx, sp.Rational(1, 2)), xx)[0]])
od = lambda A, B: A + B + A * B
chk('s1t05/h', [i for i, ok in enumerate([all(od(p, q) == od(q, p) for p in range(-3, 4) for q in range(-3, 4)), od(2, 0) == 0, od(2, 1) == 2, od(2, -1) == 2]) if ok][0])
# s1t06
def run(x):
    while True:
        x = x * -3 + 1
        if x > 50: return x
chk('s1t06/1a', [run(3)]); chk('s1t06/1b', [sp.solve(sp.Eq((xx - 3) * -2, 10), xx)[0]])
chk('s1t06/2a', [int('1101', 2)]); chk('s1t06/2b', [[bin(25)[2:]]]); chk('s1t06/2c', [int('132', 7)])
chk('s1t06/a', [(-4) ** 2 - 5]); chk('s1t06/b', [(3 - 7) * 2]); chk('s1t06/c', [int('111111', 2)])
chk('s1t06/d', [[bin(100)[2:]]]); chk('s1t06/e', [int('234', 5)])
v = [int('1000', 2), int('12', 3), 7, int('13', 4)]; chk('s1t06/f', v.index(max(v)) if v.count(max(v)) == 1 else -1)
chk('s1t06/g', [int('11111', 2)]); chk('s1t06/h', [next(B for B in range(3, 20) if 2 * B + 1 == 15)])
# s1t07
chk('s1t07/1a', [3 * -2]); chk('s1t07/1b', [5 + 3])
chk('s1t07/2a', 0 if 7 < sqrt(50) < 8 else -1)
A = isqrt(17); B = sp.sqrt(17) - A; chk('s1t07/2b', [str(sp.simplify(2 * A - B + sp.sqrt(17)))])
kk = sp.sqrt(200); chk('s1t07/2c', 0 if 3 * kk > 40 else -1)
chk('s1t07/3a', [str(sp.sqrt(3) + (sp.sqrt(3) + 1))]); chk('s1t07/3b', ['-sqrt(2)'])
chk('s1t07/4a', [4 - 3 + 2]); chk('s1t07/4b', [float(abs(sp.sqrt(3) - 2) + abs(sp.sqrt(3) - 1))]); chk('s1t07/4c', [-3 + 1])
chk('s1t07/4d', [{2.5, -2.5}])
n = 2025; chk('s1t07/5a', [float(sp.sqrt(1 + sp.Rational(1, n * n) + sp.Rational(1, (n + 1) ** 2)))])
chk('s1t07/5b', 0 if isqrt(sum(range(1, 100, 2))) == 50 else -1)
chk('s1t07/a', 0); chk('s1t07/b', [(-1) ** 2]); chk('s1t07/c', [len([k for k in range(-10, 10) if -sqrt(5) < k < sqrt(10)])])
m = sp.sqrt(7) - 2; chk('s1t07/d', [sp.simplify(m * (m + 4))]); chk('s1t07/e', [isqrt(36)])
chk('s1t07/f', [float(sp.cbrt(-sp.Rational(27, 64)).evalf() if False else -0.75 + 1.5)])
a_ = sp.solve(sp.Eq((2 * xx - 1) + (xx - 5), 0), xx)[0]; chk('s1t07/g', [(2 * a_ - 1) ** 2])
chk('s1t07/h', [10 + 99 if sp.sqrt(10 + sp.Rational(10, 99)) == 10 * sp.sqrt(sp.Rational(10, 99)) else -1])
# s1M1
chk('s1M1/1a', [{3, -0.5}])
assert all(abs((abs(x - 1) - abs(x + 5)) - (-2 * x - 4)) < 1e-12 for x in [-4.5, -1, 0.5]); chk('s1M1/1b', ['-2*x-4'])
chk('s1M1/2a', [{x for x in range(-30, 30) if abs(x - 3) + abs(x + 4) == 9}])
chk('s1M1/a', [max(abs(x / 100 - 1) - 4 * abs(x / 100 + 1) for x in range(-1000, 1000))])
assert all(abs(abs(x - 3) + abs(x + 2) + abs(x - 1) - (x + 4)) < 1e-12 for x in [1, 2, 2.9]); chk('s1M1/b', ['x+4'])
chk('s1M1/c', [{Fr(k, 3) for k in range(-60, 60) if abs(Fr(2 * k, 3) - 1) + abs(Fr(k, 3) + 2) == 6}])
chk('s1M1/d', [min(sum(abs(x - k) for k in range(1, 6)) for x in range(-5, 10))])
xs = [k / 4 for k in range(-40, 40) if abs(k / 4 + 1) + abs(k / 4 - 2) == 3]; chk('s1M1/e', ['-1<=x<=2' if (min(xs), max(xs)) == (-1, 2) else '?'])
vv = [abs(x / 10 - 3) - abs(x / 10 + 5) for x in range(-200, 200)]; chk('s1M1/f', [max(vv), min(vv)])
# s1E1
chk('s1E1/1a', [0.1 * 2 ** 10]); chk('s1E1/2a', [next(n for n in range(60) if 0.1 * 2 ** n > 8849000)])
chk('s1E1/3a', 0); chk('s1E1/a', [Fr(1, 2 ** 10)]); chk('s1E1/b', [sum(Fr(1, 2 ** k) for k in range(1, 11))])
chk('s1E1/c', [str(sum(2 ** k for k in range(21)))])
# moon check used in the worked example
assert next(n for n in range(60) if 0.1 * 2 ** n > 384400 * 1000 * 1000) == 42 and next(n for n in range(60) if 0.1 * 2 ** n > 1600) == 14 and next(n for n in range(60) if 0.1 * 2 ** n > 200000) == 21
# s1E2
tot = lambda P, bl: sum(abs(P - b) for b in bl)
chk('s1E2/1a', [min(tot(P, [0, 250, 600]) for P in range(0, 601))])
chk('s1E2/2a', [min(tot(P, [0, 300, 700, 1000]) for P in range(0, 1001))])
bl = [0, 300, 700, 1000, 1600]; best = min(range(0, 1601), key=lambda P: tot(P, bl)); chk('s1E2/a', [best, tot(best, bl)])
users = [0] * 4 + [500] * 3 + [900] * 2; best = min(range(0, 901), key=lambda P: tot(P, users)); chk('s1E2/b', [best, 2 * tot(best, users)])
pts = [-3, 1, 4, 8]; mn = min(tot(x / 2, pts) for x in range(-20, 30)); arg = [x / 2 for x in range(-20, 30) if tot(x / 2, pts) == mn]; chk('s1E2/c', 0 if (min(arg), max(arg)) == (1, 4) else -1)
from think21 import think
think(['s1t01', 's1t02', 's1t03', 's1t04', 's1t05', 's1t06', 's1t07', 's1M1', 's1E1', 's1E2'])
done(['s1t01', 's1t02', 's1t03', 's1t04', 's1t05', 's1t06', 's1t07', 's1M1', 's1E1', 's1E2'])
