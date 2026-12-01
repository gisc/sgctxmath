// The course map: every level, grouped into two sections (tracks). A student is assigned to one section.
//   pri = Primary 1 to 6      sec = Secondary (S1 now; S2 and S3 are planned)
// P4 keeps its original topic ids (t01, ...). Other levels use prefixed ids (p1t01, s1t01), so ids never clash.
import { PARTS as P4_PARTS, UNITS as P4_UNITS } from './content/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as S1_PARTS, UNITS as S1_UNITS } from './content/s1/catalog.js';

export const TRACKS = {
  pri: { key: 'pri', label: 'Primary', range: 'Primary 1 to 6', blurb: 'Maths-thinking enrichment for Primary 1 to 6.' },
  sec: { key: 'sec', label: 'Secondary', range: 'Secondary 1 (Secondary 2 and 3 are coming later)', blurb: 'Maths-thinking enrichment for Secondary school. Secondary 1 is ready; Secondary 2 and 3 are coming later.' },
};
export const LATER = { sec: ['Secondary 2', 'Secondary 3'] };
export const COURSES = [
  { key: 'p1', track: 'pri', label: 'Primary 1', home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  { key: 'p2', track: 'pri', label: 'Primary 2', home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  { key: 'p3', track: 'pri', label: 'Primary 3', home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  { key: 'p4', track: 'pri', label: 'Primary 4', home: '#/p4', parts: P4_PARTS, units: P4_UNITS },
  { key: 'p5', track: 'pri', label: 'Primary 5', home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  { key: 'p6', track: 'pri', label: 'Primary 6', home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
  { key: 's1', track: 'sec', label: 'Secondary 1', home: '#/s1', parts: S1_PARTS, units: S1_UNITS, sec: true },
];
export const LEVEL_BY_KEY = Object.fromEntries(COURSES.map(c => [c.key, c]));
export const ALL_TOPICS = COURSES.flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key, track: L.track }))));
export const TOPIC_TRACK = Object.fromEntries(ALL_TOPICS.map(t => [t.id, t.track]));
