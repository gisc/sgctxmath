# SG Maths Thinkers · maths-thinking enrichment, Primary 1 to Secondary 1

Interactive maths-thinking practice for curious Primary 4 learners in Singapore, with hints, worked solutions, topic levels (Core, Stretch, Challenge), and optional Google sign-in so a teacher can follow progress.

- 🔍 **Let's Explore**: worked examples revealed one step at a time
- 💡 **Remember**: the key ideas in a few sentences
- ✏️ **Practise**: questions rated ★ to ★★★. A wrong try gives a hint without marking individual answers; a third wrong try shows the worked solution. Results are kept as *on your own*, *with help* or *solution seen*
- ⭐ **Stars** per topic. Signed out: saved only in the browser. Signed in: saved to the class server

Questions, stories and illustrations are **original** and set in everyday Singapore life (kopitiam, prata shop, MRT, HDB estates). The topic sequence is modelled on the contents list of a P4 maths-thinking workbook. No text or images from that book are reproduced.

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
Content lives in `js/content/unitN.js`. Illustrations are hand-coded SVG in `js/art.js`.

### Question types
- `mcq`: one answer (`answer: 2`) or several (`answer: [0, 2]`)
- `compare`: rows of `[left, right, '<' | '=' | '>']`
- `blanks`: a template with `{0}` input boxes, `{f:0,1}` fraction boxes, and `{m:0,1,2}` mixed-number boxes

Maths markup in text: `[[f:7/4]]` fraction · `[[m:1 3/4]]` mixed number · `[[r:0.1(6)]]` recurring decimal.

## Licence
Code: MIT. Content and illustrations: CC BY-NC-SA 4.0 © ComputingSG.
