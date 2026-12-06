// Verifies every practice question: answer keys parse, MCQ indexes valid, compare symbols valid,
// and the stored answers pass the same checker the site uses.
import { TOPICS } from './js/content/index.js';
import { checkQuestion, checkBlank, answerText, THINK } from './js/engine.js';
let n = 0, bad = 0;
const fail = (t, q, m) => { bad++; console.log(`FAIL ${t}/${q.id}: ${m}`); };
for (const [tid, t] of Object.entries(TOPICS)) {
  const ids = new Set();
  const all = [...(t.types || []).flatMap(x => x.practice || []), ...(t.practice || [])];
  if (t.types) for (const ty of t.types) { const m = ty.master; if (!m || !m.prompt || !m.steps?.length) console.log(`FAIL ${tid}: type "${ty.title}" has no worked master problem`), bad++; }
  for (const q of all) {
    n++;
    if (ids.has(q.id)) fail(tid, q, 'duplicate id'); ids.add(q.id);
    if (q.think !== undefined && !THINK[q.think]) fail(tid, q, 'unknown think label ' + q.think);
    if (!q.hint) fail(tid, q, 'no hint'); if (!q.solution) fail(tid, q, 'no solution');
    if (q.type === 'mcq') {
      const ans = [].concat(q.answer);
      if (ans.some(a => a < 0 || a >= q.options.length)) fail(tid, q, 'answer index out of range');
      if (!checkQuestion(q, ans)) fail(tid, q, 'own answer fails');
      if (new Set(q.options).size !== q.options.length) fail(tid, q, 'duplicate options');
    } else if (q.type === 'compare') {
      if (q.pairs.some(p => !['<', '=', '>'].includes(p[2]))) fail(tid, q, 'bad symbol');
      if (!checkQuestion(q, q.pairs.map(p => p[2]))) fail(tid, q, 'own answer fails');
    } else if (q.type === 'blanks') {
      const slots = new Set([...q.template.matchAll(/\{(?:[mf]:)?([\d,]+)\}/g)].flatMap(m => m[1].split(',').map(Number)));
      if (slots.size !== q.blanks.length) fail(tid, q, `template has ${slots.size} slots, ${q.blanks.length} blanks`);
      if (!checkQuestion(q, q.blanks.map(b => answerText(b)))) fail(tid, q, 'own answer fails');
    } else if (q.type === 'proof') {
      if (!q.checklist || q.checklist.length < 2) fail(tid, q, 'proof needs a checklist');
    } else fail(tid, q, 'unknown type ' + q.type);
  }
}
// Pilot features: try-first answers, the opening puzzle, and its expression checks.
for (const [tid, t] of Object.entries(TOPICS)) {
  const tries = (t.types || []).map((ty, k) => [`try${k + 1}`, ty.master?.try]).filter(x => x[1]);
  if (t.hook) {
    tries.push(['hook-try', t.hook.try]);
    for (const r of t.hook.build?.rows || []) { n++; if (!checkBlank({ kind: 'expr', answer: r.answer }, r.show || r.answer)) { bad++; console.log(`FAIL ${tid}/hook build: ${r.answer}`); } }
    const q = t.hook.decide;
    if (q) { n++; if (!q.hint || !q.solution) fail(tid, q, 'hook question needs hint and solution'); if (!checkQuestion(q, q.type === 'mcq' ? [].concat(q.answer) : q.blanks.map(b => answerText(b)))) fail(tid, q, 'own answer fails'); }
  }
  for (const [name, spec] of tries) {
    n++;
    const slots = new Set([...spec.template.matchAll(/\{(?:[mf]:)?([\d,]+)\}/g)].flatMap(m => m[1].split(',').map(Number)));
    if (slots.size !== spec.blanks.length) { bad++; console.log(`FAIL ${tid}/${name}: template slots`); }
    if (!spec.blanks.every(b => checkBlank(b, answerText(b)))) { bad++; console.log(`FAIL ${tid}/${name}: own answer fails`); }
    if (spec.nudge && typeof spec.nudge(spec.blanks.map(() => '1')) !== 'string') { bad++; console.log(`FAIL ${tid}/${name}: nudge`); }
  }
}
// parser sanity
const pc = [[{ answer: 0.625 }, '.625', true], [{ answer: 0.625 }, '5/8', true], [{ answer: 2.75 }, '2 3/4', true], [{ answer: 30 }, '30 cm', true], [{ answer: 30 }, '$30', true], [{ answer: 30 }, '3O', false], [{ answer: 7 }, '', false], [{ answer: -5 }, '-5', true], [{ answer: -5 }, '−5', true], [{ answer: -5 }, '5', false], [{ answer: -1.75 }, '-1 3/4', true], [{ answer: -0.75 }, '-3/4', true]];
pc.push([{ kind: 'set', answer: [3, 5] }, '5 or 3', true], [{ kind: 'set', answer: [3, 5] }, '3', false], [{ kind: 'set', answer: [-0.5, 4] }, 'x=-1/2, x=4', true],
  [{ kind: 'pair', answer: [2, -1] }, '(2, −1)', true], [{ kind: 'pair', answer: [2, -1] }, '(-1, 2)', false],
  [{ kind: 'ineq', answer: 'm<2' }, '2>m', true], [{ kind: 'ineq', answer: 'm<2' }, 'm<=2', false], [{ kind: 'ineq', answer: '-1<=x<3' }, '-1 ≤ x < 3', true],
  [{ kind: 'expr', answer: '3x-4' }, '-(4-3x)', true], [{ kind: 'expr', answer: '3x-4', simplified: true }, '-(4-3x)', false], [{ kind: 'expr', answer: '3x-4' }, '3x+4', false]);
for (const [b, v, exp] of pc) if (checkBlank(b, v) !== exp) { bad++; console.log('PARSER FAIL', b, v); }
console.log(`${n} questions checked, ${bad} problems`);

// Course map: every topic in every catalog has content, every topic with content is in a catalog, ids are unique,
// and every page carries a level label and a 'good to know first' line.
import { COURSES, ALL_TOPICS, TOPIC_TRACK } from './js/courses.js';
import { TOPIC_INFO } from './js/levels.js';
const seen = new Set();
for (const t of ALL_TOPICS) {
  if (seen.has(t.id)) { bad++; console.log('FAIL duplicate topic id in catalogs: ' + t.id); } seen.add(t.id);
  if (!TOPICS[t.id]) { bad++; console.log('FAIL catalog topic has no content: ' + t.id); }
  const i = TOPIC_INFO[t.id];
  if (!i || !['core', 'stretch', 'challenge'].includes(i.level) || !i.needs) { bad++; console.log('FAIL missing level label or prerequisites: ' + t.id); }
}
for (const id of Object.keys(TOPICS)) if (!seen.has(id)) { bad++; console.log('FAIL content not in any catalog: ' + id); }
for (const id of Object.keys(TOPIC_INFO)) if (!TOPICS[id]) { bad++; console.log('FAIL level label for unknown topic: ' + id); }
for (const L of COURSES) if (!['pri', 'sec'].includes(L.track)) { bad++; console.log('FAIL level without a section: ' + L.key); }
// Existing P4 ids are unchanged; every other level's ids carry its prefix.
for (const t of ALL_TOPICS) {
  const L = COURSES.find(c => c.key === t.level);
  if (t.level !== 'p4' && !t.id.startsWith(t.level)) { bad++; console.log('FAIL id without level prefix: ' + t.id); }
  if (t.level === 'p4' && /^(p[1-6]|s[1-3])t?\d/.test(t.id)) { bad++; console.log('FAIL P4 id looks prefixed: ' + t.id); }
}
// Thinking habits: every Primary page has one or two habits from the fixed list, and no Secondary page has any yet.
import { HABITS, TOPIC_HABITS } from './js/habits.js';
for (const t of ALL_TOPICS) {
  const h = TOPIC_HABITS[t.id];
  if (t.track === 'pri' && (!h || !h.length || h.length > 2 || h.some(x => !HABITS[x]) || new Set(h).size !== h.length)) { bad++; console.log('FAIL thinking habits for ' + t.id + ': ' + JSON.stringify(h)); }
  if (t.track !== 'pri' && h) { bad++; console.log('FAIL habits on a non-Primary page: ' + t.id); }
}
// Framing: nothing in visible text names China or Chinese history. (Chinese New Year is a Singapore festival and is allowed.)
import { readdirSync, readFileSync, statSync } from 'node:fs';
const walk = d => readdirSync(d).flatMap(f => { const p = d + '/' + f; return statSync(p).isDirectory() ? walk(p) : [p]; });
const banned = /\b(China|Chinese(?! New Year)|dynasty|Suanjing|Sunzi|Qiujian|Nine Chapters|Lo Shu|gou-gu)\b/i;
for (const f of [...walk('js/content'), ...walk('js').filter(p => !p.includes('/content/') && !p.includes('bundle')), 'index.html', 'login.html', 'README.md']) {
  if (!/\.(js|html|md)$/.test(f)) continue;
  readFileSync(f, 'utf8').split('\n').forEach((l, n) => { if (banned.test(l)) { bad++; console.log(`FAIL framing ${f}:${n + 1}: ${l.match(banned)[0]}`); } });
}
console.log(`${ALL_TOPICS.length} pages in ${COURSES.length} levels, ${bad} problems in total`);
process.exit(bad ? 1 : 0);
