import json, subprocess, os
from fractions import Fraction as Fr
import sympy as sp
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump.mjs')]))
seen, bad = set(), []
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application, convert_xor
TR = standard_transformations + (implicit_multiplication_application, convert_xor)
import re
def P(s):
    s = re.sub(r'√(\d+(?:\.\d+)?|[a-z])', r'sqrt(\1)', str(s).replace('−', '-')).replace('√', 'sqrt')
    return parse_expr(s, transformations=TR)
def _eq(a, b):
    if isinstance(b, tuple): return isinstance(a, list) and len(a) == len(b) and all(abs(float(u) - float(v)) < 1e-9 for u, v in zip(a, b))
    if isinstance(a, list) and len(a) == 1 and isinstance(a[0], str) and isinstance(b, str): a = a[0]
    if isinstance(b, str) and isinstance(a, str):
        if a == b: return True
        try: return sp.simplify(P(a) - P(b)) == 0
        except Exception: return a.replace(' ', '') == b.replace(' ', '')
    if isinstance(b, list):
        if not isinstance(a, list) or len(a) != len(b): return False
        return sorted(float(x) for x in a) == sorted(float(x) for x in b) if all(not isinstance(x, (list, str)) for x in a + b) else all(_eq(x, y) for x, y in zip(a, b))
    if isinstance(b, str): b = sp.nsimplify(b)
    try: return abs(float(a) - float(b)) < 1e-9
    except Exception: return a == b
def chk(key, expected):
    """expected: list (one item per blank), an mcq index/list, or compare symbols"""
    seen.add(key)
    got = D.get(key)
    if got is None: bad.append(f'{key}: missing'); return
    ok = _eq(got, expected) if not isinstance(expected, list) or not expected or not isinstance(got, list) else (len(got) == len(expected) and all(_eq(g, e) if not isinstance(e, set) else sorted(map(float, g)) == sorted(map(float, e)) for g, e in zip(got, expected)))
    print(('OK  ' if ok else 'BAD ') + f'{key}: stored {got}, computed {expected}')
    if not ok: bad.append(key)
def done(prefixes):
    miss = [k for k in D if any(k.startswith(p) for p in prefixes) and k not in seen]
    for m in miss: bad.append(f'{m}: not verified')
    print('MISSING', miss) if miss else None
    print('ALL OK' if not bad else f'PROBLEMS: {bad}')
