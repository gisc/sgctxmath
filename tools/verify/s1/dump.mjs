// Dump every S1 answer key as JSON so the Python verifiers can check them.
import { TOPICS } from '../../../js/content/s1/index.js';
const out = {};
for (const [tid, t] of Object.entries(TOPICS)) {
  for (const q of [...(t.types || []).flatMap(x => x.practice || []), ...(t.practice || [])]) {
    out[`${tid}/${q.id}`] = q.type === 'blanks' ? q.blanks.map(b => b.answer) : q.type === 'mcq' ? q.answer : q.type === 'compare' ? q.pairs.map(p => p[2]) : null;
  }
}
console.log(JSON.stringify(out));
