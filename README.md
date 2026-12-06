# SG Maths Thinkers · maths-thinking enrichment, Primary 1 to Secondary 1

Interactive maths-thinking practice for curious learners from Primary 1 to Secondary 1 in Singapore, with hints, worked solutions, topic levels (Core, Stretch, Challenge), and optional Google sign-in so a teacher can follow progress.

- 🔍 **Let's Explore**: worked examples revealed one step at a time
- 💡 **Remember**: the key ideas in a few sentences
- ✏️ **Practise**: questions rated ★ to ★★★. A wrong try gives a hint without marking individual answers; a third wrong try shows the worked solution. Results are kept as *on your own*, *with help* or *solution seen*
- ⭐ **Stars** per topic. Signed out: saved only in the browser. Signed in: saved to the class server

Questions and stories are **original** and set in everyday Singapore life (kopitiam, prata shop, MRT, HDB estates). Scene illustrations at every level (P1 to P6 and Sec 1) are AI-generated; Leo the mascot and all maths diagrams are hand-coded SVG. Topics run from easier to harder ideas.

## Sign-in, class list and teacher dashboard
`server/server.py` (Python standard library + SQLite) serves the site and a small API.

- Sign-in is Google Identity Services. The server verifies the Google token (audience, issuer, expiry, verified e-mail) and then checks the **class list**. Not on the list: no session, and in preview mode (`REQUIRE_LOGIN=1`) no lesson content either.
- Admins (`ADMIN_EMAILS`) see a dashboard of all students and manage the class list. Students (`STUDENT_EMAILS` seeds, then added by an admin) see only their own progress.
- Stored per student: e-mail, Google name, per-question result (`first`/`later`/`shown`, wrong tries, hint flag) and last-active time. Students can delete their own saved data; admins can remove a student and delete their data.
- **Limit:** answers are checked in the browser, so results are progress reporting, not a tamper-proof assessment. The server rejects unknown questions and inconsistent results, never lowers a better result, and computes stars itself, but a determined student could still fake a result.

```
GOOGLE_CLIENT_ID=... ADMIN_EMAILS=teacher@example.com STUDENT_EMAILS=kid@example.com \
DATA_DIR=./data REQUIRE_LOGIN=0 python3 server/server.py     # http://localhost:8000
tools/run_checks.sh                                          # answer keys, verify scripts, access-control tests
node tools/make_manifest.mjs                                 # after adding or renaming questions
```
Without the server (for example on GitHub Pages) the site still works; progress stays in the browser and sign-in is hidden.

## Thinking habits, learning record and badges (Primary 1 to 6)
Badges here describe **how** a pupil learns (process and enduring habits), not how much they got right.

- **Thinking habits.** Every P1–P6 topic carries one or two of ten habits (Spot the pattern, Draw it out, Work backwards, List every case, Suppose and adjust, See it another way, Name the unknown, Reason step by step, Think about the extremes, Model real life): `js/habits.js`, checked by `tests.mjs`, copied into `server/manifest.json` and `server/habits.json`.
- **Learning record.** For signed-in pupils the app sends each `hint`, `wrong` try, worked solution (`show`), retry (`again`) and solve (`right`) to `POST /api/events`. The server stamps the time and appends it to an **append-only, hash-chained** log per pupil (`server/proof.py`). A solve sent as "on your own" is stored as "with help" if the log shows help or a wrong try since the last solve. Signed-out use logs nothing; Secondary is not logged yet.
- **Evidence rules.** `server/habit_rules.json` (versioned; its SHA-256 goes into every badge and it is public at `/rules/habits.json`) defines six process badges (Keeps going, Thinks it through, Learns from help, Tries again, Steady practice, Many ways of thinking) and one badge per habit. `server/habits.py` evaluates them. Pupils see their progress at `#/habits`; teachers see it on each student's page.
- **Badges.** A teacher awards a badge only when its rule is met (the server re-checks). The server signs an **Open Badges 3.0** `OpenBadgeCredential` as a VC-JWT with **RS256** (the standard's minimum algorithm), using a key it makes on first start (`DATA_DIR/issuer_key.json`, keep it backed up and private). The badge holds a salted hash of the pupil's e-mail, never the e-mail. Revocation uses a signed **Bitstring Status List** at `/status/1`. The issuer profile, public key and achievements are at `/issuer.json`, `/issuer/key.json` (also `/.well-known/jwks.json`) and `/achievements/<code>.json`. Set `PUBLIC_URL` (and optionally `ISSUER_NAME`) before issuing: it is written into every badge.
- **Daily anchor.** `tools/anchor.py` (cron, once a day) puts each changed log's head into a Merkle tree and timestamps the 32-byte root with **OpenTimestamps** on Bitcoin (`pip install opentimestamps-client`; free, no wallet). Run `tools/anchor.py --upgrade` a few hours later to complete the Bitcoin proofs. Only the root leaves the server.
- **Checking.** `verify.html` is public (also with `REQUIRE_LOGIN=1`). It checks a badge's signature, issuer, dates and revocation in the browser, can match an e-mail to the badge, and checks a pupil's downloaded learning record (`GET /api/me/bundle`): hash chain, pseudonym and Merkle path to each anchored root, with the files for `ots verify`.
- **Deleting data** (by the pupil or a teacher) deletes the log and the salt, so anchored hashes can no longer be tied to the pupil, and revokes their badges.
- **Limit.** Answers are still checked in the browser, so a badge shows practice habits backed by a record that cannot be quietly changed, not an exam result. Thresholds are a first judgement and have not been tested with learners.

```
DATA_DIR=./data PUBLIC_URL=https://maths.example.sg python3 tools/anchor.py            # daily
DATA_DIR=./data PUBLIC_URL=https://maths.example.sg python3 tools/anchor.py --upgrade  # a few hours later
```

## Levels and sections

- Levels: P1 to P6 (Primary section) and S1 (Secondary section; S2 and S3 are shown as "coming later"). The picker is the home page; each level has its own route (`#/p1` ... `#/s1`).
- Topic ids: P4 keeps its original ids (`t01`, `L1`, `CZ` ...) so saved progress is unchanged. Every other level is prefixed (`p1t01`, `s1t01`).
- Each student is assigned to Primary or Secondary. Seed with `STUDENT_EMAILS=a@x.com,b@x.com:sec` (no suffix means Primary); admins change it on the dashboard roster. The server refuses results for topics outside a student's section. Hiding the other section in the page is only a visibility choice, since all content is in one bundle.
- Topics in each level are sequenced Foundations, Building Up, Challenge (S1 keeps its chapter order, which already builds up). Every page has a Core / Stretch / Challenge label and a "good to know first" line (`js/content/info.js`; P4 in `js/levels.js`).
- Add a level: content in `js/content/`, catalog in `js/courses.js`, labels in `info.js`, then `node tools/make_manifest.mjs`.
- Run every check: `sh tools/run_checks.sh` (needs `pip install sympy` for the S1 verifiers).

## Contents
All 14 units are complete: 26 numbered topics (plus a few "Maths in Life" and story pages) and about 280 practice questions. Topics are numbered 1 to 26 in a suggested order from easier to harder ideas. Difficulty varies by strand, so treat the order as a recommended path, not a strict ranking. Saved progress is keyed by stable topic ids, so renumbering never loses it.

| Stage | Units |
|---|---|
| Stage 1 · Foundations | 1 Calculation Power · 2 Number Sense · 3 Seeing Shapes · 4 Draw a Model · 5 Work Backwards · 6 Make a Supposition |
| Stage 2 · Building Up | 7 Decimals and Letters · 8 Logical Thinking · 9 Maths Modelling · 10 Addition Principle · 11 Multiplication Principle |
| Stage 3 · Challenge | 12 Overlapping Groups · 13 Think About the Worst Case · 14 Challenge Zone |

Every unit has an independent verification script in `tools/verify/` that recomputes each answer, by brute force where possible, and checks that each puzzle has exactly one solution.

## Develop
A static site. `index.html` loads `js/app.bundle.js`, a minified bundle of the modules in `js/`; rebuild it after editing sources with `esbuild js/app.js --bundle --format=esm --minify --outfile=js/app.bundle.js`.
```
python3 -m http.server   # then open http://localhost:8000
node tests.mjs           # checks every answer key against the site's own checker
for f in tools/verify/*.py; do python3 $f | tail -1; done   # independent recomputation
```
Content lives in `js/content/unitN.js`. SVG drawings (Leo and the maths diagrams) are in `js/art.js` and the unit files; AI scene illustrations are in `img/<level>/`.

### Question types
- `mcq`: one answer (`answer: 2`) or several (`answer: [0, 2]`)
- `compare`: rows of `[left, right, '<' | '=' | '>']`
- `blanks`: a template with `{0}` input boxes, `{f:0,1}` fraction boxes, and `{m:0,1,2}` mixed-number boxes

Maths markup in text: `[[f:7/4]]` fraction · `[[m:1 3/4]]` mixed number · `[[r:0.1(6)]]` recurring decimal.

## Licence
Code: MIT. Content and illustrations: CC BY-NC-SA 4.0 © ComputingSG.
