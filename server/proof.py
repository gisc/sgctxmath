"""Cryptographic building blocks for the learning-process record. Standard library only.

- Hash chain: every accepted event is hashed onto the pupil's previous event, so a log cannot be
  edited, reordered or trimmed in the middle without every later hash changing.
- Merkle tree: once a day the chain heads of all pupils are combined into one root. Only that root
  leaves the server (it is timestamped with OpenTimestamps on Bitcoin, see tools/anchor.py).
- RS256 JSON Web Tokens: Open Badges 3.0 credentials are signed as VC-JWT. RS256 is the minimum
  algorithm the Open Badges 3.0 specification requires (section 8.2), and every browser can check it
  with the built-in Web Crypto API.
- Bitstring Status List: a signed list in which bit n set means credential n is revoked.
"""
import base64, gzip, hashlib, json, math, secrets

# ---------- encoding helpers ----------

def b64u(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).rstrip(b'=').decode()


def b64u_dec(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + '=' * (-len(s) % 4))


def canon(obj) -> bytes:
    """Canonical JSON: sorted keys, no spaces, UTF-8. The browser verifier uses the same rule."""
    return json.dumps(obj, sort_keys=True, separators=(',', ':'), ensure_ascii=False).encode()


def sha256_hex(*parts) -> str:
    h = hashlib.sha256()
    for p in parts:
        h.update(p if isinstance(p, bytes) else str(p).encode())
    return h.hexdigest()


GENESIS = '0' * 64


def event_hash(prev: str, event: dict) -> str:
    """h_n = sha256(h_{n-1} + canonical JSON of event n). The first event's prev is 64 zeros."""
    return sha256_hex(prev.encode(), b'|', canon(event))


def learner_commit(salt_hex: str, email: str) -> str:
    """The pupil's on-chain and in-credential pseudonym. Deleting the salt makes it unlinkable."""
    return sha256_hex(bytes.fromhex(salt_hex), email.strip().lower().encode())


# ---------- Merkle tree ----------

def leaf_hash(commit: str, head: str, count: int) -> str:
    return sha256_hex(b'\x00sgx-leaf|', commit, '|', head, '|', str(count))


def _node(a: str, b: str) -> str:
    return sha256_hex(b'\x01', bytes.fromhex(a), bytes.fromhex(b))


def merkle(leaves):
    """Returns (root, paths). paths[i] is a list of [side, sibling] steps, side 'L' or 'R' = where the sibling sits.
    An odd node at the end of a level is carried up unchanged (no duplication, so no second-preimage trick)."""
    if not leaves:
        raise ValueError('no leaves')
    level = list(leaves)
    paths = [[] for _ in leaves]
    idx = list(range(len(leaves)))  # position of each original leaf in the current level
    while len(level) > 1:
        nxt = []
        for i in range(0, len(level), 2):
            if i + 1 < len(level):
                nxt.append(_node(level[i], level[i + 1]))
            else:
                nxt.append(level[i])
        for k, pos in enumerate(idx):
            sib = pos ^ 1
            if sib < len(level):
                paths[k].append(['L' if sib < pos else 'R', level[sib]])
            idx[k] = pos // 2
        level = nxt
    return level[0], paths


def merkle_check(leaf: str, path, root: str) -> bool:
    h = leaf
    for side, sib in path:
        h = _node(sib, h) if side == 'L' else _node(h, sib)
    return h == root


# ---------- RSA (RS256) ----------

_SMALL_PRIMES = [p for p in range(3, 2000, 2) if all(p % q for q in range(3, int(p ** 0.5) + 1, 2))]


def _probable_prime(n: int, rounds: int = 40) -> bool:
    if n < 2:
        return False
    for p in _SMALL_PRIMES:
        if n % p == 0:
            return n == p
    d, r = n - 1, 0
    while d % 2 == 0:
        d //= 2; r += 1
    for _ in range(rounds):
        a = secrets.randbelow(n - 3) + 2
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(r - 1):
            x = pow(x, 2, n)
            if x == n - 1:
                break
        else:
            return False
    return True


def _prime(bits: int) -> int:
    while True:
        c = secrets.randbits(bits) | (1 << (bits - 1)) | (1 << (bits - 2)) | 1
        if _probable_prime(c):
            return c


def rsa_generate(bits: int = 2048, e: int = 65537) -> dict:
    """A fresh RSA key as a private JWK (n, e, d, p, q, dp, dq, qi as base64url integers)."""
    while True:
        p, q = _prime(bits // 2), _prime(bits // 2)
        if p == q:
            continue
        n = p * q
        if n.bit_length() != bits:
            continue
        phi = (p - 1) * (q - 1)
        if math.gcd(e, phi) != 1:
            continue
        d = pow(e, -1, phi)
        break
    if p < q:
        p, q = q, p
    ints = {'n': n, 'e': e, 'd': d, 'p': p, 'q': q, 'dp': d % (p - 1), 'dq': d % (q - 1), 'qi': pow(q, -1, p)}
    jwk = {k: b64u(v.to_bytes((v.bit_length() + 7) // 8, 'big')) for k, v in ints.items()}
    jwk['kty'] = 'RSA'
    return jwk


def _int(s: str) -> int:
    return int.from_bytes(b64u_dec(s), 'big')


def public_jwk(jwk: dict) -> dict:
    """The public half only. Open Badges 3.0: the published key MUST NOT contain d."""
    pub = {'kty': 'RSA', 'n': jwk['n'], 'e': jwk['e']}
    pub['kid'] = jwk_thumbprint(pub)
    pub['alg'] = 'RS256'; pub['use'] = 'sig'
    return pub


def jwk_thumbprint(pub: dict) -> str:
    """RFC 7638 thumbprint, used as the key id."""
    return b64u(hashlib.sha256(json.dumps({'e': pub['e'], 'kty': 'RSA', 'n': pub['n']}, separators=(',', ':')).encode()).digest())


_SHA256_PREFIX = bytes.fromhex('3031300d060960864801650304020105000420')  # DigestInfo for SHA-256 (RFC 8017)


def rs256_sign(jwk: dict, msg: bytes) -> bytes:
    n, d = _int(jwk['n']), _int(jwk['d'])
    k = (n.bit_length() + 7) // 8
    t = _SHA256_PREFIX + hashlib.sha256(msg).digest()
    em = b'\x00\x01' + b'\xff' * (k - len(t) - 3) + b'\x00' + t
    m = int.from_bytes(em, 'big')
    if 'p' in jwk:  # Chinese remainder theorem: about four times faster
        p, q, dp, dq, qi = (_int(jwk[x]) for x in ('p', 'q', 'dp', 'dq', 'qi'))
        m1, m2 = pow(m, dp, p), pow(m, dq, q)
        s = (m2 + q * ((qi * (m1 - m2)) % p))
    else:
        s = pow(m, d, n)
    if pow(s, _int(jwk['e']), n) != m:  # never release a faulty signature
        raise RuntimeError('signature self-check failed')
    return s.to_bytes(k, 'big')


def rs256_verify(pub: dict, msg: bytes, sig: bytes) -> bool:
    n, e = _int(pub['n']), _int(pub['e'])
    k = (n.bit_length() + 7) // 8
    if len(sig) != k:
        return False
    em = pow(int.from_bytes(sig, 'big'), e, n).to_bytes(k, 'big')
    t = _SHA256_PREFIX + hashlib.sha256(msg).digest()
    return em == b'\x00\x01' + b'\xff' * (k - len(t) - 3) + b'\x00' + t


def jwt_sign(jwk: dict, payload: dict, kid: str) -> str:
    header = {'alg': 'RS256', 'typ': 'JWT', 'kid': kid}
    signing_input = (b64u(json.dumps(header, separators=(',', ':')).encode()) + '.' +
                     b64u(json.dumps(payload, separators=(',', ':'), ensure_ascii=False).encode()))
    return signing_input + '.' + b64u(rs256_sign(jwk, signing_input.encode()))


def jwt_verify(pub: dict, token: str):
    """Returns the payload if the signature is good, else None."""
    try:
        h, p, s = token.split('.')
        if json.loads(b64u_dec(h)).get('alg') != 'RS256':
            return None
        if not rs256_verify(pub, (h + '.' + p).encode(), b64u_dec(s)):
            return None
        return json.loads(b64u_dec(p))
    except Exception:
        return None


# ---------- Bitstring Status List v1.0 ----------
STATUS_BITS = 131072  # the specification's minimum list length (16 KB), so one revocation says little about who


def encode_status_list(revoked_indexes) -> str:
    bits = bytearray(STATUS_BITS // 8)
    for i in revoked_indexes:
        bits[i // 8] |= 0x80 >> (i % 8)  # bit 0 is the left-most bit of the first byte
    return 'u' + b64u(gzip.compress(bytes(bits), mtime=0))  # multibase base64url, no padding


def status_bit(encoded: str, i: int) -> int:
    raw = gzip.decompress(b64u_dec(encoded[1:]))
    return (raw[i // 8] >> (7 - i % 8)) & 1
