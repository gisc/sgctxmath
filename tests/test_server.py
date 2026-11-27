"""Access-control tests for server/server.py. Google's token check is replaced by a stub; everything else is real.
Run:  python3 tests/test_server.py"""
import http.client, json, os, sys, tempfile, threading, unittest
from http.server import ThreadingHTTPServer
from pathlib import Path

tmp = tempfile.mkdtemp()
os.environ.update(DATA_DIR=tmp, GOOGLE_CLIENT_ID='test-client', ADMIN_EMAILS='teacher@example.com',
                  STUDENT_EMAILS='kid1@example.com,kid2@example.com', REQUIRE_LOGIN='1')
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'server'))
import server as S  # noqa: E402

def fake_verify(cred, nonce=None):
    if cred.startswith('tok:'):
        return cred[4:], cred[4:].split('@')[0]
    raise ValueError('bad token')
REAL_VERIFY = S.verify_google
S.verify_google = fake_verify
S.init(); S.SECRET = S.secret()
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

if __name__ == '__main__':
    unittest.main(verbosity=2)
