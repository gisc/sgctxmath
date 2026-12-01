import ch1a from './ch1a.js';
import ch1b from './ch1b.js';
import ch1c from './ch1c.js';
import ch1d from './ch1d.js';
import ch1e from './ch1e.js';
import ch2 from './ch2.js';
import ch3a from './ch3a.js';
import ch3b from './ch3b.js';
import ch3c from './ch3c.js';
import ch3d from './ch3d.js';
import ch4 from './ch4.js';
import ch5a from './ch5a.js';
import ch5b from './ch5b.js';
import ch6 from './ch6.js';
const RAW = { ...ch1a, ...ch1b, ...ch1c, ...ch1d, ...ch1e, ...ch2, ...ch3a, ...ch3b, ...ch3c, ...ch3d, ...ch4, ...ch5a, ...ch5b, ...ch6 };

// Keep each list in rising difficulty (stable), with the exam-style band last.
const byLevel = list => list.map((q, i) => [q, i]).sort((a, b) => (!!a[0].exam - !!b[0].exam) || (a[0].level - b[0].level) || (a[1] - b[1])).map(x => x[0]);
for (const t of Object.values(RAW)) {
  (t.types || []).forEach(ty => { ty.practice = byLevel(ty.practice || []); });
  t.practice = byLevel(t.practice || []);
}
export const TOPICS = RAW;
