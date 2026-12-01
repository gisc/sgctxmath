"""Turns a pupil's event log into evidence about how they learn (Primary 1 to 6).

The rules live in habit_rules.json. Its SHA-256 (RULES_HASH) goes into every badge, so anyone can see
exactly which rules a badge was judged by, and the rules can change later without changing the meaning
of badges already issued. Meeting a rule only makes a badge available: a teacher decides to award it.

Events (one row per accepted action, in order):
  wrong  a checked answer that was not right           hint   asked for a hint
  show   saw the worked solution                         again  pressed "Try it again" after a reveal
  right  solved; status 'first' (on their own) or 'later' (after help or wrong tries)
"""
import hashlib, json
from pathlib import Path

HERE = Path(__file__).resolve().parent
RULES_BYTES = (HERE / 'habit_rules.json').read_bytes()
RULES = json.loads(RULES_BYTES)
RULES_HASH = hashlib.sha256(RULES_BYTES).hexdigest()
HABITS = json.loads((HERE / 'habits.json').read_text())
SGT = 8 * 3600  # days are counted in Singapore time


def day_of(ts):
    return (int(ts) + SGT) // 86400


def badge_catalogue():
    """Every badge that can be awarded: the process badges, then one per thinking habit."""
    out = {}
    for r in RULES['process']:
        out[r['code']] = {'code': r['code'], 'name': r['name'], 'description': r['description'],
                          'criteria': r['criteria'].format(**r), 'kind': 'process'}
    hr = RULES['habit']
    for h, v in HABITS.items():
        code = hr['codePrefix'] + h
        out[code] = {'code': code, 'name': 'Thinking habit: ' + v['name'], 'description': v['kid'],
                     'criteria': hr['criteria'].format(**hr), 'kind': 'habit', 'habit': h}
    return out


CATALOGUE = badge_catalogue()


def solves(events, manifest):
    """Walk the log once. Returns (solves, helped_topics, days) where each solve records how it happened."""
    state, out, helped, days = {}, [], {}, set()
    for e in events:
        days.add(day_of(e['ts']))
        key = (e['topic'], e['qid'])
        info = manifest.get(e['topic'])
        if not info or 'h' not in info:
            continue  # only Primary topics carry habits
        s = state.setdefault(key, {'wrong': 0, 'help': False, 'shown': False})
        act = e['act']
        if act == 'wrong':
            s['wrong'] += 1
        elif act in ('hint', 'show'):
            s['help'] = True
            if act == 'show':
                s['shown'] = True
            helped.setdefault(e['topic'], []).append((e['seq'], e['qid']))
        elif act == 'right':
            i = info['q'].index(e['qid']) if e['qid'] in info['q'] else -1
            out.append({'topic': e['topic'], 'qid': e['qid'], 'seq': e['seq'], 'day': day_of(e['ts']),
                        'status': e['status'], 'level': info['l'][i] if i >= 0 else 1, 'habits': info['h'],
                        'struggled': s['wrong'] > 0, 'helped': s['help'], 'afterSolution': s['shown']})
            state.pop(key, None)
    return out, helped, days


def _distinct(items):
    return {(x['topic'], x['qid']): x for x in items}


def _ex(items, n=5):
    return [f"{x['topic']}/{x['qid']}" for x in list(items)[:n]]


def evaluate(events, manifest):
    """Returns {code: {met, progress: {what: [have, need]}, examples: [...]}} for every badge."""
    sol, helped, days = solves(events, manifest)
    res = {}
    for r in RULES['process']:
        k = r['kind']
        if k == 'struggle':
            q = _distinct([x for x in sol if x['struggled']])
            d = {x['day'] for x in q.values()}
            prog = {'questions': [len(q), r['questions']], 'days': [len(d), r['days']]}
            ex = _ex(q.values())
        elif k == 'own':
            q = _distinct([x for x in sol if x['status'] == 'first' and x['level'] >= r['minLevel']])
            t = {x['topic'] for x in q.values()}
            prog = {'questions': [len(q), r['questions']], 'topics': [len(t), r['topics']]}
            ex = _ex(q.values())
        elif k == 'transfer':
            good = []
            for topic, hs in helped.items():
                if any(x['topic'] == topic and x['status'] == 'first' and any(x['seq'] > s and x['qid'] != qid for s, qid in hs) for x in sol):
                    good.append(topic)
            prog = {'topics': [len(good), r['topics']]}
            ex = good[:5]
        elif k == 'retry':
            q = _distinct([x for x in sol if x['afterSolution']])
            prog = {'questions': [len(q), r['questions']]}
            ex = _ex(q.values())
        elif k == 'spacing':
            span = (max(days) - min(days)) if days else 0
            prog = {'days': [len(days), r['days']], 'span': [span, r['span']]}
            ex = []
        elif k == 'range':
            per = {}
            for x in _distinct(sol).values():
                for h in x['habits']:
                    per.setdefault(h, set()).add((x['topic'], x['qid']))
            strong = sorted(h for h, s in per.items() if len(s) >= r['each'])
            prog = {'habits': [len(strong), r['habits']]}
            ex = strong
        else:
            raise ValueError('unknown rule kind ' + k)
        res[r['code']] = {'met': all(a >= b for a, b in prog.values()), 'progress': prog, 'examples': ex}
    hr = RULES['habit']
    for h in HABITS:
        q = _distinct([x for x in sol if h in x['habits']])
        own = [x for x in q.values() if x['status'] == 'first']
        t = {x['topic'] for x in q.values()}
        prog = {'questions': [len(q), hr['questions']], 'topics': [len(t), hr['topics']], 'own': [len(own), hr['own']]}
        res[hr['codePrefix'] + h] = {'met': all(a >= b for a, b in prog.values()), 'progress': prog, 'examples': _ex(q.values())}
    return res


def narrative(code, ev):
    """A plain-English line for the badge's evidence, from the numbers that met the rule."""
    p = ev['progress']
    parts = [f"{what} {have} (needed {need})" for what, (have, need) in p.items()]
    return '; '.join(parts) + ('. Examples: ' + ', '.join(ev['examples']) if ev['examples'] else '') + '.'
