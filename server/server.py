#!/usr/bin/env python3
"""SG Maths Thinkers server: serves the static site and a small progress API.

Standard library only. Sign-in is Google Identity Services: the browser sends a
Google ID token, the server checks it with Google, and only e-mail addresses on
the class list (the roster) get a session. Students can read and write only
their own progress. Admins can read everyone's progress and edit the roster.

Environment:
  GOOGLE_CLIENT_ID   OAuth client ID (public value)
  ADMIN_EMAILS       comma separated admin e-mails (always on the roster)
  STUDENT_EMAILS     comma separated student e-mails to seed on start; add :sec for a Secondary student
                     (for example kid@example.com:sec). The default section is Primary (pri)
  DATA_DIR           folder for the SQLite file and the session secret
  REQUIRE_LOGIN      1 = serve no lesson content to anyone who is not signed in
  PORT               default 8000
"""
import base64, hashlib, hmac, json, os, re, secrets, sqlite3, sys, time
import urllib.parse, urllib.request
from contextlib import closing
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = Path(os.environ.get('DATA_DIR', ROOT / 'data'))
CLIENT_ID = os.environ.get('GOOGLE_CLIENT_ID', '').strip()
PORT = int(os.environ.get('PORT', '8000'))
REQUIRE_LOGIN = os.environ.get('REQUIRE_LOGIN', '0') == '1'  # preview mode: no content before sign-in
SESSION_DAYS = 30
RANK = {'shown': 1, 'later': 2, 'first': 3}
EMAIL_RE = re.compile(r'^[^@\s]{1,64}@[^@\s]{1,255}$')
ID_RE = re.compile(r'^[A-Za-z0-9_-]{1,12}$')
MANIFEST = json.loads((Path(__file__).resolve().parent / 'manifest.json').read_text())  # topic -> {'t': section, 'q': [valid question ids]}
TRACKS = ('pri', 'sec')  # pri = Primary 1 to 6, sec = Secondary
MAX_WRITES_PER_MIN = 40  # a child answering by hand cannot save results faster than this


def emails_from_env(name):
    return [e.strip().lower() for e in os.environ.get(name, '').split(',') if e.strip()]


def students_from_env():
    out = []
    for e in emails_from_env('STUDENT_EMAILS'):
        em, _, tr = e.partition(':')
        out.append((em, tr if tr in TRACKS else 'pri'))
    return out


ADMINS = emails_from_env('ADMIN_EMAILS')


def db():
    c = sqlite3.connect(DATA_DIR / 'progress.db', timeout=10)
    c.row_factory = sqlite3.Row
    c.execute('PRAGMA journal_mode=WAL')
    return c


def init():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with closing(db()) as c:
        c.executescript('''
        CREATE TABLE IF NOT EXISTS roster(email TEXT PRIMARY KEY, role TEXT NOT NULL, name TEXT, added_at INTEGER, track TEXT NOT NULL DEFAULT 'pri');
        CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY, name TEXT, last_login INTEGER, last_active INTEGER);
        CREATE TABLE IF NOT EXISTS progress(
          email TEXT NOT NULL, topic TEXT NOT NULL, qid TEXT NOT NULL,
          status TEXT NOT NULL, tries INTEGER NOT NULL DEFAULT 0, help INTEGER NOT NULL DEFAULT 0,
          updated_at INTEGER NOT NULL, PRIMARY KEY(email, topic, qid));
        ''')
        if 'track' not in [x['name'] for x in c.execute('PRAGMA table_info(roster)')]:
            c.execute("ALTER TABLE roster ADD COLUMN track TEXT NOT NULL DEFAULT 'pri'")  # databases from before sections existed
        now = int(time.time())
        for e in ADMINS:
            c.execute("INSERT INTO roster(email,role,added_at) VALUES(?,?,?) ON CONFLICT(email) DO UPDATE SET role='admin'", (e, 'admin', now))
        for e, tr in students_from_env():
            c.execute("INSERT OR IGNORE INTO roster(email,role,added_at,track) VALUES(?,?,?,?)", (e, 'student', now, tr))
        c.commit()


def secret():
    p = DATA_DIR / 'session.key'
    if not p.exists():
        p.write_bytes(secrets.token_bytes(32))
        os.chmod(p, 0o600)
    return p.read_bytes()


SECRET = None


def make_session(email):
    exp = int(time.time()) + SESSION_DAYS * 86400
    body = base64.urlsafe_b64encode(json.dumps({'e': email, 'x': exp}).encode()).decode()
    sig = hmac.new(SECRET, body.encode(), hashlib.sha256).hexdigest()
    return f'{body}.{sig}'


def read_session(tok):
    try:
        body, sig = tok.rsplit('.', 1)
        good = hmac.new(SECRET, body.encode(), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(sig, good):
            return None
        d = json.loads(base64.urlsafe_b64decode(body))
        return d['e'] if d['x'] > time.time() else None
    except Exception:
        return None


def verify_google(credential, nonce=None):
    """Ask Google to validate the ID token, then check audience, issuer, expiry, verified e-mail."""
    if not CLIENT_ID:
        raise ValueError('server has no GOOGLE_CLIENT_ID')
    url = 'https://oauth2.googleapis.com/tokeninfo?id_token=' + urllib.parse.quote(credential, safe='')
    with urllib.request.urlopen(url, timeout=10) as r:
        d = json.loads(r.read())
    if d.get('aud') != CLIENT_ID:
        raise ValueError('wrong audience')
    if d.get('iss') not in ('accounts.google.com', 'https://accounts.google.com'):
        raise ValueError('wrong issuer')
    if int(d.get('exp', 0)) < time.time():
        raise ValueError('expired')
    if nonce is not None and d.get('nonce') != nonce:
        raise ValueError('nonce mismatch')
    if str(d.get('email_verified')).lower() != 'true':
        raise ValueError('email not verified')
    return d['email'].lower(), d.get('name') or ''


STATIC_OK = re.compile(r'^/(index\.html|login\.html|css/[\w.\-]+|js/[\w./\-]+|img/[\w./\-]+|favicon\.svg|\.nojekyll)?$')
MIME = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
        '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon'}


class H(BaseHTTPRequestHandler):
    server_version = 'sgctxmath'

    def log_message(self, fmt, *a):
        sys.stderr.write('%s %s\n' % (self.address_string(), fmt % a))

    # ---- helpers ----
    def send_json(self, code, obj, headers=None):
        b = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(b)))
        self.send_header('Cache-Control', 'no-store')
        for k, v in (headers or {}).items():
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(b)

    def body(self):
        n = int(self.headers.get('Content-Length') or 0)
        if n > 65536:
            raise ValueError('too big')
        return json.loads(self.rfile.read(n) or b'{}')

    def same_origin(self):
        o = self.headers.get('Origin')
        return not o or urllib.parse.urlparse(o).netloc == self.headers.get('Host')

    def user(self):
        c = SimpleCookie(self.headers.get('Cookie', ''))
        if 'sid' not in c:
            return None
        email = read_session(c['sid'].value)
        if not email:
            return None
        with closing(db()) as d:
            r = d.execute('SELECT email, role, name, track FROM roster WHERE email=?', (email,)).fetchone()
            if not r:
                return None
            u = d.execute('SELECT name FROM users WHERE email=?', (email,)).fetchone()
            return {'email': r['email'], 'role': r['role'], 'track': r['track'], 'name': (u and u['name']) or r['name'] or ''}

    def cookie(self, value, max_age):
        secure = '; Secure' if self.headers.get('X-Forwarded-Proto', 'http') == 'https' else ''
        return {'Set-Cookie': f'sid={value}; Path=/; HttpOnly; SameSite=Lax; Max-Age={max_age}{secure}'}

    # ---- routing ----
    def do_GET(self):
        p = urllib.parse.urlparse(self.path)
        if p.path.startswith('/api/'):
            return self.api('GET', p)
        return self.static(p.path)

    def do_POST(self):
        self.api('POST', urllib.parse.urlparse(self.path))

    def do_PUT(self):
        self.api('PUT', urllib.parse.urlparse(self.path))

    def do_DELETE(self):
        self.api('DELETE', urllib.parse.urlparse(self.path))

    def static(self, path):
        if not STATIC_OK.match(path) or '..' in path:
            self.send_error(404)
            return
        if REQUIRE_LOGIN and not self.user():
            # signed-out visitors get only the sign-in page; lessons, scripts and images stay locked
            if path in ('/', '/index.html'):
                path = '/login.html'
            elif path not in ('/favicon.svg', '/img/favicon.svg'):
                self.send_error(401)
                return
        f = ROOT / ('index.html' if path == '/' else path.lstrip('/'))
        if not f.is_file():
            self.send_error(404)
            return
        data = f.read_bytes()
        gz = f.suffix in ('.js', '.css', '.html', '.svg') and 'gzip' in (self.headers.get('Accept-Encoding') or '') and len(data) > 1024
        if gz:
            import gzip
            data = gzip.compress(data, 6)
        self.send_response(200)
        self.send_header('Content-Type', MIME.get(f.suffix, 'application/octet-stream'))
        if gz:
            self.send_header('Content-Encoding', 'gzip')
        self.send_header('Vary', 'Accept-Encoding')
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-cache')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.end_headers()
        self.wfile.write(data)

    def api(self, method, p):
        try:
            if method != 'GET' and not self.same_origin():
                return self.send_json(403, {'error': 'bad origin'})
            q = urllib.parse.parse_qs(p.query)
            path = p.path
            if path == '/api/config' and method == 'GET':
                return self.send_json(200, {'clientId': CLIENT_ID, 'gated': REQUIRE_LOGIN})
            if path == '/api/login' and method == 'POST':
                return self.login()
            if path == '/api/logout' and method == 'POST':
                return self.send_json(200, {'ok': True}, self.cookie('', 0))
            u = self.user()
            if path == '/api/me' and method == 'GET':
                return self.send_json(200, {'user': u})
            if not u:
                return self.send_json(401, {'error': 'sign in first'})
            if path == '/api/progress':
                return self.progress(method, u, q)
            if path == '/api/me/data' and method == 'DELETE':
                with closing(db()) as c:
                    c.execute('DELETE FROM progress WHERE email=?', (u['email'],)); c.execute('DELETE FROM users WHERE email=?', (u['email'],)); c.commit()
                return self.send_json(200, {'ok': True})
            if path.startswith('/api/admin/'):
                if u['role'] != 'admin':
                    return self.send_json(403, {'error': 'teachers only'})
                return self.admin(method, path, u, q)
            self.send_json(404, {'error': 'not found'})
        except (ValueError, KeyError, json.JSONDecodeError) as e:
            self.send_json(400, {'error': str(e)[:100]})
        except Exception as e:  # never leak internals
            sys.stderr.write('error: %r\n' % (e,))
            self.send_json(500, {'error': 'server error'})

    def login(self):
        d = self.body()
        try:
            email, name = verify_google(str(d.get('credential', '')), d.get('nonce'))
        except Exception as e:
            sys.stderr.write('login rejected: %r\n' % (e,))
            return self.send_json(401, {'error': 'Google sign-in could not be verified'})
        with closing(db()) as c:
            r = c.execute('SELECT role, track FROM roster WHERE email=?', (email,)).fetchone()
            if not r:
                return self.send_json(403, {'error': 'not_on_class_list', 'email': email})
            now = int(time.time())
            c.execute('INSERT INTO users(email,name,last_login,last_active) VALUES(?,?,?,?) ON CONFLICT(email) DO UPDATE SET name=excluded.name,last_login=excluded.last_login', (email, name, now, now))
            c.commit()
        self.send_json(200, {'user': {'email': email, 'role': r['role'], 'track': r['track'], 'name': name}}, self.cookie(make_session(email), SESSION_DAYS * 86400))

    def progress(self, method, u, q):
        email = u['email']
        with closing(db()) as c:
            if method == 'GET':
                out = {}
                for r in c.execute('SELECT topic,qid,status,tries,help FROM progress WHERE email=?', (email,)):
                    out.setdefault(r['topic'], {})[r['qid']] = {'status': r['status'], 'tries': r['tries'], 'help': bool(r['help'])}
                return self.send_json(200, {'progress': out})
            if method == 'PUT':
                d = self.body()
                items = d['items'] if 'items' in d else [d]
                if len(items) > 400:
                    raise ValueError('too many')
                now = int(time.time())
                recent = c.execute('SELECT COUNT(*) FROM progress WHERE email=? AND updated_at>?', (email, now - 60)).fetchone()[0]
                for it in items:
                    topic, qid, st = str(it['topic']), str(it['qid']), str(it['status'])
                    if not (ID_RE.match(topic) and ID_RE.match(qid)) or st not in RANK:
                        raise ValueError('bad item')
                    info = MANIFEST.get(topic)
                    if not info or qid not in info['q']:
                        raise ValueError('unknown question')
                    if u['role'] == 'student' and info['t'] != u['track']:
                        raise ValueError('that topic is not in your section')
                    tries = max(0, min(int(it.get('tries', 0)), 99))
                    hp = 1 if it.get('help') else 0
                    # a result must be consistent with how it could have happened in the app
                    if st == 'first' and (tries != 0 or hp):
                        raise ValueError('inconsistent result')
                    if st == 'later' and tries == 0 and not hp:
                        raise ValueError('inconsistent result')
                    if st == 'shown' and not hp:
                        raise ValueError('inconsistent result')
                    old = c.execute('SELECT status FROM progress WHERE email=? AND topic=? AND qid=?', (email, topic, qid)).fetchone()
                    if old and RANK[old['status']] >= RANK[st]:
                        continue  # never downgrade a better result; same result needs no write
                    if recent + 1 > MAX_WRITES_PER_MIN and len(items) <= 5:
                        raise ValueError('too fast')
                    recent += 1
                    c.execute('''INSERT INTO progress(email,topic,qid,status,tries,help,updated_at) VALUES(?,?,?,?,?,?,?)
                                 ON CONFLICT(email,topic,qid) DO UPDATE SET status=excluded.status,tries=excluded.tries,help=excluded.help,updated_at=excluded.updated_at''',
                              (email, topic, qid, st, tries, hp, now))
                c.execute('UPDATE users SET last_active=? WHERE email=?', (now, email))
                c.commit(); return self.send_json(200, {'ok': True})
            if method == 'DELETE':
                topic = (q.get('topic') or [''])[0]
                if topic == '*':
                    c.execute('DELETE FROM progress WHERE email=?', (email,))
                elif ID_RE.match(topic):
                    c.execute('DELETE FROM progress WHERE email=? AND topic=?', (email, topic))
                else:
                    raise ValueError('bad topic')
                c.commit(); return self.send_json(200, {'ok': True})
        self.send_json(405, {'error': 'method'})

    def admin(self, method, path, u, q):
        with closing(db()) as c:
            if path == '/api/admin/overview' and method == 'GET':
                students = []
                for r in c.execute("SELECT r.email, r.track, r.name AS rname, u.name, u.last_login, u.last_active FROM roster r LEFT JOIN users u ON u.email=r.email WHERE r.role='student' ORDER BY r.email"):
                    topics = {}
                    for p in c.execute('SELECT topic, status, COUNT(*) n, SUM(help) h FROM progress WHERE email=? GROUP BY topic, status', (r['email'],)):
                        t = topics.setdefault(p['topic'], {'first': 0, 'later': 0, 'shown': 0})
                        t[p['status']] = p['n']
                    students.append({'email': r['email'], 'track': r['track'], 'name': r['name'] or r['rname'] or '', 'lastLogin': r['last_login'], 'lastActive': r['last_active'], 'topics': topics})
                return self.send_json(200, {'students': students})
            if path == '/api/admin/student' and method == 'GET':
                email = (q.get('email') or [''])[0].lower()
                row = c.execute("SELECT track FROM roster WHERE email=? AND role='student'", (email,)).fetchone()
                if not row:
                    return self.send_json(404, {'error': 'unknown student'})
                out = {}
                for r in c.execute('SELECT topic,qid,status,tries,help,updated_at FROM progress WHERE email=?', (email,)):
                    out.setdefault(r['topic'], {})[r['qid']] = {'status': r['status'], 'tries': r['tries'], 'help': bool(r['help']), 'at': r['updated_at']}
                return self.send_json(200, {'email': email, 'track': row['track'], 'progress': out})
            if path == '/api/admin/roster' and method == 'POST':
                d = self.body()
                email = str(d['email']).strip().lower()
                if not EMAIL_RE.match(email):
                    raise ValueError('that does not look like an e-mail address')
                track = str(d.get('track', 'pri'))
                if track not in TRACKS:
                    raise ValueError('section must be pri or sec')
                c.execute("INSERT OR IGNORE INTO roster(email,role,name,added_at,track) VALUES(?,?,?,?,?)", (email, 'student', str(d.get('name', ''))[:80], int(time.time()), track))
                c.commit(); return self.send_json(200, {'ok': True})
            if path == '/api/admin/track' and method == 'POST':
                d = self.body()
                email, track = str(d['email']).strip().lower(), str(d.get('track', ''))
                if track not in TRACKS:
                    raise ValueError('section must be pri or sec')
                cur = c.execute("UPDATE roster SET track=? WHERE email=? AND role='student'", (track, email))
                c.commit()
                return self.send_json(200 if cur.rowcount else 404, {'ok': bool(cur.rowcount)})
            if path == '/api/admin/student' and method == 'DELETE':
                email = (q.get('email') or [''])[0].lower()
                if not c.execute("SELECT 1 FROM roster WHERE email=? AND role='student'", (email,)).fetchone():
                    return self.send_json(404, {'error': 'unknown student'})
                for t in ('progress', 'users', 'roster'):
                    c.execute(f'DELETE FROM {t} WHERE email=?', (email,))
                c.commit()
                return self.send_json(200, {'ok': True})
            if path == '/api/admin/roster' and method == 'DELETE':
                email = (q.get('email') or [''])[0].lower()
                c.execute("DELETE FROM roster WHERE email=? AND role='student'", (email,))
                c.commit(); return self.send_json(200, {'ok': True})
        self.send_json(404, {'error': 'not found'})


def main():
    global SECRET
    init()
    SECRET = secret()
    print(f'serving on :{PORT}  client id set: {bool(CLIENT_ID)}  admins: {len(ADMINS)}', file=sys.stderr)
    ThreadingHTTPServer(('0.0.0.0', PORT), H).serve_forever()


if __name__ == '__main__':
    main()
