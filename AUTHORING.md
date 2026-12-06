# Authoring guide: SG Maths Thinkers

Read this whole file before writing a unit. **`js/content/unit1.js` is the gold standard.** Read it fully and match its depth, tone, structure and polish.

## 1. What we are building
An interactive, self-checking web version of a P4 maths-thinking course for Singapore pupils (age 9–10).
- The topic list comes from a copyrighted maths-thinking workbook. **Do not translate or copy its text, questions, numbers, stories or pictures.** Use its pages (kept outside this repository) only to understand **which skills and problem types** each topic covers and how hard they get. Then write **your own** explanations, stories and questions with **different numbers and situations**, set in Singapore.
- Maths Story pages must be **original Singapore stories** too (the owner's decision): Sports Day relay plan (S1), counting the NDP contingent (S2), and HDB addresses like #05-12 as "two numbers, one place" (S3). Do not retell foreign history or legends.

## 2. Files you may touch
(Your lead tells you which file is yours, e.g. `unit4b.js`. Use that file name for the verify script too: `tools/verify/unit4b.py`.)
- **Only** your own `js/content/unitN.js` (it currently exports `{}`) and your own verification script `tools/verify/unitN.py`.
- Do **not** edit `js/art.js`, `js/engine.js`, `js/app.js`, `css/style.css`, `js/content/catalog.js`, `index.js` or other units. Other authors are working in parallel. Unit-specific SVG helpers go **inside your unit file** (build on the exports of `js/art.js`).
- Do **not** run git commands (no commit/push). The lead integrates.
- If you truly need an engine or CSS change, don't make it. Describe it in your final report and use a workaround.

## 3. Topic object (see unit1.js)
```js
const t05 = {
  id: 't05',                // must match catalog.js
  title: '…',               // may refine the catalog title, keep it short and child-friendly
  intro: '…',               // 1–2 sentences, inviting
  skills: ['…','…','…'],    // 3 chips
  img: { src: 'img/p4/t05-banner.webp', alt: '…' },  // AI banner (all levels now)
  art: () => svg(...),      // SVG banner: fallback only when there is no img (~360×220 viewBox)
  explore: {
    setup: '…',             // the situation
    art: () => svg(...),    // a DIFFERENT scene from the banner (~340×300 viewBox)
    steps: [ { who: 'leo'|'weiming'|'aisyah'|'arjun'|'chloe', mood?: 'happy'|'think'|'teach', text: '…', art?: () => html/svg }, … ]  // 4–7 steps, a dialogue that teaches
  },
  keys: [ {title, text} ×4 ],   // exactly 4 "Remember" cards
  practice: [ … 7–9 questions … ],
  adult: '…',               // notes for parents/teachers: syllabus link (within P4 / P5–6 / enrichment), common mistakes, a tip
};
export default { t05, t06 };    // export every topic of your unit by id
```
Topic ids come from `js/content/catalog.js` (e.g. Unit 3 = t07, t08, L2; Unit 4 = t09–t13, S1; Unit 6 = t16–t19, S2; Unit 8 = t21, t22, S3; Unit 13 = CZ).

## 4. Question types (engine.js)
Every question has `id` ('a','b',… unique within the topic), `level` 1–3, `prompt`, `hint`, `solution` (string or array of steps), and optionally `art` (an SVG string, **not** a function) and `explain`.
- `mcq`: `options: [...]`, `answer: 2` (single) or `answer: [0,3]` (choose all). Options may contain HTML/markup. Make distractors **plausible**: each should be a typical mistake.
- `compare`: `pairs: [[left, right, '<'|'='|'>'], …]`
- `blanks`: `template` with `{0}` input, `{f:0,1}` fraction (numerator, denominator), `{m:0,1,2}` mixed number; `blanks: [{answer, size?:'sm', kind?:'text', label?}]`. Number answers accept equivalent typed forms (0.5 = 1/2), but a typed fraction must be in its **simplest form** (10/24 is rejected with a "simplify" nudge). Store fraction answers in simplest form. `answer` may be an array of acceptable values. Use `kind:'text'` only for short words/letters (case-insensitive, spaces ignored).
- The checker needs **one unambiguous answer**. Avoid open-ended questions, or questions where several answers are correct but only one is accepted. If several are correct, list them all in `answer: [..]`, or rephrase (e.g. "the smallest possible…").

Markup in any text: `[[f:3/4]]` fraction · `[[m:2 1/3]]` mixed number · `[[r:0.1(6)]]` recurring decimal · `**bold**` · plain HTML (`<b>`, `<i>`, tables with `class="tbl"`, `<span class="hl">` highlight). Inside `[[f:..]]` do not put HTML containing `/`. Use `frac(a,b)` from `../format.js` instead.

## 5. Quality bar (non-negotiable)
**Maths accuracy**
- Every answer must be correct. Write `tools/verify/unitN.py`, which **independently recomputes** every numeric answer (brute force or simulation where possible: digit puzzles by search, pigeonhole and Venn by formula plus a check, scheduling by enumeration). Print each question id with the computed and the stored answer. All must match.
- Check that every puzzle has a **unique** solution (search all possibilities).
- Run `node tests.mjs` (all answer keys must pass the site's own checker).
- Units, money (`$12.50`), time (24-h or a.m./p.m. used consistently) and measurement must be realistic.

**Pedagogy**
- Explore: a short story dialogue that **builds** the idea (problem → attempt → insight → method → check). Use worked visuals: bar models, tables, number lines, diagrams.
- Practice difficulty: about 3 × ★, 3 × ★★, 2–3 × ★★★. Start gentle, end with a genuine challenge.
- Hints nudge without giving the answer. Solutions are clear numbered steps that a 10-year-old can follow, ending with the answer in **bold**.
- Use Singapore methods and terms: **model drawing / bar model**, **supposition method**, **working backwards**, **remainder**, "units and parts".
- Mark honestly in `adult` whether the topic is within the P4 MOE syllabus or enrichment (P5/P6/olympiad style).

**Singapore localisation**
- British spelling (colour, metre, litre, practise as a verb, centre). Money in $ and cents. Metric units.
- Contexts: HDB estates, void decks, hawker centres, kopitiam, MRT/LRT/buses, Sentosa, Gardens by the Bay, East Coast Park, Botanic Gardens, Jurong Bird Park/zoo, community centres, CCAs, school canteen, Racial Harmony Day, Hari Raya, Deepavali, Chinese New Year, Christmas, National Day, NDP. Food: chicken rice, prata, nasi lemak, satay, kaya toast, laksa, kueh, curry puffs, ice kachang, teh/kopi.
- Names: a diverse Singaporean mix (Chinese, Malay, Indian, Eurasian), e.g. Mei Ling, Hafiz, Priya, Ravi, Siti, Jun Jie, Nurul, Kumar, Daniel, Farah, Mdm Lim, Mr Rahman, Mrs Pillai, Uncle Tan. The recurring cast: **Leo** (red-and-white lion-cub mascot, the teacher voice), **Wei Ming**, **Aisyah** (wears a tudung), **Arjun**, **Chloe**.
- Keep it warm and inclusive. Light Singlish ("Shiok!", "Can lah!") is fine in dialogue but rare.

**Singapore adaptation checklist (the user's top priority; check every topic before reporting)**
- [ ] The explore story and the banner/explore art are set somewhere recognisably Singaporean.
- [ ] At least 6 of the 7–9 practice questions have a Singapore setting (place, food, transport, school life, festival or national event). Bare-number drills only where the skill is pure technique.
- [ ] Names cover a diverse Singaporean mix across the topic (not all one ethnicity); titles like Mdm/Mr/Uncle/Auntie are used naturally.
- [ ] Money is in $/cents at realistic Singapore prices. Units are metric. Spelling is British.
- [ ] Nothing reads as translated from another country (no yuan/jin/li, no mainland place names, no foreign school customs) (this applies to Maths Story pages too).
- [ ] The adult notes link to the Singapore MOE syllabus (P4 / P5–P6 / enrichment) and use SG terms (model drawing, units and parts, supposition).

**Visual quality**
- Every topic needs a **unique banner** and a **different explore scene**, plus question diagrams wherever a picture helps (geometry **must** have accurate diagrams drawn to match the numbers: angles look like their size, lengths in proportion).
- Use `js/art.js` exports: `svg, leo, leoFace, kid(key,{x,y,s,mood,pose:'stand'|'wave'|'cheer'|'think',flip}), kidFace, cloud, tree, hdb, mrt, heroScene, fractionCircle(s), prata, cup, bottle, matchSquares, matchPattern, bars (bar models), balance, kopi, kayaToast, eggs, mysteryBox, KUEH, kuehBox, table, puddle, ink, stroke`. Build new unit-specific helpers inside your unit file in the **same style**: flat colours, `stroke="#23304a" stroke-width="3"`, rounded joins, palette teal `#0f9d94`, coral `#ff6b5b`, sun `#ffc94a`, grape `#7b61ff`, leaf `#3dbb6b`, sky `#4aa8ff`. Text in SVG: `font-family="Baloo 2, sans-serif"` (headings) or `Nunito, sans-serif`, weight 800.
- Kids are about 150 units tall at s=1 (head centre at y=0, feet at about y=115). Leo is similar.
- SVG `viewBox` is required. For question diagrams add `style="max-width:NNNpx"` so small diagrams are not blown up (pass it as the 4th arg of `svg()`).

## 6. Workflow (take your time, quality over speed)
1. Read `AUTHORING.md` and `js/content/unit1.js` in full. Skim `js/art.js` and `js/engine.js`.
2. Look at the book pages for your topics (Read the jpgs) **only to understand the skills and the difficulty ladder**. Then close them and design your own.
3. Plan each topic: the key idea, the explore story, 4 keys, and a question list with answers. Solve every question yourself.
4. Write `unitN.js`. Write `tools/verify/unitN.py` and run it. Run `node tests.mjs`.
5. Render: a server is already running on port 8765 at the repo root (if `curl -s localhost:8765 >/dev/null` fails, start `nohup python3 -m http.server 8765 &`). Run `python3 tools/pages.py <ids> 1100 1 uN_` and also at width 390 (scale 2) for mobile. Use `python3 tools/crop.py` to split tall screenshots, and **Read the images**. Check every illustration, diagram, fraction and table. Fix anything ugly, overlapping, cut off or mismatched with the numbers.
6. Click through at least two questions per topic with Playwright (wrong answer → hint, wrong again → solution; right answer → praise) to make sure the template inputs work.
7. Final self-review: re-read every prompt, hint and solution for typos, ambiguity, spelling and maths. Then report back.

## 7. Final report (your last message)
Topic ids done, number of questions, a one-line summary per topic, the verify output summary, any requested engine/CSS changes, and anything you're unsure about.

## Primary 4 illustrations (synced from sgctmath, 2026-12-06)
P4 now matches the other levels: each topic has an AI `img` banner and `explore.img` scene in `img/p4/` (plus `img/p4/hero.webp`). Banner `art()` code is kept as a fallback. Explore SVGs that carry maths (menus, prices, number cards, diagrams) still show next to the story as `explore.art`; purely decorative scenes were renamed `explore.svgArt` and no longer render. The old SVG renders are backed up in gisc/sgctmath under `img/p4/svg-backup/`.

## Engaging Sec pages (pilot on Sec 1 Topic 13, synced from sgctmath)
Topic 13 (`js/content/s1/ch3b.js`) pilots three ideas. Other Sec pages can adopt them one topic at a time; nothing changes for a page that leaves the new fields out.
- **Opening puzzle (`hook`):** a real decision a 13–15-year-old might face (class T-shirt quotes, pocket money, EZ-Link student fares, NAPFA, CCA, games), never adult-only settings such as carpark fees. Fields: `kicker`, `title`, `story`, optional `cards` (quotes or facts shown as cards) and `talk` (cast lines that disagree), then `try`, `explorer`, `build` (expressions the pupil types, checked live with `kind: 'expr'`), `decide` (a normal question, not counted in the stars) and `wrap` (cast lines; show R3ICH values through what they do).
- **Try it first (`master.try`):** `{ template, blanks, hint? | nudge?(values) }`. The worked steps stay hidden until the pupil checks an attempt or presses "I've had a go, show me"; two wrong tries open them anyway. A `nudge` function should say which way to adjust (more/fewer, higher/lower), never the answer. Attempts are not scored.
- **Explorers (`type.explorer`, `hook.explorer`):** `{ title, intro, slider: { min, max, step, value, label, unit }, view: x => ({ svg, readout, note }) }` using `lineGraph`, `track` and `fillBar` from `js/explorer.js`. Graphs can be dragged as well as slid. Use `note` to mark the moment worth noticing (the crossing, the catch-up), and pick numbers so that moment lands on a slider step.
- **Checks:** `tests.mjs` checks every `try` and `hook` answer; `tools/verify/s1/dump.mjs` exports them as `<topic>/tryN`, `<topic>/hook-try` and `<topic>/hook`, so add them to the chapter's verify script.

## 15. 21st Century Competencies in Sec pages (added 2026-12-06)
Gi asked that Sec 1–3 build in MOE's 21st Century Competencies framework (https://www.moe.gov.sg/education-in-sg/21st-century-competencies): core values (R3ICH) at the centre, social-emotional competencies, and the three emerging competencies: **critical, adaptive and inventive thinking**; **communication, collaboration and information skills**; **civic, global and cross-cultural literacy**. Build them in through the tasks themselves, never as a lecture or a moral.
- **The `think` label.** Any practice question may set `think` to one of the keys of `THINK` in `js/engine.js`. It shows as a small chip above the prompt. Use it only where the task really asks for that kind of thinking.

  | `think` | Chip | 21CC strand | Typical task |
  |---|---|---|---|
  | `error` | 🔍 Spot the error | Critical thinking | A cast member's working with one slip: find the line, or give the correct answer |
  | `explain` | 💬 Explain your thinking | Communication | A `proof` self-check (counterexample, "why does this always work?"), or an MCQ of reasons |
  | `compare` | ⚖️ Compare methods | Adaptive thinking | Two or more methods or formulas: which are right, which is quicker and why |
  | `data` | 📊 Read the data | Information skills | A table or record to read and question (signed changes, sales records, data plans, binary) |
  | `team` | 🤝 Work it out together | Collaboration | Each person holds part of the answer or does part of the job; combine them |
  | `world` | 🌏 Around the world | Global and cross-cultural literacy | Partner schools abroad, time zones, exchange rates, grid cities elsewhere |
  | `create` | 💡 Invent your own | Inventive thinking | Design an operation, equation or pattern with a given property, then test it |
  | `check` | ✅ Does it make sense? | Critical thinking | Is the answer sensible in context: round up for buses or fencing, test a pattern, distrust an impossible record |

- **How many.** At least **2 per topic**, ids `w1` and `w2`, in the Topic Practice, usually ★★. Spread the labels across a chapter so that every strand appears; don't give every topic the same pair.
- **Still checkable.** Each task is a normal `mcq`, `blanks` or `proof` item with one unambiguous answer (or a self-check checklist), a hint and a solution, and goes into the chapter's verify script. Open-ended "explain" and "invent" tasks use `type: 'proof'` with a 3-point `checklist`.
- **Values through actions.** Let the cast show R3ICH in what they do: Arjun owns up to a copying mistake, Chloe posts the class-fund receipt, the class rechecks a receipt instead of rounding an impossible answer, a beach clean-up, a Teachers' Day gift, a community garden for the residents' committee. Never add a closing moral.
- **Age 13–15.** Contexts teenagers live: NAPFA, CCAs (Robotics, Infocomm, Art, Enterprise Club), phone data plans, screen time, games, class funds, learning journeys, partner schools, family trips across the Causeway. No adult-only settings.
- **Teachers' notes.** End `adult` with `<b>21st Century Competencies.</b>` and one sentence naming the strands the page's tasks build.
- **Sec 1** retrofits them from `js/content/s1/think.js` (merged in `s1/index.js`; checks in `tools/verify/s1/think21.py`). **Sec 2 and Sec 3** write them inline in each topic's `practice` and `adult`, together with the §14 features (opening puzzle, try-first, explorers), which already practise the same competencies.
