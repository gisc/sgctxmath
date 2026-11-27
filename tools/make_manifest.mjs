// Writes server/manifest.json: every valid topic id and question id, so the server can reject made-up results.
import { TOPICS } from '../js/content/index.js';
import { writeFileSync, readFileSync } from 'node:fs';
const m = Object.fromEntries(Object.entries(TOPICS).map(([id, t]) => [id, t.practice.map(q => q.id)]));
const out = JSON.stringify(m, null, 0) + '\n';
const path = new URL('../server/manifest.json', import.meta.url);
if (process.argv.includes('--check')) {
  let cur = ''; try { cur = readFileSync(path, 'utf8'); } catch { /* missing */ }
  if (cur !== out) { console.error('server/manifest.json is out of date: run node tools/make_manifest.mjs'); process.exit(1); }
  console.log('manifest ok');
} else { writeFileSync(path, out); console.log('manifest written'); }
