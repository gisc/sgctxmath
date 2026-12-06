# Independent checks for S1 Chapter 2 (s1t08, s1t09).
from common import *
from fractions import Fraction as Fr
a, b, x, y, m, n, k = sp.symbols('a b x y m n k')
E_ = lambda s: P(s)
# s1t08
expr = 4 * (a - b) - 3 * a * b - (2 * a * b - (a - b))
sol = sp.solve([a - b - 3, a * b + 2], [a, b], dict=True)
assert all(sp.simplify(expr.subs(s) - 25) == 0 for s in sol)
sol = sp.solve(x**2 + 3 * x - 2, x); chk('s1t08/1a', [sp.simplify((3 * x**2 + 9 * x - 4).subs(x, sol[0]))])
sol = sp.solve([a + b + 2, a * b - 3], [a, b], dict=True); chk('s1t08/1b', [sp.simplify(((3 * a - 2 * b) - (a - 4 * b) - a * b).subs(sol[0]))])
sol = {b: 2 * a - 5}; chk('s1t08/1c', [sp.simplify(((b - 2 * a)**2 - 4 * a + 2 * b + 1).subs(sol))])
pm = sp.Poly(sp.expand(3 * x**2 - m * x + 2 - (n * x**2 + 4 * x - 1)), x); s = sp.solve([pm.coeff_monomial(x**2), pm.coeff_monomial(x)], [m, n]); chk('s1t08/2a', [s[m], s[n]])
B = x**2 + x - 1; A = 3 * x**2 - 2 * x + 5 - B; chk('s1t08/2b', [str(sp.expand(A - B))])
sol = sp.solve(8 * a + 2 * b + 1 - 6, a)[0]; chk('s1t08/2c', [sp.simplify((a * (-8) + b * (-2) + 1).subs(a, sol))])
chk('s1t08/a', 0); chk('s1t08/b', [str(sp.expand(3 * (2 * a - b) - 2 * (a - 3 * b)))])
chk('s1t08/c', [sp.expand(((a + b)**2 - 2 * a - 2 * b + 1).subs(b, 4 - a))])
chk('s1t08/d', [2, 3 - 1]); pk = sp.expand(x**2 + k * x * y - 3 * y**2 - (2 * x * y - y**2)); chk('s1t08/e', [sp.solve(sp.Poly(pk, x, y).coeff_monomial(x * y), k)[0]])
A = 2 * x**2 - 3 * x * y + y**2; B = x**2 - x * y; chk('s1t08/f', [str(sp.expand(2 * A - 3 * B))])
chk('s1t08/g', [str(sp.expand(2 * ((2 * a + b) + (a - b))))])
r = sp.solve(x**2 - 2 * x - 3, x); chk('s1t08/h', [sp.simplify((2026 - 2 * x**2 + 4 * x).subs(x, r[0]))])
# s1t09
pr = Fr(1)
for N in range(1, 10): pr *= 1 + Fr(1, N * (N + 2))
assert pr == Fr(20, 11)
chk('s1t09/1a', [str((-1)**(10 + 1) * (2 * 10 - 1) * x**10)])
chk('s1t09/1b', [sum(range(101, 200, 2))]); chk('s1t09/1c', [20**2 + 1])
assert [3 * N + 1 for N in (1, 2, 3)] == [4, 7, 10] and (2026 - 1) / 3 == 675
chk('s1t09/2a', [2 * 15 + 2]); chk('s1t09/2b', [next(N for N in range(1, 100) if N * (N + 1) // 2 == 210)])
chk('s1t09/2c', [3 * 10 + 2 * 11])
chk('s1t09/a', ['3n+1']); chk('s1t09/b', [pow(3, 2026, 10)])
v = 10 * 11 * 12 * 13 + 1; r = int(v ** 0.5); chk('s1t09/c', [r if r * r == v else -1])
chk('s1t09/d', [['ABCD'[2026 % 4]]]); chk('s1t09/e', [sum((K if K % 2 else -K) for K in range(1, 102))])
N = sp.Symbol('n'); chk('s1t09/f', [str(sp.expand((2 * N - 1)**2 - (2 * N - 3)**2))])
chk('s1t09/g', [str(sp.expand(20 + 2 * (N - 1))), 20 + 2 * 14]); chk('s1t09/h', [sum(2**K for K in range(10))])
from think21 import think
think(['s1t08', 's1t09'])
done(['s1t08', 's1t09'])
