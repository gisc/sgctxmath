"""Access-control tests for server/server.py. Google's token check is replaced by a stub; everything else is real.
Run:  python3 tests/test_server.py"""
import http.client, json, os, sys, tempfile, threading, unittest
from http.server import ThreadingHTTPServer
from pathlib import Path

tmp = tempfile.mkdtemp()
os.environ.update(DATA_DIR=tmp, GOOGLE_CLIENT_ID='test-client', ADMIN_EMAILS='teacher@example.com',
                  STUDENT_EMAILS='kid1@example.com,kid2@example.com,sec1@example.com:sec', REQUIRE_LOGIN='1')
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'server'))
import server as S  # noqa: E402

def fake_verify(cred, nonce=None):
    if cred.startswith('tok:'):
        return cred[4:], cred[4:].split('@')[0]
    raise ValueError('bad token')
REAL_VERIFY = S.verify_google
S.verify_google = fake_verify
S.init(); S.SECRET = S.secret(); S.ISSUER_KEY = S.issuer_key()
srv = ThreadingHTTPServer(('127.0.0.1', 0), S.H)
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()


class C:
    def __init__(self): self.cookie = None
    def req(self, method, path, body=None, headers=None):
        c = http.client.HTTPConnection('127.0.0.1', PORT)
        h = {'Host': f'127.0.0.1:{PORT}', **(headers or {})}
        if self.cookie: h['Cookie'] = self.cookie
        data = json.dumps(body).encode() if body is not None else None
        if data: h['Content-Type'] = 'application/json'
        c.request(method, path, data, h)
        r = c.getresponse(); raw = r.read()
        sc = r.getheader('Set-Cookie')
        if sc and sc.startswith('sid=') and 'Max-Age=0' not in sc: self.cookie = sc.split(';')[0]
        try: return r.status, json.loads(raw)
        except Exception: return r.status, raw
    def login(self, email): return self.req('POST', '/api/login', {'credential': 'tok:' + email})


class T(unittest.TestCase):
    def test_signed_out_gets_no_content_or_data(self):
        c = C()
        st, body = c.req('GET', '/'); self.assertEqual(st, 200); self.assertIn(b'Sign in with the Google account', body)
        self.assertNotIn(b'app.js', body)
        for p in ('/js/app.js', '/js/content/unit1.js', '/js/content/index.js', '/css/style.css'):
            self.assertEqual(c.req('GET', p)[0], 401, p)
        self.assertEqual(c.req('GET', '/api/progress')[0], 401)
        self.assertEqual(c.req('GET', '/api/admin/overview')[0], 401)
        self.assertEqual(c.req('GET', '/api/me')[1], {'user': None})

    def test_unlisted_google_account_rejected(self):
        c = C(); st, d = c.login('stranger@example.com')
        self.assertEqual(st, 403); self.assertEqual(d['error'], 'not_on_class_list'); self.assertIsNone(c.cookie)
        self.assertEqual(c.req('GET', '/js/app.js')[0], 401)
        self.assertEqual(C().req('POST', '/api/login', {'credential': 'garbage'})[0], 401)

    def test_student_sees_content_and_only_own_progress(self):
        a, b = C(), C()
        self.assertEqual(a.login('kid1@example.com')[0], 200); self.assertEqual(b.login('kid2@example.com')[0], 200)
        self.assertEqual(a.req('GET', '/js/app.js')[0], 200)
        self.assertEqual(a.req('PUT', '/api/progress', {'items': [{'topic': 't01', 'qid': 'a', 'status': 'first', 'tries': 0, 'help': False}]})[0], 200)
        self.assertEqual(b.req('PUT', '/api/progress', {'items': [{'topic': 't01', 'qid': 'a', 'status': 'shown', 'tries': 3, 'help': True}]})[0], 200)
        self.assertEqual(a.req('GET', '/api/progress')[1]['progress']['t01']['a']['status'], 'first')
        self.assertEqual(b.req('GET', '/api/progress')[1]['progress']['t01']['a']['status'], 'shown')
        # no way to name another user: query/body e-mail is ignored
        self.assertEqual(b.req('GET', '/api/progress?email=kid1@example.com')[1]['progress']['t01']['a']['status'], 'shown')
        # never downgrade
        a.req('PUT', '/api/progress', {'items': [{'topic': 't01', 'qid': 'a', 'status': 'shown', 'tries': 3, 'help': True}]})
        self.assertEqual(a.req('GET', '/api/progress')[1]['progress']['t01']['a']['status'], 'first')

    def test_student_cannot_use_admin_api(self):
        a = C(); a.login('kid1@example.com')
        for m, p in (('GET', '/api/admin/overview'), ('GET', '/api/admin/student?email=kid2@example.com'),
                     ('POST', '/api/admin/roster'), ('DELETE', '/api/admin/roster?email=kid2@example.com')):
            self.assertEqual(a.req(m, p, {'email': 'x@y.com'} if m == 'POST' else None)[0], 403, p)
        self.assertEqual(a.req('GET', '/api/me')[1]['user']['role'], 'student')

    def test_admin_sees_all_and_manages_roster(self):
        a, t = C(), C(); a.login('kid1@example.com'); t.login('teacher@example.com')
        a.req('PUT', '/api/progress', {'items': [{'topic': 't03', 'qid': 'b', 'status': 'later', 'tries': 1, 'help': True}]})
        st, d = t.req('GET', '/api/admin/overview'); self.assertEqual(st, 200)
        emails = [s['email'] for s in d['students']]
        self.assertIn('kid1@example.com', emails); self.assertIn('kid2@example.com', emails); self.assertNotIn('teacher@example.com', emails)
        k1 = [s for s in d['students'] if s['email'] == 'kid1@example.com'][0]
        self.assertEqual(k1['topics']['t03']['later'], 1)
        self.assertEqual(t.req('GET', '/api/admin/student?email=kid1@example.com')[1]['progress']['t03']['b']['status'], 'later')
        self.assertEqual(t.req('GET', '/api/admin/student?email=teacher@example.com')[0], 404)
        # add, sign in, remove, session dies
        self.assertEqual(t.req('POST', '/api/admin/roster', {'email': 'New.Kid@Example.com', 'name': 'New'})[0], 200)
        n = C(); self.assertEqual(n.login('new.kid@example.com')[0], 200)
        self.assertEqual(n.req('GET', '/api/progress')[0], 200)
        self.assertEqual(t.req('DELETE', '/api/admin/roster?email=new.kid@example.com')[0], 200)
        self.assertEqual(n.req('GET', '/api/progress')[0], 401)
        self.assertEqual(C().login('new.kid@example.com')[0], 403)
        # teachers cannot be removed through the API
        t.req('DELETE', '/api/admin/roster?email=teacher@example.com')
        self.assertEqual(t.req('GET', '/api/admin/overview')[0], 200)
        self.assertEqual(t.req('POST', '/api/admin/roster', {'email': 'not-an-email'})[0], 400)

    def test_sessions_and_request_hygiene(self):
        a = C(); a.login('kid1@example.com')
        good = a.cookie
        a.cookie = good[:-3] + ('aaa' if not good.endswith('aaa') else 'bbb')
        self.assertEqual(a.req('GET', '/api/progress')[0], 401)
        a.cookie = good
        self.assertEqual(a.req('PUT', '/api/progress', {'items': [{'topic': 't01', 'qid': 'a', 'status': 'first'}]}, {'Origin': 'https://evil.example'})[0], 403)
        self.assertEqual(a.req('PUT', '/api/progress', {'items': [{'topic': "t01'; DROP", 'qid': 'a', 'status': 'first'}]})[0], 400)
        self.assertEqual(a.req('PUT', '/api/progress', {'items': [{'topic': 't01', 'qid': 'a', 'status': 'gold'}]})[0], 400)
        for p in ('/server/server.py', '/data/progress.db', '/../server/server.py', '/js/../server/server.py', '/tests/test_server.py', '/.git/config'):
            self.assertIn(a.req('GET', p)[0], (400, 404), p)
        self.assertEqual(a.req('POST', '/api/logout')[0], 200)
        self.assertEqual(C().req('GET', '/api/progress')[0], 401)

    def test_result_validation_and_deletion(self):
        a, t = C(), C(); a.login('kid1@example.com'); t.login('teacher@example.com')
        put = lambda it: a.req('PUT', '/api/progress', {'items': [it]})[0]
        self.assertEqual(put({'topic': 't01', 'qid': 'zz', 'status': 'first', 'tries': 0}), 400)       # unknown question
        self.assertEqual(put({'topic': 'nope', 'qid': 'a', 'status': 'first', 'tries': 0}), 400)       # unknown topic
        self.assertEqual(put({'topic': 't01', 'qid': 'b', 'status': 'first', 'tries': 2}), 400)        # 'on own' with wrong tries
        self.assertEqual(put({'topic': 't01', 'qid': 'b', 'status': 'first', 'tries': 0, 'help': True}), 400)
        self.assertEqual(put({'topic': 't01', 'qid': 'b', 'status': 'shown', 'tries': 0, 'help': False}), 400)
        self.assertEqual(put({'topic': 't01', 'qid': 'b', 'status': 'later', 'tries': 0, 'help': False}), 400)
        self.assertEqual(put({'topic': 't01', 'qid': 'b', 'status': 'later', 'tries': 1, 'help': True}), 200)
        self.assertEqual(put({'topic': 't01', 'qid': 'c', 'status': 'first', 'tries': 0, 'help': False}), 200)
        # stars/points claimed by the client are ignored: the server stores only the per-question state
        self.assertEqual(a.req('PUT', '/api/progress', {'items': [{'topic': 't01', 'qid': 'd', 'status': 'first', 'tries': 0, 'stars': 3, 'pts': 99}]})[0], 200)
        ov = t.req('GET', '/api/admin/overview')[1]['students']
        k1 = [s for s in ov if s['email'] == 'kid1@example.com'][0]
        self.assertEqual(k1['topics']['t01'], {'first': 2, 'later': 1, 'shown': 0})
        # student deletes own data; teacher deletes a student entirely
        self.assertEqual(a.req('DELETE', '/api/me/data')[0], 200)
        self.assertEqual(a.req('GET', '/api/progress')[1]['progress'], {})
        self.assertEqual(a.req('GET', '/api/me')[0], 200)  # still on the class list
        t.req('POST', '/api/admin/roster', {'email': 'gone@example.com'})
        self.assertEqual(a.req('DELETE', '/api/admin/student?email=gone@example.com')[0], 403)
        self.assertEqual(t.req('DELETE', '/api/admin/student?email=gone@example.com')[0], 200)
        self.assertEqual(C().login('gone@example.com')[0], 403)
        self.assertEqual(t.req('DELETE', '/api/admin/student?email=teacher@example.com')[0], 404)

    def test_google_token_checks(self):
        import io, urllib.request
        class real: verify_google = staticmethod(REAL_VERIFY)
        import time
        def fake(payload):
            class R(io.BytesIO):
                def __enter__(s): return s
                def __exit__(s, *a): pass
            return lambda url, timeout=0: R(json.dumps(payload).encode())
        base = {'aud': 'test-client', 'iss': 'https://accounts.google.com', 'exp': str(int(time.time()) + 600), 'email': 'Kid1@Example.com', 'email_verified': 'true', 'name': 'K'}
        orig = urllib.request.urlopen
        try:
            urllib.request.urlopen = fake(base); self.assertEqual(real.verify_google('x')[0], 'kid1@example.com')
            # redirect sign-in: when a nonce is sent it must match the one inside the token
            urllib.request.urlopen = fake({**base, 'nonce': 'n1'}); self.assertEqual(real.verify_google('x', 'n1')[0], 'kid1@example.com')
            with self.assertRaises(ValueError): real.verify_google('x', 'other')
            urllib.request.urlopen = fake(base)
            with self.assertRaises(ValueError): real.verify_google('x', 'n1')
            for bad in ({'aud': 'other'}, {'iss': 'evil.com'}, {'exp': '1'}, {'email_verified': 'false'}):
                urllib.request.urlopen = fake({**base, **bad})
                with self.assertRaises(ValueError): real.verify_google('x')
        finally:
            urllib.request.urlopen = orig

    def test_sections_primary_and_secondary(self):
        p, s, t = C(), C(), C(); p.login('kid1@example.com'); s.login('sec1@example.com'); t.login('teacher@example.com')
        self.assertEqual(p.req('GET', '/api/me')[1]['user']['track'], 'pri')
        self.assertEqual(s.req('GET', '/api/me')[1]['user']['track'], 'sec')
        put = lambda c, topic, qid: c.req('PUT', '/api/progress', {'items': [{'topic': topic, 'qid': qid, 'status': 'first', 'tries': 0, 'help': False}]})[0]
        q_pri, q_sec = S.MANIFEST['p1t01']['q'][0], S.MANIFEST['s1t01']['q'][0]
        self.assertEqual(S.MANIFEST['p1t01']['t'], 'pri'); self.assertEqual(S.MANIFEST['s1t01']['t'], 'sec'); self.assertEqual(S.MANIFEST['t01']['t'], 'pri')
        self.assertEqual(put(p, 'p1t01', q_pri), 200)
        self.assertEqual(put(p, 's1t01', q_sec), 400)   # a Primary student cannot save Secondary results
        self.assertEqual(put(s, 's1t01', q_sec), 200)
        self.assertEqual(put(s, 'p1t01', q_pri), 400)   # and the other way round
        self.assertEqual(put(s, 't01', 'a'), 400)
        self.assertEqual(put(p, 't01', 'a'), 200)       # original P4 ids still work
        ov = {x['email']: x for x in t.req('GET', '/api/admin/overview')[1]['students']}
        self.assertEqual(ov['kid1@example.com']['track'], 'pri'); self.assertEqual(ov['sec1@example.com']['track'], 'sec')
        self.assertIn('s1t01', ov['sec1@example.com']['topics'])
        self.assertEqual(t.req('GET', '/api/admin/student?email=sec1@example.com')[1]['track'], 'sec')
        # the teacher assigns sections; students cannot
        self.assertEqual(p.req('POST', '/api/admin/track', {'email': 'kid1@example.com', 'track': 'sec'})[0], 403)
        self.assertEqual(t.req('POST', '/api/admin/track', {'email': 'kid1@example.com', 'track': 'middle'})[0], 400)
        self.assertEqual(t.req('POST', '/api/admin/track', {'email': 'nobody@example.com', 'track': 'sec'})[0], 404)
        self.assertEqual(t.req('POST', '/api/admin/track', {'email': 'teacher@example.com', 'track': 'sec'})[0], 404)  # teachers have no section
        self.assertEqual(t.req('POST', '/api/admin/roster', {'email': 'new.sec@example.com', 'track': 'sec'})[0], 200)
        self.assertEqual(t.req('POST', '/api/admin/roster', {'email': 'bad.sec@example.com', 'track': 'x'})[0], 400)
        n = C(); n.login('new.sec@example.com'); self.assertEqual(n.req('GET', '/api/me')[1]['user']['track'], 'sec')
        self.assertEqual(t.req('POST', '/api/admin/track', {'email': 'new.sec@example.com', 'track': 'pri'})[0], 200)
        self.assertEqual(n.req('GET', '/api/me')[1]['user']['track'], 'pri')   # takes effect on the next request
        # results saved earlier stay when the section changes
        self.assertEqual(t.req('POST', '/api/admin/track', {'email': 'sec1@example.com', 'track': 'pri'})[0], 200)
        self.assertEqual(s.req('GET', '/api/progress')[1]['progress']['s1t01'][q_sec]['status'], 'first')
        t.req('POST', '/api/admin/track', {'email': 'sec1@example.com', 'track': 'sec'})

    def test_image_subfolders_are_served_and_unknown_paths_are_not(self):
        a = C(); a.login('kid1@example.com')
        self.assertEqual(a.req('GET', '/img/p1/hero.webp')[0], 200)
        self.assertEqual(a.req('GET', '/img/../server/server.py')[0], 404)
        self.assertEqual(a.req('GET', '/img/p1/../../server/server.py')[0], 404)

    def test_old_database_gets_section_column(self):
        import subprocess, sqlite3
        d = tempfile.mkdtemp()
        con = sqlite3.connect(Path(d) / 'progress.db')
        con.executescript("CREATE TABLE roster(email TEXT PRIMARY KEY, role TEXT NOT NULL, name TEXT, added_at INTEGER); INSERT INTO roster VALUES('old@example.com','student','Old',1);")
        con.commit(); con.close()
        code = "import sys; sys.path.insert(0, %r); import server as S; S.init(); S.init(); import sqlite3; r=sqlite3.connect(S.DATA_DIR/'progress.db').execute(\"select email,track from roster order by email\").fetchall(); print(r)" % str(Path(__file__).resolve().parent.parent / 'server')
        out = subprocess.run([sys.executable, '-c', code], env={**os.environ, 'DATA_DIR': d, 'STUDENT_EMAILS': 'x@example.com:sec', 'ADMIN_EMAILS': 'teacher@example.com'}, capture_output=True, text=True)
        self.assertIn("('old@example.com', 'pri')", out.stdout, out.stderr)
        self.assertIn("('x@example.com', 'sec')", out.stdout)

    # ---------- learning-process record, badges and anchors (Primary 1 to 6) ----------
    def _pri_questions(self, n):
        """n (topic, qid, level) Primary questions spread over several topics and habits."""
        out = []
        for tid, info in S.MANIFEST.items():
            if 'h' in info:
                out += [(tid, q, l) for q, l in zip(info['q'], info['l'])][:3]
            if len(out) >= n:
                return out[:n]

    def test_event_log_is_hash_chained_and_honest(self):
        a = C(); a.login('kid1@example.com'); a.req('DELETE', '/api/me/data')
        (t, q, _), (t2, q2, _) = self._pri_questions(2)
        st, d = a.req('POST', '/api/events', {'items': [{'topic': t, 'qid': q, 'act': 'wrong'}, {'topic': t, 'qid': q, 'act': 'right', 'status': 'first'},
                                                         {'topic': t2, 'qid': q2, 'act': 'right', 'status': 'first'}]})
        self.assertEqual(st, 200, d)
        b = a.req('GET', '/api/me/bundle')[1]
        ev = b['events']
        self.assertEqual([e['status'] for e in ev], ['', 'later', 'first'])  # a 'first' after a wrong try is recorded as 'later'
        prev = S.P.GENESIS
        for e in ev:
            self.assertEqual(e['prev'], prev)
            prev = S.P.event_hash(prev, {k: e[k] for k in ('seq', 'ts', 'topic', 'qid', 'act', 'status')})
            self.assertEqual(e['h'], prev)
        self.assertEqual(b['learner']['commit'], S.P.learner_commit(b['learner']['salt'], 'kid1@example.com'))
        # the log cannot be edited in place
        con = S.db()
        with self.assertRaises(Exception):
            con.execute("UPDATE events SET act='right' WHERE email='kid1@example.com'"); con.commit()
        con.close()
        # bad events are refused; Secondary topics are not logged yet; a Primary pupil cannot log Secondary pages
        self.assertEqual(a.req('POST', '/api/events', {'items': [{'topic': t, 'qid': 'zz', 'act': 'wrong'}]})[0], 400)
        self.assertEqual(a.req('POST', '/api/events', {'items': [{'topic': t, 'qid': q, 'act': 'cheat'}]})[0], 400)
        self.assertEqual(a.req('POST', '/api/events', {'items': [{'topic': t, 'qid': q, 'act': 'right', 'status': 'shown'}]})[0], 400)
        self.assertEqual(a.req('POST', '/api/events', {'items': [{'topic': 's1t01', 'qid': S.MANIFEST['s1t01']['q'][0], 'act': 'wrong'}]})[0], 400)
        self.assertEqual(C().req('POST', '/api/events', {'items': [{'topic': t, 'qid': q, 'act': 'wrong'}]})[0], 401)
        sec = C(); sec.login('sec1@example.com')
        st, d = sec.req('POST', '/api/events', {'items': [{'topic': 's1t01', 'qid': S.MANIFEST['s1t01']['q'][0], 'act': 'wrong'}]})
        self.assertEqual((st, sec.req('GET', '/api/me/bundle')[1]['events']), (200, []))

    def _seed(self, email, solves, days=4):
        """Write a valid hash-chained log straight into the database, spread over several days."""
        con = S.db(); con.execute('DELETE FROM events WHERE email=?', (email,))
        S.learner_salt(con, email, create=True)
        prev, seq, t0 = S.P.GENESIS, 0, 1_780_000_000
        for i, (topic, qid, acts) in enumerate(solves):
            ts = t0 + (i % days) * 86400 * 7
            for act, status in acts:
                seq += 1
                ev = {'seq': seq, 'ts': ts, 'topic': topic, 'qid': qid, 'act': act, 'status': status}
                h = S.P.event_hash(prev, ev)
                con.execute('INSERT INTO events(email,seq,ts,topic,qid,act,status,prev,h) VALUES(?,?,?,?,?,?,?,?,?)', (email, seq, ts, topic, qid, act, status, prev, h))
                prev = h
        con.commit(); con.close()

    def test_badge_award_sign_verify_revoke_and_anchor(self):
        email = 'kid2@example.com'
        qs = self._pri_questions(12)
        self._seed(email, [(t, q, [('wrong', ''), ('right', 'later')]) for t, q, _ in qs])
        tch = C(); tch.login('teacher@example.com')
        rep = tch.req('GET', '/api/admin/habits?email=' + email)[1]
        badges = {b['code']: b for b in rep['badges']}
        self.assertTrue(badges['keeps-going']['met'], badges['keeps-going'])
        self.assertFalse(badges['own-thinking']['met'])
        self.assertEqual(rep['rulesHash'], S.HB.RULES_HASH)
        # a badge whose rule is not met cannot be awarded; pupils cannot award
        self.assertEqual(tch.req('POST', '/api/admin/award', {'email': email, 'code': 'own-thinking'})[0], 400)
        kid = C(); kid.login(email)
        self.assertEqual(kid.req('POST', '/api/admin/award', {'email': email, 'code': 'keeps-going'})[0], 403)
        # anchor first, so the badge can point at it
        sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools'))
        import anchor
        aid = anchor.make_anchor(stamp=False)
        st, d = tch.req('POST', '/api/admin/award', {'email': email, 'code': 'keeps-going'})
        self.assertEqual(st, 200, d)
        self.assertEqual(tch.req('POST', '/api/admin/award', {'email': email, 'code': 'keeps-going'})[0], 400)  # not twice
        # anyone can fetch the issuer's key, even signed out with REQUIRE_LOGIN=1, and check the signature
        pub = C().req('GET', '/issuer/key.json')[1]
        self.assertNotIn('d', pub)
        vc = S.P.jwt_verify(pub, d['jwt'])
        self.assertIsNotNone(vc)
        self.assertIn('OpenBadgeCredential', vc['type'])
        self.assertEqual((vc['iss'], vc['sub'], vc['jti']), (vc['issuer']['id'], vc['credentialSubject']['id'], vc['id']))
        self.assertEqual(vc['credentialSubject']['achievement']['id'], S.PUBLIC_URL + '/achievements/keeps-going.json')
        ident = vc['credentialSubject']['identifier'][0]
        self.assertEqual(ident['identityHash'], 'sha256$' + __import__('hashlib').sha256((email + ident['salt']).encode()).hexdigest())
        self.assertNotIn(email, d['jwt'] + json.dumps(vc))  # no e-mail in the badge
        self.assertIn('Merkle root', vc['evidence'][1]['description'])
        tampered = d['jwt'][:-6] + ('AAAAAA' if not d['jwt'].endswith('AAAAAA') else 'BBBBBB')
        self.assertIsNone(S.P.jwt_verify(pub, tampered))
        # public pieces a verifier needs
        for path in ('/issuer.json', '/.well-known/jwks.json', '/achievements/keeps-going.json', '/rules/habits.json', '/verify.html', '/js/verify.js'):
            self.assertEqual(C().req('GET', path)[0], 200, path)
        self.assertEqual(C().req('GET', '/achievements/nope.json')[0], 404)
        idx = int(vc['credentialStatus']['statusListIndex'])
        def bit():
            st, raw = C().req('GET', '/status/1')
            lst = S.P.jwt_verify(pub, raw.decode())
            return S.P.status_bit(lst['credentialSubject']['encodedList'], idx)
        self.assertEqual(bit(), 0)
        self.assertEqual(tch.req('POST', '/api/admin/revoke', {'id': d['id']})[0], 200)
        self.assertEqual(bit(), 1)
        # the pupil's bundle proves their log is in the anchored root
        b = kid.req('GET', '/api/me/bundle')[1]
        a = [x for x in b['anchors'] if x['anchor'] == aid][0]
        self.assertEqual(a['leaf'], S.P.leaf_hash(b['learner']['commit'], b['events'][-1]['h'], b['events'][-1]['seq']))
        self.assertTrue(S.P.merkle_check(a['leaf'], a['path'], a['root']))
        self.assertIsNone(anchor.make_anchor(stamp=False))  # nothing new since the last anchor: no empty anchor
        # deleting the pupil's data removes the log and salt and revokes their badges
        self.assertEqual(kid.req('DELETE', '/api/me/data')[0], 200)
        con = S.db()
        self.assertEqual(con.execute('SELECT COUNT(*) FROM events WHERE email=?', (email,)).fetchone()[0], 0)
        self.assertIsNone(con.execute('SELECT 1 FROM learners WHERE email=?', (email,)).fetchone())
        self.assertIsNone(con.execute('SELECT jwt FROM credentials WHERE id=?', (d['id'],)).fetchone()['jwt'])
        con.close()

    def test_habit_rules_cover_every_badge(self):
        ev = S.HB.evaluate([], S.MANIFEST)
        self.assertEqual(set(ev), set(S.HB.CATALOGUE))
        self.assertEqual(len([c for c in S.HB.CATALOGUE if c.startswith('habit-')]), 10)
        self.assertFalse(any(v['met'] for v in ev.values()))

if __name__ == '__main__':
    unittest.main(verbosity=2)
