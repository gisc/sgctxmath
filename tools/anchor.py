#!/usr/bin/env python3
"""Daily anchor of the learning-process logs (run once a day, e.g. from cron at 23:50 Singapore time).

1. For every pupil whose log has grown since the last anchor, make a leaf from their pseudonym (learner
   commit), their chain head and their event count.
2. Combine the leaves into one Merkle root and keep each pupil's path to it (server/proof.py).
3. Timestamp the root with OpenTimestamps: the free public calendars fold it into a Bitcoin transaction.
   Nothing about any pupil leaves the server: only the 32-byte root does.

  python3 tools/anchor.py            # make today's anchor and stamp it
  python3 tools/anchor.py --upgrade  # a few hours later: swap pending proofs for complete Bitcoin proofs
  python3 tools/anchor.py --no-ots   # make the anchor only (for example with no network)

Stamping uses the OpenTimestamps client:  pip install opentimestamps-client  (it provides the `ots` command).
The stamped file is the 32 raw bytes of the root, so to check a proof anyone can run
  python3 -c "import sys;open('root.bin','wb').write(bytes.fromhex(sys.argv[1]))" <root>
  ots verify -f root.bin root.bin.ots
or drop both files on https://opentimestamps.org.
Uses the same DATA_DIR as the server.
"""
import argparse, json, os, shutil, subprocess, sys, tempfile, time
from contextlib import closing
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'server'))
import server as S  # noqa: E402
import proof as P  # noqa: E402
import habits as HB  # noqa: E402


def ots(args, root_hex, proof=None):
    """Run the `ots` command on a file holding the 32 raw bytes of the root.
    Returns (proof bytes, messages), or (None, the reason) if there is no proof."""
    if not shutil.which('ots'):
        return None, 'the ots command is not installed: pip install opentimestamps-client'
    with tempfile.TemporaryDirectory() as d:
        f = Path(d) / 'root.bin'
        out = Path(d) / 'root.bin.ots'
        f.write_bytes(bytes.fromhex(root_hex))
        if proof:
            out.write_bytes(proof)
        r = subprocess.run(['ots', *args, str(out if proof else f)], capture_output=True, text=True, timeout=120)
        if not out.exists():
            return None, (r.stderr or r.stdout).strip()
        return out.read_bytes(), r.stdout + r.stderr


def make_anchor(stamp=True):
    S.init()
    with closing(S.db()) as c:
        leaves, rows = [], []
        for r in c.execute('SELECT email, MAX(seq) AS seq FROM events GROUP BY email ORDER BY email'):
            last = c.execute('SELECT MAX(seq) FROM anchor_leaves WHERE email=?', (r['email'],)).fetchone()[0] or 0
            if r['seq'] <= last:
                continue  # nothing new since this pupil's last anchor
            head = c.execute('SELECT h FROM events WHERE email=? AND seq=?', (r['email'], r['seq'])).fetchone()['h']
            commit = P.learner_commit(S.learner_salt(c, r['email']), r['email'])
            leaves.append(P.leaf_hash(commit, head, r['seq']))
            rows.append((r['email'], commit, r['seq'], head))
        if not leaves:
            print('nothing new to anchor')
            return None
        root, paths = P.merkle(leaves)
        proof, why = ots(['stamp'], root) if stamp else (None, 'stamping switched off')
        cur = c.execute('INSERT INTO anchors(created_at,root,leaves,rules,ots,ots_state) VALUES(?,?,?,?,?,?)',
                        (int(time.time()), root, len(leaves), HB.RULES_HASH, proof, 'pending' if proof else 'none'))
        aid = cur.lastrowid
        for (email, commit, seq, head), leaf, path in zip(rows, leaves, paths):
            c.execute('INSERT INTO anchor_leaves(anchor_id,email,commit_hash,seq,head,leaf,path) VALUES(?,?,?,?,?,?,?)',
                      (aid, email, commit, seq, head, leaf, json.dumps(path)))
        c.commit()
        print(f'anchor {aid}: {len(leaves)} pupils, root {root}, OpenTimestamps: {"submitted" if proof else "not stamped: " + why.strip().splitlines()[-1]}')
        return aid


def upgrade():
    S.init()
    with closing(S.db()) as c:
        for r in c.execute("SELECT id, root, ots FROM anchors WHERE ots_state='pending'").fetchall():
            new, msg = ots(['upgrade'], r['root'], r['ots'])
            if new and 'complete' in msg.lower():
                c.execute("UPDATE anchors SET ots=?, ots_state='complete' WHERE id=?", (new, r['id']))
                print(f'anchor {r["id"]}: Bitcoin proof complete')
            else:
                print(f'anchor {r["id"]}: still waiting for a Bitcoin block')
        c.commit()


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--upgrade', action='store_true')
    ap.add_argument('--no-ots', action='store_true')
    a = ap.parse_args()
    upgrade() if a.upgrade else make_anchor(stamp=not a.no_ots)
