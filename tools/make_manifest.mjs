// Writes server/manifest.json: for every topic its section (pri or sec) and every valid scored question id,
// so the server can reject made-up results and results from the other section.
import { TOPICS } from '../js/content/index.js';
import { TOPIC_TRACK } from '../js/courses.js';
import { scoredQs } from '../js/store.js';
import { writeFileSync, readFileSync } from 'node:fs';
const m = Object.fromEntries(Object.entries(TOPICS).map(([id, t]) => {
  if (!TOPIC_TRACK[id]) throw new Error('topic ' + id + ' is not in any level of js/courses.js');
  return [id, { t: TOPIC_TRACK[id], q: scoredQs(t).map(q => q.id) }];
}));
const out = JSON.stringify(m, null, 0) + '\n';
const path = new URL('../server/manifest.json', import.meta.url);
if (process.argv.includes('--check')) {
  let cur = ''; try { cur = readFileSync(path, 'utf8'); } catch { /* missing */ }
  if (cur !== out) { console.error('server/manifest.json is out of date: run node tools/make_manifest.mjs'); process.exit(1); }
  console.log('manifest ok');
} else { writeFileSync(path, out); console.log('manifest written'); }
