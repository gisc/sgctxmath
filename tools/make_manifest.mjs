// Writes server/manifest.json: for every topic its section (pri or sec) and every valid scored question id,
// so the server can reject made-up results and results from the other section. Primary topics add
// their thinking habits (h) and question difficulties (l), used by server/habits.py.
import { TOPICS } from '../js/content/index.js';
import { TOPIC_TRACK } from '../js/courses.js';
import { scoredQs } from '../js/store.js';
import { TOPIC_HABITS, HABITS } from '../js/habits.js';
import { writeFileSync, readFileSync } from 'node:fs';
const m = Object.fromEntries(Object.entries(TOPICS).map(([id, t]) => {
  if (!TOPIC_TRACK[id]) throw new Error('topic ' + id + ' is not in any level of js/courses.js');
  const e = { t: TOPIC_TRACK[id], q: scoredQs(t).map(q => q.id) };
  // Primary topics also carry their thinking habits and each question's difficulty (1 to 3), for the habit evidence rules.
  if (TOPIC_HABITS[id]) { e.h = TOPIC_HABITS[id]; e.l = scoredQs(t).map(q => q.level || 1); }
  return [id, e];
}));
const files = [
  ['../server/manifest.json', JSON.stringify(m, null, 0) + '\n'],
  ['../server/habits.json', JSON.stringify(HABITS, null, 1) + '\n'],  // names and descriptions for the badges
];
let stale = false;
for (const [rel, out] of files) {
  const path = new URL(rel, import.meta.url);
  if (process.argv.includes('--check')) {
    let cur = ''; try { cur = readFileSync(path, 'utf8'); } catch { /* missing */ }
    if (cur !== out) { console.error(rel.slice(3) + ' is out of date: run node tools/make_manifest.mjs'); stale = true; }
  } else writeFileSync(path, out);
}
if (stale) process.exit(1);
console.log(process.argv.includes('--check') ? 'manifest ok' : 'manifest written');
