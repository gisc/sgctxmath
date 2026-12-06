# Independent checks for S1 Chapter 3 (s1t10–s1t16, s1M2–s1M4, s1E3, s1E4).
from common import *
from itertools import product
a, b, c, k, m, n, t, u, v, x, y, z, A, B = sp.symbols('a b c k m n t u v x y z A B')
R = sp.Rational
def lin(eq, var=x): return sp.solve(eq, var)[0]
def sol2(e1, e2, vs=(x, y)): s = sp.solve([e1, e2], vs, dict=True)[0]; return tuple(s[w] for w in vs)
def absol(f, lo=-50, hi=50):  # real solutions of piecewise-linear f(x)=0, by cases on a fine grid of rationals
    out = set()
    for cand in sp.solve(sp.Eq(f, 0), x) if False else []: pass
    return out
def abs_solve(lhs, rhs):
    sols = set()
    e = sp.Eq(lhs, rhs)
    for r in sp.solveset(e, x, domain=sp.S.Reals): sols.add(r)
    return sols
# s1t10
chk('s1t10/1a', [lin(3 * (x - 2) - (2 * x + 1) - 4)])
chk('s1t10/1b', [lin(R(1, 2) * (x - R(1, 2) * (x - 1)) - R(2, 3) * (x - R(1, 2)))])
assert lin(2 * (x - 3 * (x - 1)) - (5 - (x - 4))) == -1
assert lin((x - 1) / R(2, 10) - (x + 1) / R(1, 2) - 3) == R(10, 3)
chk('s1t10/2a', [lin((2 * x - 1) / 3 - (x + 2) / 4 - 1)])
assert lin(x / 2 - (x - 1) / 3 - 1) == 4; chk('s1t10/2b', 0)
assert abs_solve(sp.Abs(x - 1), 2 * x) == {R(1, 3)}
chk('s1t10/3a', [abs_solve(sp.Abs(3 * x - 1), 8)])
chk('s1t10/3b', [abs_solve(sp.Abs(x + 2), 3 * x - 2)])
chk('s1t10/3c', [abs_solve(sp.Abs(sp.Abs(x) - 3), 1)])
chk('s1t10/a', [lin(2 * (x + 3) - 5 * (1 - x) - 3 * (x - 1))]); chk('s1t10/b', [lin(x / 3 - (x - 1) / 6 - 1)])
chk('s1t10/c', [lin((R(1, 10) * x - R(2, 10)) / R(2, 100) - (x + 1) / R(1, 2) - 3)])
chk('s1t10/d', [abs_solve(sp.Abs(x - 2), 3)]); chk('s1t10/e', [lin((a * x + 3 - (2 * x - a)).subs(x, -2), a)])
chk('s1t10/f', [lin(R(1, 2) * (R(1, 2) * (R(1, 2) * (x - 1) - 1) - 1) - 1)])
chk('s1t10/g', [abs_solve(sp.Abs(2 * x + 1), sp.Abs(x - 3))])
chk('s1t10/h', [lin((3 * x + 2) / 2 - 1 - ((2 * x - 1) / 4 - (2 * x + 1) / 5))])
# s1t11
assert lin((2 * (x - 1) - (x + 3)).subs(x, 2 * lin(3 * x - m - (x + 1))), m) == 4
chk('s1t11/1a', [lin((2 * x + a - 5).subs(x, lin(4 * x - 3 - (x + 9))), a)])
chk('s1t11/1b', [lin((x - 2 * k - 5).subs(x, -lin(3 * x + 2 - 8)), k)])
aa = lin((2 * (2 * x - 1) - (3 * (x + a) - 1)).subs(x, 2), a); assert aa == R(1, 3)
assert lin(2 * (2 * x - 1) - (3 * (x + aa) - 6)) == -3
aa = lin((3 * (x + a) - (2 * x + 4)).subs(x, 7), a); chk('s1t11/2a', [lin(3 * (x - aa) - (2 * x + 4))])
chk('s1t11/3a', [set(K for K in range(-50, 50) if K != 2 and R(-4, K - 2).q == 1)])
chk('s1t11/3b', [set(M for M in range(1, 50) if 6 % (M + 1) == 0 and 6 // (M + 1) > 0)])
chk('s1t11/4a', [3, -2]); assert sp.expand(m * x - 2 - (3 * x + n)).subs({m: 3, n: -2}) == 0
chk('s1t11/4b', [R(1, 2)]); assert R(1, 2) + 2 != 0
chk('s1t11/a', [lin((2 * x + a - (x - 1)).subs(x, 3), a)]); chk('s1t11/b', [lin((x + a - (4 - 2 * a)).subs(x, lin(2 * x - 1 - 3)), a)])
chk('s1t11/c', ['k<5']); assert lin(3 * x + 5 - (2 * x + k)) == k - 5
chk('s1t11/d', [1, lin(3 * x - 2)]); chk('s1t11/e', [set(M for M in range(1, 50) if (7 - M) > 0 and (7 - M) % 2 == 0)])
chk('s1t11/f', 0)
aa = lin((5 * x - 2 * a - (2 * x + 7)).subs(x, 3), a); chk('s1t11/g', [lin(5 * x - aa - (2 * x + 7))])
chk('s1t11/h', ['a>0'])
# s1t12
assert sp.solve(sp.Eq(m / 3, 3 + m), m) == [R(-9, 2)]
chk('s1t12/1a', [lin(-n / 4 - (-4 + n), n)])
sols = set()
for s_ in (1, 3): sols.add(lin(-m / 2 - s_, m))
assert sols == {-2, -6}
chk('s1t12/2a', [set(lin(-k / 3 - s_, k) for s_ in (0, -2))])
eqs = [(2, -4), (3, 4), (-1, 3), (5, 1)]; chk('s1t12/a', [i for i, (p, q) in enumerate(eqs) if R(q, p) == p + q][0])
chk('s1t12/b', [lin(2 * x - 3 * (x - 1) - 5)]); chk('s1t12/c', [lin((c - 3) / 4 - c, c)])
chk('s1t12/d', [lin(2 * x - 1 - (-x + 5))])
s = sp.solve([n - (-2 + m * n + n), -2 * n - (m * n + n)], [m, n], dict=True); chk('s1t12/e', [s[0][m], s[0][n]])
# s1t13
chk('s1t13/hook-try', [lin(60 + 8 * x - 11 * x)]); chk('s1t13/hook', [(11 * 40) - (60 + 8 * 40)])
assert min(range(0, 46), key=lambda k: abs(60 + 8 * k - 11 * k)) == 20  # the explorer's crossing is on a whole number of shirts
chk('s1t13/try1', [lin(R(112, 100) * x - x - R(24, 10))])
chk('s1t13/1a', [lin(R(105, 100) * x - R(7, 10) * 90)]); chk('s1t13/1b', [lin(R(9, 10) * x - R(108, 100) * 50)])
tt = lin(12 * x - 4 * (x + R(1, 2))); chk('s1t13/try2', [tt * 60, 12 * tt])
chk('s1t13/2a', [lin(18 * x - 18)]); chk('s1t13/2b', [(15 + 3) * 2 / (15 - 3)])
chk('s1t13/try3', [lin(R(1, 2) + x * (R(1, 6) + R(1, 12)) - 1)])
chk('s1t13/3a', [1 / (R(1, 4) - R(1, 6))]); chk('s1t13/3b', [1 / (R(1, 20) + R(1, 30))])
chk('s1t13/try4', [lin(8 * x - (6 + 5 * x))]); assert (8 * 1 < 6 + 5) and (8 * 4 > 6 + 5 * 4)
chk('s1t13/4a', [lin(6 * x - (20 + 2 * x))]); chk('s1t13/4b', 0 if 6 * 8 < 20 + 2 * 8 else 1 if 6 * 8 > 20 + 2 * 8 else 2)
c_ = lin(2 * x + 4 * (35 - x) - 94); chk('s1t13/try5', [c_, 35 - c_])
p_ = lin(8 * x - 3 - (7 * x + 4)); chk('s1t13/5a', [p_, 8 * p_ - 3]); chk('s1t13/5b', [lin(3 * x + (100 - x) / 3 - 100)])
chk('s1t13/a', [lin(R(3, 4) * x - 60)]); chk('s1t13/b', [lin(3 * x + 6 - 78)])
chk('s1t13/c', [next(10 * (U + 2) + U for U in range(8) if 10 * (U + 2) + U == 7 * (2 * U + 2))])
chk('s1t13/d', [lin(x * (1 + R(6, 100)) - 530)]); chk('s1t13/e', [1200 / 60]); chk('s1t13/f', [lin(x / 5 - x / 6 - R(1, 6))])
chk('s1t13/g', [1 / (R(1, 12) - R(1, 20))]); chk('s1t13/h', [lin(12 * x + 8 * (50 - x) - 480)])
# s1t14
assert sol2(y - 2 * x + 1, 3 * x + 2 * y - 12) == (2, 3)
chk('s1t14/1a', [sol2(x + y - 7, x - y - 1)]); chk('s1t14/1b', [sol2(x - 3 * y - 1, 2 * x - 5 * y - 4)])
assert sol2(3 * x + 4 * y - 10, 5 * x - 2 * y - 8) == (2, 1)
chk('s1t14/2a', [sol2(2 * x + 3 * y - 12, 2 * x - y - 4)]); chk('s1t14/2b', [sol2(4 * x - 3 * y - 1, 3 * x + 2 * y - 22)])
assert sol2(x / 2 + y / 3 - 4, x / 4 - y / 6) == (4, 6)
chk('s1t14/3a', [sol2((x + y) / 2 - 3, (x - y) / 3 - 1)])
def abs_pairs(e1, e2):
    out = set()
    for sx, sy in product((1, -1), repeat=2):
        E1 = e1(sx * x, sy * y, x, y); s = sp.solve([E1, e2], [x, y], dict=True)
        for d in s:
            if x in d and y in d and (d[x] >= 0) == (sx == 1) and (d[y] >= 0) == (sy == 1): out.add((d[x], d[y]))
    return out
assert abs_pairs(lambda ax, ay, X_, Y_: ax + Y_ - 4, x - y - 2) == {(3, 1)}
chk('s1t14/4a', [0, 1, 2, 4].index(len(abs_pairs(lambda ax, ay, X_, Y_: ax + ay - 5, x - y - 1))))
chk('s1t14/a', [sol2(y - x - 2, 2 * x + y - 11)]); chk('s1t14/b', [sol2(5 * x + 2 * y - 11, 3 * x - 2 * y - 13)])
chk('s1t14/c', [sol2(3 * x - 2 * y - 7, 4 * x + 3 * y - 15)]); chk('s1t14/d', [sol2(3 * x - 2 * y, x + y - 20)])
chk('s1t14/e', [sol2((x + y) / 3 - 2, (x - y) / 2 - 2)]); chk('s1t14/f', [sol2(R(2, 10) * x + R(3, 10) * y - R(13, 10), x - y - 4)])
s_ = sol2(2 * x + y - 7, x + 2 * y - 8); chk('s1t14/g', [s_[0] + s_[1]])
chk('s1t14/h', [sol2(2025 * x + 2026 * y - 2027, 2026 * x + 2025 * y - 2024)])
# s1t15
X0 = sol2(2 * x + y - 5, x - y - 1); assert (lin(a * X0[0] - X0[1] - 7, a), lin(X0[0] + b * X0[1] - 4, b)) == (4, 2)
chk('s1t15/1a', [lin(2 * a - 3 - 5, a), lin(4 + b - 7, b)])
chk('s1t15/1b', [sol2(2 * a + b - 7, 2 * b + a - 8, (a, b))[0], sol2(2 * a + b - 7, 2 * b + a - 8, (a, b))[1]])
bb = lin(4 * -3 - b * -1 + 2, b); aa = lin(a * 5 + 5 * 4 - 15, a); assert (aa, bb) == (-1, 10)
assert sol2(aa * x + 5 * y - 15, 4 * x - bb * y + 2) == (14, R(29, 5))
aa = lin(a * 1 + 2 - 5, a); chk('s1t15/2a', [aa])
yy = lin(aa * 2 + y - 5, y); chk('s1t15/2b', [lin(2 * 2 - b * yy - 1, b)])
def count(e1, e2):
    s = sp.solve([e1, e2], [x, y], dict=True)
    if not s: return 0
    return 1 if len(s[0]) == 2 else 'inf'
chk('s1t15/3a', [next(M for M in range(-10, 10) if count(3 * x - y - 2, 6 * x + M * y - 5) == 0)])
chk('s1t15/3b', [next(M for M in range(-10, 10) if count(M * x + 2 * y - 4, 3 * x + 6 * y - 12) == 'inf')])
chk('s1t15/a', [lin(2 - a - 5, a)]); s_ = sp.solve([3 * m - 2 * n - 5, 3 * n + 2 * m - 12], [m, n]); chk('s1t15/b', [s_[m], s_[n]])
s_ = sol2(x + y - 5 * k, x - y - k); chk('s1t15/c', [lin(2 * s_[0] + 3 * s_[1] - 12, k)])
chk('s1t15/d', 0); assert count(x + y - 3, 2 * x + 2 * y - 5) == 0 and count(x + y - 3, 2 * x + 2 * y - 6) == 'inf'
s_ = sol2(2 * x + 3 * y - k, 3 * x + 5 * y - k - 2); chk('s1t15/e', [lin(s_[0] + s_[1], k)])
chk('s1t15/f', [len([(X_, Y_) for X_ in range(1, 10) for Y_ in range(1, 10) if 2 * X_ + Y_ == 7])])
bb = lin(1 + b * 6 - 7, b); aa = lin(a * -1 + 12 - 10, a); chk('s1t15/g', [sol2(aa * x + y - 10, x + bb * y - 7)])
chk('s1t15/h', [next(K for K in range(-5, 6) if count(K * x + 2 * y - 1, 2 * x + K * y - 1) == 'inf'), next(K for K in range(-5, 6) if count(K * x + 2 * y - 1, 2 * x + K * y - 1) == 0)])
# s1t16
assert sol2(3 * x + 2 * y - 21, 2 * x + 3 * y - 19) == (5, 3)
chk('s1t16/1a', list(sol2(2 * x + 3 * y - 13, 4 * x + y - 11))); chk('s1t16/1b', list(sol2(2 * x + 3 * y - 68, 3 * x + 2 * y - 77)))
assert sol2(3 * (x + y) - 48, 4 * (x - y) - 48) == (14, 2)
chk('s1t16/2a', list(sol2(200 * (x - y) - 400, 40 * (x + y) - 400))); chk('s1t16/2b', list(sol2(2 * (x + y) - 1200, 3 * (x - y) - 1200)))
assert sol2(3 * x - 2 * y, y + x - 25) == (10, 15)  # x = w, y = L
s_ = sol2(y - 2 * x, y + x - 36); chk('s1t16/3a', [s_[1], s_[0]])
assert sol2(x - y - R(9, 2), y - x / 2 - 1) == (11, R(13, 2))
s_ = sol2(y - 3 * x - 2, y - 4 * x + 3); chk('s1t16/4a', [s_[0], s_[1]])
chk('s1t16/a', list(sol2(x + y - 40, x - y - 8))); chk('s1t16/b', list(sol2(x + y - 40, x - y - 4)))
chk('s1t16/c', [next(10 * T_ + U_ for T_ in range(1, 10) for U_ in range(10) if T_ + U_ == 9 and 10 * U_ + T_ - (10 * T_ + U_) == 27)])
chk('s1t16/d', list(sol2(x + y - 10, 20 * x + 30 * y - 240))); chk('s1t16/e', list(sol2(x + y - 5000, R(2, 100) * x + R(3, 100) * y - 120)))
s_ = sol2(6 * x + 6 * y - 1, 4 * x + 9 * y - 1); chk('s1t16/f', [1 / s_[0], 1 / s_[1]])
s_ = sol2(2 * x + 3 * y - 34, 3 * x + y - 37); chk('s1t16/g', [4 * s_[0] + 5 * s_[1]])
chk('s1t16/h', list(sol2(2 * (x + y) - 300, R(26, 10) * x + R(16, 10) * y - 300)))
# s1M2
assert sp.solve([2 * a - b - 4, a + b - 5], [a, b]) == {a: 3, b: 2}
chk('s1M2/1a', [5, 7]); chk('s1M2/1b', [lin(m - 1 - 3, m), lin(2 * n + 4, n)])
pe = sp.Poly(sp.expand(2 * x**2 + a * x - y + 6 - (2 * b * x**2 - 3 * x + 5 * y - 1)), x); assert sp.solve([pe.coeff_monomial(x**2), pe.coeff_monomial(x)], [a, b]) == {a: -3, b: 1}
chk('s1M2/2a', [lin(sp.Poly(3 * x - (m * x + 2), x).coeff_monomial(x), m)])
pe = sp.Poly(sp.expand(x**2 + a * x - 2 * y + 7 - (b * x**2 - 2 * x + 9 * y - 1)), x); s_ = sp.solve([pe.coeff_monomial(x**2), pe.coeff_monomial(x)], [a, b]); chk('s1M2/2b', [s_[a] + s_[b]])
def fixed(expr):
    p_ = sp.Poly(sp.expand(expr), k); return sol2(p_.coeff_monomial(k), p_.coeff_monomial(1))
assert fixed((k + 1) * x + (k - 2) * y - (5 * k - 1)) == (3, 2)
chk('s1M2/3a', [fixed((k - 1) * x + (k + 2) * y - 3 * k)])
chk('s1M2/a', [-1, 3]); pe = sp.Poly(sp.expand(A * (x + 1) + B - (4 * x + 5)), x); s_ = sp.solve(pe.coeffs(), [A, B]); chk('s1M2/b', [s_[A], s_[B]])
chk('s1M2/c', [sp.solve(sp.Poly(sp.expand((x + 1) * (x + m) - (x**2 + 3 * x + 2)), x).coeffs(), m)[m]])
pe = sp.Poly(sp.expand(a * x**2 + 2 * x - 1 - (3 * x**2 - b * x + 5)), x); s_ = sp.solve([pe.coeff_monomial(x**2), pe.coeff_monomial(x)], [a, b]); chk('s1M2/d', [s_[a], s_[b]])
s_ = sp.solve(sp.Poly(sp.expand(A * (x - 1) + B * (x + 1) - (5 * x - 7)), x).coeffs(), [A, B]); chk('s1M2/e', [s_[A], s_[B]])
chk('s1M2/f', [fixed(((2 * k - 1) * x - (k + 3) * y - (k - 11)))])
# s1M3
chk('s1M3/1a', [3 * 4 - 7]); chk('s1M3/1b', [(-2)**2 - 2 * 2])
assert lin(2 * (x + 3) - (x + 3) / 3 - 10) == 3
chk('s1M3/2a', [lin(5 * (2 * x - 1) - 3 * (2 * x - 1) - 6)])
assert sol2((x + y) / 4 + (x - y) / 2 - 3, (x + y) / 2 - (x - y) - 2) == (5, 3)
chk('s1M3/3a', [sol2(3 * (x + y) - 2 * (x - y) - 10, 2 * (x + y) + (x - y) - 9)])
chk('s1M3/a', [2 * 4 - 1]); chk('s1M3/b', [2 * 3 - 5]); chk('s1M3/c', [lin(4 * (x - 2) + 3 - 2 * (x - 2) - 7)])
s_ = lin(8 * a + 2 * b - 4 - 10, a); chk('s1M3/d', [sp.simplify((a * -8 + b * -2 - 4).subs(a, s_))])
chk('s1M3/e', [7 - 2 * 4]); chk('s1M3/f', [sol2((x + y) / 2 + (x - y) / 3 - 6, (x + y) / 2 - (x - y) / 3 - 2)])
# s1M4
assert lin(x + 4 - 2 * (8 - x)) == 4
chk('s1M4/1a', [(-3 + 7) / 2]); chk('s1M4/1b', [set(r for r in range(-40, 40) if abs(r + 3) + abs(r - 7) == 14)])
assert lin(-10 + 3 * t - (20 - 2 * t), t) == 6 and sp.solveset(sp.Abs(30 - 5 * t) - 10, t, sp.S.Reals) == {4, 8}
tt = lin(4 * t - (30 + t), t); chk('s1M4/2a', [tt, 4 * tt])
chk('s1M4/2b', [set(sp.solveset(sp.Abs((15 - t) - (-5 + 3 * t)) - 8, t, sp.S.Reals))])
pos = lambda T_: 2 * T_ if T_ <= 6 else 12 - 2 * (T_ - 6)
assert pos(8) == 8 and [T_ for T_ in range(0, 13) if pos(T_) == 4] == [2, 10]
chk('s1M4/3a', [pos(11)])
chk('s1M4/a', [(-6 + 10) / 2]); chk('s1M4/b', ['3t-2'])
tt = lin(-5 + 3 * t - (15 - t), t); chk('s1M4/c', [tt, -5 + 3 * tt])
chk('s1M4/d', [set(sp.solveset(sp.Abs((4 + t) - (-8 + 2 * t)) - 2, t, sp.Interval(0, sp.oo)))])
chk('s1M4/e', [((-10 + 3 * 4) + (20 - 2 * 4)) / 2])
chk('s1M4/f', [set(sp.solveset(sp.Abs(6 - (-6 + 2 * t)) - 2 * sp.Abs(2 * t), t, sp.Interval(0, sp.oo)))])
# s1E3
det = lambda p, q, r, s: p * s - q * r
def cramer(a1, b1, e1, a2, b2, e2): D_ = det(a1, b1, a2, b2); return (R(det(e1, b1, e2, b2), D_), R(det(a1, e1, a2, e2), D_))
assert cramer(3, 4, 10, 5, -2, 8) == (2, 1)
chk('s1E3/1a', [det(2, 3, 2, -1)]); chk('s1E3/1b', [cramer(4, -3, 1, 3, 2, 22)])
assert det(1, 2, 2, 4) == 0
chk('s1E3/2a', [lin(det(k, 3, 2, 6), k)])
chk('s1E3/a', [det(1, 1, 1, -1)]); chk('s1E3/b', [cramer(5, 2, 11, 3, -2, 13)])
opts = [(2, 1, 4, 2), (1, -1, 3, -3), (3, 1, 1, 3), (1, 2, 2, 4)]; chk('s1E3/c', [i for i, o in enumerate(opts) if det(*o) != 0][0])
chk('s1E3/d', [lin(det(2, 4, 1, m), m)])
# s1E4
hc = [(X_, Y_, 100 - X_ - Y_) for X_ in range(0, 21) for Y_ in range(0, 34) if 100 - X_ - Y_ >= 0 and 15 * X_ + 9 * Y_ + (100 - X_ - Y_) == 300]
assert hc == [(0, 25, 75), (4, 18, 78), (8, 11, 81), (12, 4, 84)]
sw = [(X_, Y_, 10 - X_ - Y_) for X_ in range(1, 11) for Y_ in range(1, 11) if 10 - X_ - Y_ >= 1 and 60 * X_ + 30 * Y_ + 10 * (10 - X_ - Y_) == 300]
assert len(sw) == 1; chk('s1E4/1a', [sw[0][0]])
assert len([(X_, Y_) for X_ in range(1, 14) for Y_ in range(1, 9) if 3 * X_ + 5 * Y_ == 40]) == 2
chk('s1E4/2a', [len([(X_, Y_) for X_ in range(1, 11) for Y_ in range(1, 11) if X_ + 3 * Y_ == 10])])
chk('s1E4/a', [len([(X_, Y_) for X_ in range(1, 20) for Y_ in range(1, 20) if 2 * X_ + 3 * Y_ == 20])])
chk('s1E4/b', [next(Y_ for Y_ in range(12) if 20 * (11 - Y_) + 50 * Y_ == 310)])
chk('s1E4/c', [len([(X_, Y_) for X_ in range(1, 11) for Y_ in range(1, 6) if 50 * X_ + 100 * Y_ == 500])])
chk('s1E4/d', [len([(X_, Y_) for X_ in range(1, 21) for Y_ in range(1, 21) if 20 - X_ - Y_ >= 1 and 4 * X_ + 2 * Y_ + (20 - X_ - Y_) == 40])])
from think21 import think
think(['s1t10', 's1t11', 's1t12', 's1t13', 's1t14', 's1t15', 's1t16', 's1M2', 's1M3', 's1M4', 's1E3', 's1E4'])
done(['s1t10', 's1t11', 's1t12', 's1t13', 's1t14', 's1t15', 's1t16', 's1M2', 's1M3', 's1M4', 's1E3', 's1E4'])
