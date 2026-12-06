// Dump every S1 answer key as JSON so the Python verifiers can check them.
import { TOPICS } from '../../../js/content/s1/index.js';
const out = {};
for (const [tid, t] of Object.entries(TOPICS)) {
  for (const q of [...(t.types || []).flatMap(x => x.practice || []), ...(t.practice || [])]) {
    out[`${tid}/${q.id}`] = q.type === 'blanks' ? q.blanks.map(b => b.answer) : q.type === 'mcq' ? q.answer : q.type === 'compare' ? q.pairs.map(p => p[2]) : null;
  }
  (t.types || []).forEach((ty, k) => { if (ty.master?.try) out[`${tid}/try${k + 1}`] = ty.master.try.blanks.map(b => b.answer); });
  if (t.hook) { out[`${tid}/hook-try`] = t.hook.try.blanks.map(b => b.answer); out[`${tid}/hook`] = t.hook.decide.blanks.map(b => b.answer); }
}
console.log(JSON.stringify(out));
