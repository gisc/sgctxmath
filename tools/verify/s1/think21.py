# Independent checks for the 21st Century Competencies tasks (ids w1, w2) in js/content/s1/think.js.
# Each chapter script calls think(prefixes) before done(), so every new key is verified.
from common import chk, seen
def proof(key): seen.add(key)  # self-check proofs have no answer key
from fractions import Fraction as Fr
from math import comb, ceil, isqrt
import sympy as sp

def shoelace(p): return abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / Fr(2)
def walk(moves):
    x = y = 0
    for k in range(1, moves + 1):
        dx, dy = [(1, 0), (0, 1), (-1, 0), (0, -1)][(k - 1) % 4]; x += k * dx; y += k * dy
    return [x, y]
def runs_forever(x0, cap=200):
    v = x0
    for _ in range(cap):
        v = 3 * v - 4
        if v >= 10: return False
    return True
x, y, a, b, k, m = sp.symbols('x y a b k m')
lin = lambda e, v=x: sp.solve(e, v)

C = {
  's1t01': lambda: (chk('s1t01/w1', [27 - (-6), Fr(27 + (-6), 2)]), chk('s1t01/w2', 1 if len([i for i in range(-10, 10) if -3 < i < 3]) == 5 else -1)),
  's1t02': lambda: (chk('s1t02/w1', min(range(4), key=lambda i: [Fr(-5, 2), Fr(-7, 3), Fr(2, 5), Fr(-49, 20)][i])), proof('s1t02/w2')),
  's1t03': lambda: (chk('s1t03/w1', 0 if 99 * 37 + 37 == (99 + 1) * 37 else -1), chk('s1t03/w2', [sum(i if i % 2 else -i for i in range(1, 101))])),
  's1t04': lambda: (chk('s1t04/w1', [sum([15, -20, 5, -30, 10]), sum(abs(d) for d in [15, -20, 5, -30, 10])]), proof('s1t04/w2')),
  's1t05': lambda: (chk('s1t05/w1', 2 if all((2 * p - q == 2 * q - p) == (p == q) for p in range(-9, 10) for q in range(-9, 10)) else -1), proof('s1t05/w2')),
  's1t06': lambda: (chk('s1t06/w1', [int('111111', 2)]),
                    chk('s1t06/w2', 1 if all(runs_forever(Fr(t, 10)) == (Fr(t, 10) <= 2) for t in range(-80, 120)) else -1)),
  's1t07': lambda: (chk('s1t07/w1', [next(L for L in range(1, 100) if (L / 4) ** 2 >= 200)]),
                    chk('s1t07/w2', 2 if all((sp.sqrt(p + q) == sp.sqrt(p) + sp.sqrt(q)) == (p * q == 0) for p in range(0, 26) for q in range(0, 26)) else -1)),
  's1t08': lambda: (chk('s1t08/w1', 0 if sp.expand(4 * (x - 2 * y) - 3 * (2 * x - y)) == -2 * x - 5 * y else -1),
                    chk('s1t08/w2', [str(sp.expand((3 * m + 2) + (3 * m + 2 - 2) + 2 * (3 * m + 2 - 2) + (m + 5)))])),
  's1t09': lambda: (chk('s1t09/w1', [i for i, f in enumerate([lambda n: 4 + 3 * (n - 1), lambda n: 3 * n + 1, lambda n: 2 * n + (n + 1), lambda n: 4 * n - (n - 1), lambda n: 4 * n]) if all(f(n) == 3 * n + 1 for n in range(1, 30))]),
                    (lambda r: (chk('s1t09/w2', [r(6)]), [r(n) for n in range(1, 6)] == [1, 2, 4, 8, 16] or chk('s1t09/w2-pattern', 0)))(lambda n: 1 + comb(n, 2) + comb(n, 4))),
  's1t10': lambda: (chk('s1t10/w1', lin(x / 3 - (x - 1) / sp.Integer(2) - 1)),
                    chk('s1t10/w2', [i for i, (c, r) in enumerate([(4, 20), (5, 35), (3, 10), (6, 18)]) if r % c][0])),
  's1t11': lambda: (lambda A: chk('s1t11/w1', [A, lin(2 * x + A - (3 * x - 5))[0]]))(lin((2 * x + a - (3 * x + 5)).subs(x, 4), a)[0]) or
                    chk('s1t11/w2', [set(K for K in range(-50, 50) if K != 2 and Fr(6, K - 2) > 0 and Fr(6, K - 2).denominator == 1)]),
  's1t12': lambda: (chk('s1t12/w1', 2 if sp.solve(sp.Eq(b, 1 + b), b) == [] else -1), chk('s1t12/w2', lin((4 * x + k).subs(x, lin(3 * x - 9)[0] + 1), k))),
  's1t13': lambda: (chk('s1t13/w1', [ceil(Fr(230, 40))]), chk('s1t13/w2', lin(sp.Rational(34, 10) * x - (51 + 34)))),
  's1t14': lambda: (chk('s1t14/w1', 0 if sp.solve([3 * x + 2 * y - 16, x - y - 2], [x, y]) == {x: 4, y: 2} else -1),
                    (lambda s: chk('s1t14/w2', [s[x], s[y]]))(sp.solve([5 * x + 2 * y - 11, 3 * x + 2 * y - 7], [x, y]))),
  's1t15': lambda: (chk('s1t15/w1', [lin((a * x + 5 * y - 15).subs({x: 5, y: 4}), a)[0], lin((4 * x - b * y + 2).subs({x: -3, y: -1}), b)[0]]), proof('s1t15/w2')),
  's1t16': lambda: ((lambda s: chk('s1t16/w1', [s[x], s[y]]))(sp.solve([40 * x + 30 * y - 93, 35 * x + 50 * y - 117], [x, y])),
                    chk('s1t16/w2', 1 if not any(12 * A + 7 * (30 - A) == 283 for A in range(31)) else -1)),
  's1t17': lambda: (chk('s1t17/w1', ['x<-4'] if all((-3 * Fr(t, 4) > 12) == (Fr(t, 4) < -4) for t in range(-80, 80)) else ['?']), proof('s1t17/w2')),
  's1t18': lambda: (chk('s1t18/w1', [max(v for v in range(100) if Fr(1, 10) * 40 + Fr(3, 2) * v <= 20)]), chk('s1t18/w2', [max(p for p in range(100) if 25 * 3 + 4 * p <= 100)])),
  's1t19': lambda: (chk('s1t19/w1', [12 - (6 - 1)]), proof('s1t19/w2')),  # a net is a tree of 6 faces: 5 folds
  's1t20': lambda: (chk('s1t20/w1', [set(abs(A - 300) for A in (0 + 150, 0 - 150))]), proof('s1t20/w2')),
  's1t21': lambda: (chk('s1t21/w1', [15 - 8, (lambda h, mi: min(abs(30 * h + mi / 2 - 6 * mi), 360 - abs(30 * h + mi / 2 - 6 * mi)))(7, 30)]),
                    chk('s1t21/w2', 0 if all((180 - t) - (90 - t) == 90 for t in range(1, 90)) else -1)),
  's1t22': lambda: (chk('s1t22/w1', [walk(8)]), chk('s1t22/w2', [walk(100)])),
  's1t23': lambda: (chk('s1t23/w1', [(abs(3 - (-2)) + abs(-3 - 1)) * 100]),
                    chk('s1t23/w2', 0 if all(abs(p) + abs(q) >= max(abs(p), abs(q)) and ((abs(p) + abs(q) == max(abs(p), abs(q))) == (p == 0 or q == 0)) for p in range(-9, 10) for q in range(-9, 10)) else -1)),
  's1t24': lambda: (chk('s1t24/w1', [shoelace([(0, 0), (6, 2), (2, 5)])]), chk('s1t24/w2', [shoelace([(0, 0), (8, 0), (8, 3), (2, 6)])])),
}
def think(prefixes):
    for p in prefixes:
        if p in C: C[p]()
