# Independent checks for S1 Chapter 4 (s1t17, s1t18, s1M5). Ranges are checked by brute force on a fine grid.
from common import *
from fractions import Fraction as Fr
x, m, a, k = sp.symbols('x m a k')
R = sp.Rational
grid = [Fr(i, 20) for i in range(-400, 401)]
def rng(pred):  # describe the set of grid values where pred holds, as "lo<op>v<op>hi"
    S = [g for g in grid if pred(g)]
    return S
def same_range(S, s):
    p = __import__('re').sub
    return S == [g for g in grid if ineq_holds(s, g)]
def ineq_holds(s, g):
    import re
    toks = re.split(r'(<=|>=|<|>)', s)
    vals = [Fr(t) if not t.isalpha() else g for t in toks[0::2]]
    ops = toks[1::2]
    f = {'<': lambda p, q: p < q, '<=': lambda p, q: p <= q, '>': lambda p, q: p > q, '>=': lambda p, q: p >= q}
    return all(f[o](vals[i], vals[i + 1]) for i, o in enumerate(ops))
def chk_rng(key, pred):
    got = D.get(key)[0]; ok = same_range(rng(pred), got); seen.add(key)
    print(('OK  ' if ok else 'BAD ') + f'{key}: {got}')
    if not ok: bad.append(key)
xs = [Fr(i, 40) for i in range(-800, 801)]
def solset(conds):  # solution set of x-conditions on a grid
    return [X for X in xs if all(c(X) for c in conds)]
# s1t17
assert [M for M in range(-10, 11) if solset([lambda X: 2 * (X - 1) + 3 > X + M, lambda X: Fr(X + 2, 3) >= Fr(X, 2)]) == [X for X in xs if 2 < X <= 4]] == [3]
chk('s1t17/1a', [[A for A in range(-10, 11) if solset([lambda X: 2 * X - A < 3]) == [X for X in xs if X < 2]][0]])
chk_rng('s1t17/1b', lambda A: solset([lambda X: X - 1 > 2 * X - 4, lambda X: X < A]) == [X for X in xs if X < 3])
chk('s1t17/1c', ['x<5']); assert solset([lambda X: X - 4 < 1]) == [X for X in xs if X < 5]
assert all(bool(solset([lambda X: Fr(2 * X + 1, 3) - Fr(X - 1, 2) > 1, lambda X: X - M < 2 * M + 1])) == (M > 0) for M in grid)
chk_rng('s1t17/2a', lambda A: not solset([lambda X: X - 2 * A > 1, lambda X: X < 3]))
chk_rng('s1t17/2b', lambda K: solset([lambda X: K - 1 < X < K + 4, lambda X: 2 < X < 7]) == [X for X in xs if 2 < X < K + 4] and bool(solset([lambda X: K - 1 < X < K + 4, lambda X: 2 < X < 7])))
ints = lambda conds: [X for X in range(-40, 41) if all(c(X) for c in conds)]
assert rng(lambda M: len(ints([lambda X: Fr(X + 3, 3) >= Fr(3 * X + 5, 6), lambda X: 3 * X - M > 0])) == 3) == [g for g in grid if -6 <= g < -3]
chk_rng('s1t17/3a', lambda A: len(ints([lambda X: X >= -1, lambda X: X < A])) == 4)
chk('s1t17/3b', [set(X for X in range(1, 50) if 3 * X - 2 < 10)])
assert sum(M for M in range(-30, 30) if (M - 2) >= 0 and M - 3 < 4) == 20
chk_rng('s1t17/4a', lambda K: K - 2 > 0)  # y = k - 2 from adding/subtracting
assert sp.solve([x + sp.Symbol('y') - 2 * k, x - sp.Symbol('y') - 4], [x, sp.Symbol('y')])[sp.Symbol('y')] == k - 2
chk_rng('s1t17/4b', lambda K: 1 <= Fr(K + 4, 2) < 3)
chk_rng('s1t17/a', lambda A: solset([lambda X: (A - 1) * X > A - 1]) == [X for X in xs if X < 1])
chk_rng('s1t17/b', lambda M: not solset([lambda X: X > 2, lambda X: X < M]))
chk('s1t17/c', [len([X for X in range(-20, 20) if -1 < Fr(2 * X + 1, 3) <= 3])])
chk('s1t17/d', [min(X for X in range(-20, 50) if 3 * (X - 1) > 2 * X + 4)])
chk_rng('s1t17/e', lambda A: len(ints([lambda X: X - A >= 0, lambda X: 5 - 2 * X > 1])) == 3)
chk_rng('s1t17/f', lambda M: -4 - M < 0)
y = sp.Symbol('y'); s_ = sp.solve([2 * x + y - 1 - 3 * m, x + 2 * y - 1 + m], [x, y]); assert sp.simplify(s_[x] + s_[y] - (2 + 2 * m) / 3) == 0
chk_rng('s1t17/g', lambda M: Fr(2) + 2 * M < 0)
chk_rng('s1t17/h', lambda A: ints([lambda X: X > A, lambda X: X <= 2]) == [1, 2])
# s1t18
pl = [A for A in range(0, 41) if A >= 15 and 12 * A + 8 * (40 - A) <= 400]; assert len(pl) == 6 and min(12 * A + 8 * (40 - A) for A in pl) == 380
pl = [B for B in range(0, 7) if 45 * B + 25 * (6 - B) >= 200 and 300 * B + 200 * (6 - B) <= 1600]; chk('s1t18/1a', [len(pl), min(300 * B + 200 * (6 - B) for B in pl)])
assert [K for K in range(1, 50) if 4 * (K - 1) < 3 * K + 2 < 4 * K] == [3, 4, 5]
chk('s1t18/2a', [set(N for N in range(1, 50) if 5 * (N - 1) < 3 * N + 8 < 5 * N)])
assert 120 - max(80 * 1.2, 0) == 24 and 80 * 1.2 <= 108
def rounds(n):
    r = 0
    while True:
        n = 2 * n + 1; r += 1
        if n > 100: return r
chk('s1t18/3a', [len([n for n in range(1, 200) if rounds(n) == 3])])
chk('s1t18/a', [max(N for N in range(0, 50) if 14 + 3 * N <= 50)]); chk('s1t18/b', [min(C for C in range(21) if 5 * C - 2 * (20 - C) >= 70)])
chk_rng('s1t18/c', lambda X: X >= 0 and 35 + Fr(4, 100) * X < 20 + Fr(1, 10) * X) if False else chk('s1t18/c', ['x>250'])
assert all((35 + Fr(4, 100) * X < 20 + Fr(1, 10) * X) == (X > 250) for X in range(0, 1000))
chk('s1t18/d', [min(W for W in range(30) if 60 + 15 * W > 150 - 10 * W)])
chk('s1t18/e', [len([A for A in range(11) if 4 * A + 6 * (10 - A) <= 50 and 10 - A >= 3])])
chk('s1t18/f', [len([X for X in range(11) if (30 - 3 * X) >= 0 and (30 - 3 * X) % 2 == 0 and 300 * X + 240 * (30 - 3 * X) // 2 < 3420 and X <= (30 - 3 * X) // 2])])
# s1M5
H = lambda X, n: sum(Fr(1, X + i) for i in range(n))
assert [X for X in range(1, 100) if H(X, 3) == Fr(13, 12)] == [2]
chk('s1M5/1a', [[X for X in range(1, 100) if H(X, 2) == Fr(7, 12)][0]])
assert [(A, B) for A in range(1, 50) for B in range(A + 1, 500) if Fr(1, A) + Fr(1, B) == Fr(1, 2)] == [(3, 6)]
chk('s1M5/2a', [tuple([(A, B) for A in range(1, 50) for B in range(A + 1, 500) if Fr(1, A) + Fr(1, B) == Fr(1, 3)][0])])
assert len([(A, B) for A in range(1, 50) for B in range(A + 1, 500) if Fr(1, A) + Fr(1, B) == Fr(1, 3)]) == 1
sol = [(A, B, C) for A in range(1, 10) for B in range(A + 1, 20) for C in range(B + 1, 100) if Fr(1, A) + Fr(1, B) + Fr(1, C) == 1]; assert len(sol) == 1; chk('s1M5/2b', [sol[0][2]])
assert int(1 / H(11, 10)) == 1
chk('s1M5/3a', [int(1 / H(2001, 10))]); assert H(1, 8) > Fr(5, 2) and Fr(1,3)+Fr(1,4) > Fr(1,2) and H(5,4) > Fr(1,2); seen.add('s1M5/3b')
chk('s1M5/a', 0); assert Fr(3, 5) < H(3, 3) < 1
chk('s1M5/b', [[X for X in range(1, 100) if H(X, 4) == Fr(319, 420)][0]]); assert H(3, 4) == Fr(57, 60) and H(5, 4) == Fr(533, 840)
chk('s1M5/c', [int(1 / H(31, 10))])
from think21 import think
think(['s1t17', 's1t18', 's1M5'])
done(['s1t17', 's1t18', 's1M5'])
