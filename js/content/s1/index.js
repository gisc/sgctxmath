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
import { THINK } from './think.js';
const RAW = { ...ch1a, ...ch1b, ...ch1c, ...ch1d, ...ch1e, ...ch2, ...ch3a, ...ch3b, ...ch3c, ...ch3d, ...ch4, ...ch5a, ...ch5b, ...ch6 };

// Pictures (AI-generated, no text). Chapter banners go on each chapter's topic and method pages; investigations and the Challenge have their own scenes.
const BANNER = {
  ch1: 'Wei Ming, Aisyah, Arjun and Chloe stand along a number line painted on a sheltered school corridor. Wei Ming points one way and Arjun points the other, with a dark mark in the middle of the line',
  ch2: 'Wei Ming, Arjun and Aisyah build a row of joined squares from matchsticks on a classroom table, with an open matchbox beside them',
  ch3: 'In the school canteen, Chloe and Arjun look at a level balance scale with three paper bags on one pan and four oranges on the other',
  ch4: 'Wei Ming and Aisyah ride a seesaw at an HDB playground while Chloe watches; Aisyah\'s end is high in the air',
  ch5: 'In the art room, Arjun holds up a folded paper solid while Chloe measures an angle with a protractor, with cut-out nets, scissors and a ruler on the table',
  ch6: 'On the school field, Wei Ming, Aisyah, Arjun and Chloe set out orange cones on a grid of white lines marked on the grass',
};
const CHAPTER = {
  ch1: ['s1t01', 's1t02', 's1t03', 's1t04', 's1t05', 's1t06', 's1t07', 's1M1'],
  ch2: ['s1t08', 's1t09'],
  ch3: ['s1t10', 's1t11', 's1t12', 's1t13', 's1t14', 's1t15', 's1t16', 's1M2', 's1M3', 's1M4'],
  ch4: ['s1t17', 's1t18', 's1M5'],
  ch5: ['s1t19', 's1t20', 's1t21', 's1M6', 's1M7'],
  ch6: ['s1t22', 's1t23', 's1t24'],
};
const SCENE = {
  s1E1: ['e1', 'At night in a rooftop garden, Chloe sits cross-legged on a bench folding a small sheet of paper, with a full Moon above the city skyline'],
  s1E2: ['e2', 'Arjun and Aisyah carry parcels along a sheltered walkway between HDB blocks, past a grey parcel locker'],
  s1E3: ['e3', 'At a fruit stall, a smiling stallholder and Wei Ming look at a red basket with three red and two green apples and a blue basket with two red and three green apples'],
  s1E4: ['e4', 'Aisyah and Arjun watch roosters, hens and chicks pecking in the sandy yard of a wooden kampong house on stilts'],
  s1E5: ['e5', 'Four pupils, seen from behind at a railing, watch two searchlight beams cross over Marina Bay at night'],
  s1CZ: ['cz', 'Wei Ming, Arjun, Chloe and Aisyah work alone at separate desks in a quiet hall, drawing geometry figures; Aisyah thinks hard beside a puzzle cube'],
};
for (const [ch, ids] of Object.entries(CHAPTER)) for (const id of ids) if (RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s1/${ch}.webp`, alt: BANNER[ch] };
for (const [id, [f, alt]] of Object.entries(SCENE)) if (RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s1/${f}.webp`, alt };

// 21st Century Competencies: two tasks per topic join its Topic Practice, and a note joins the adults' notes.
for (const [id, { qs, cc }] of Object.entries(THINK)) {
  const t = RAW[id]; if (!t) continue;
  t.practice = [...(t.practice || []), ...qs];
  t.adult = (t.adult || '') + ' <b>21st Century Competencies.</b> ' + cc;
}

// Keep each list in rising difficulty (stable), with the exam-style band last.
const byLevel = list => list.map((q, i) => [q, i]).sort((a, b) => (!!a[0].exam - !!b[0].exam) || (a[0].level - b[0].level) || (a[1] - b[1])).map(x => x[0]);
for (const t of Object.values(RAW)) {
  (t.types || []).forEach(ty => { ty.practice = byLevel(ty.practice || []); });
  t.practice = byLevel(t.practice || []);
}
export const TOPICS = RAW;
