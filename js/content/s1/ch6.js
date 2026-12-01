// S1 Chapter 6 · The Coordinate Plane — topics 22–24, and the Challenge Space. Original content, Singapore context.
import { frac } from '../../format.js';
import { svg, T, INK } from './draw.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>', Y = '<i>y</i>';
const neg = v => (v < 0 ? '−' + (-v) : String(v));

// Coordinate grid with axes. polys: [{ pts, fill }], pts: [{ p: [x, y], label, dx, dy, color }], path: [[x, y], …].
function cgrid({ x0 = -1, x1 = 8, y0 = -1, y1 = 6, s = 32, polys = [], pts = [], path = [], label = 'Coordinate grid', maxw = 380, ticks = true } = {}) {
  const W = (x1 - x0) * s + 50, H = (y1 - y0) * s + 44, ox = 20 - x0 * s, oy = 18 + y1 * s;
  const P = ([x, y]) => [ox + x * s, oy - y * s];
  let g = '';
  for (let x = x0; x <= x1; x++) g += `<line x1="${P([x, y0])[0]}" y1="${P([x, y0])[1]}" x2="${P([x, y1])[0]}" y2="${P([x, y1])[1]}" stroke="#dfe6f0" stroke-width="1"/>`;
  for (let y = y0; y <= y1; y++) g += `<line x1="${P([x0, y])[0]}" y1="${P([x0, y])[1]}" x2="${P([x1, y])[0]}" y2="${P([x1, y])[1]}" stroke="#dfe6f0" stroke-width="1"/>`;
  g += `<path d="M${P([x0, 0])[0]} ${oy} H${P([x1, 0])[0] + 12}" stroke="${INK}" stroke-width="2"/><path d="M${ox} ${P([0, y0])[1]} V${P([0, y1])[1] - 12}" stroke="${INK}" stroke-width="2"/>`;
  g += `<path d="M${P([x1, 0])[0] + 6} ${oy - 5} l7 5 l-7 5 M${ox - 5} ${P([0, y1])[1] - 6} l5 -7 l5 7" fill="none" stroke="${INK}" stroke-width="2"/>`;
  g += T(P([x1, 0])[0] + 16, oy + 16, '<tspan font-style="italic">x</tspan>', { size: 14 }) + T(ox - 14, P([0, y1])[1] - 8, '<tspan font-style="italic">y</tspan>', { size: 14 }) + T(ox - 9, oy + 15, 'O', { size: 12 });
  if (ticks) {
    for (let x = x0; x <= x1; x++) if (x) g += T(P([x, 0])[0], oy + 15, neg(x), { size: 11, fill: '#56627a' });
    for (let y = y0; y <= y1; y++) if (y) g += T(ox - 9, P([0, y])[1] + 4, neg(y), { size: 11, fill: '#56627a' });
  }
  polys.forEach(({ pts: q, fill = '#cdeffd' }) => { g += `<polygon points="${q.map(p => P(p).join(',')).join(' ')}" fill="${fill}" fill-opacity=".8" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`; });
  if (path.length) g += `<path d="M${path.map(p => P(p).join(' ')).join(' L')}" fill="none" stroke="#4b4fc9" stroke-width="2.5" stroke-linejoin="round"/>`;
  pts.forEach(({ p, label: t = '', dx = 10, dy = -8, color = INK }) => { const [x, y] = P(p); g += `<circle cx="${x}" cy="${y}" r="4" fill="${color}"/>` + (t ? T(x + dx, y + dy, t, { size: 13, fill: color }) : ''); });
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${maxw}px"`);
}

const s1t22 = {
  id: 's1t22',
  title: 'Patterns on the Coordinate Plane',
  intro: 'A point hops around the grid following a rule. Where is it after 2027 hops? Work out the first few positions, look at the ' + X + ' and ' + Y + ' coordinates separately, find the cycle, and use the remainder.',
  skills: ['Zigzag paths', 'Spirals round the origin'],
  types: [
    {
      title: 'Zigzag paths', idea: 'x and y have separate patterns',
      master: {
        prompt: 'A point P starts at the origin. Hop 1 takes it to (1, 2), hop 2 to (2, 0), hop 3 to (3, 1), hop 4 to (4, 0), hop 5 to (5, 2), and so on, repeating the pattern. Where is P after hop 2027?',
        art: () => cgrid({ x0: 0, x1: 9, y0: 0, y1: 3, path: [[0, 0], [1, 2], [2, 0], [3, 1], [4, 0], [5, 2], [6, 0], [7, 1], [8, 0]], pts: [[1, 2], [2, 0], [3, 1], [4, 0], [5, 2], [6, 0], [7, 1], [8, 0]].map(p => ({ p, color: '#4b4fc9' })), label: 'A zigzag path from the origin through (1, 2), (2, 0), (3, 1), (4, 0), (5, 2), (6, 0), (7, 1), (8, 0)', maxw: 400 }),
        steps: [
          { why: 'List the positions.', text: '(1, 2), (2, 0), (3, 1), (4, 0), (5, 2), (6, 0), (7, 1), (8, 0), …' },
          { why: 'The ' + X + ' coordinate after hop <i>n</i> is simply <i>n</i>.', text: X + ' = 2027.' },
          { why: 'The ' + Y + ' coordinates repeat 2, 0, 1, 0 in a cycle of 4.', text: '2027 ÷ 4 = 506 remainder 3, so ' + Y + ' is the 3rd in the cycle: 1.' },
          { why: 'Answer.', text: '<b>(2027, 1)</b>' },
        ],
        tip: 'Remainder 1, 2, 3 → that place in the cycle; remainder 0 → the last place.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'Same path. Where is P after hop 10?', template: '{0}', blanks: [{ kind: 'pair', answer: [10, 0] }],
          hint: '10 ÷ 4 = 2 remainder 2.', solution: ['<b>(10, 0)</b>'] },
        { id: '1b', level: 1, type: 'blanks', prompt: 'Same path. Where is P after hop 2025?', template: '{0}', blanks: [{ kind: 'pair', answer: [2025, 2] }],
          hint: '2025 ÷ 4 leaves remainder 1.', solution: ['<b>(2025, 2)</b>'] },
      ],
    },
    {
      title: 'Spirals round the origin', idea: 'Group the points in fours',
      master: {
        prompt: 'Points spiral outwards: A<sub>1</sub>(1, 0), A<sub>2</sub>(1, 1), A<sub>3</sub>(−1, 1), A<sub>4</sub>(−1, −1), A<sub>5</sub>(2, −1), A<sub>6</sub>(2, 2), A<sub>7</sub>(−2, 2), A<sub>8</sub>(−2, −2), A<sub>9</sub>(3, −2), … Find A<sub>2026</sub>.',
        art: () => cgrid({ x0: -3, x1: 3, y0: -3, y1: 3, s: 30, path: [[1, 0], [1, 1], [-1, 1], [-1, -1], [2, -1], [2, 2], [-2, 2], [-2, -2], [3, -2]], pts: [[[1, 0], 'A₁'], [[1, 1], 'A₂'], [[-1, 1], 'A₃'], [[-1, -1], 'A₄'], [[2, -1], 'A₅'], [[2, 2], 'A₆'], [[-2, 2], 'A₇'], [[-2, -2], 'A₈'], [[3, -2], 'A₉']].map(([p, label]) => ({ p, label, color: '#4b4fc9' })), label: 'A square spiral starting at (1, 0) and winding anticlockwise outwards through A1 to A9', maxw: 320 }),
        steps: [
          { why: 'Look at each group of four: A<sub>1</sub>–A<sub>4</sub>, A<sub>5</sub>–A<sub>8</sub>, … In group <i>k</i>, the 2nd point is (<i>k</i>, <i>k</i>), the 3rd (−<i>k</i>, <i>k</i>), the 4th (−<i>k</i>, −<i>k</i>).', text: 'Group 2: A<sub>6</sub>(2, 2), A<sub>7</sub>(−2, 2), A<sub>8</sub>(−2, −2) ✓' },
          { why: 'Which group is A<sub>2026</sub> in, and where in it?', text: '2026 = 4 × 506 + 2: the 2nd point of group 507.' },
          { why: 'Answer.', text: 'A<sub>2026</sub> = <b>(507, 507)</b>.' },
        ],
        tip: 'When the pattern grows (rather than repeats), find a formula for each position in the group in terms of the group number.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Same spiral. Find A<sub>20</sub>.', template: '{0}', blanks: [{ kind: 'pair', answer: [-5, -5] }],
          hint: '20 = 4 × 5: the 4th point of group 5.', solution: ['<b>(−5, −5)</b>'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'Same spiral. In which quadrant is A<sub>2027</sub>?', options: ['First', 'Second', 'Third', 'Fourth'], answer: 1,
          hint: '2027 = 4 × 507 − 1: the 3rd point of group 507.', solution: ['A<sub>2027</sub> = (−507, 507): the <b>second</b> quadrant.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'In which quadrant is (−3, 4)?', options: ['First', 'Second', 'Third', 'Fourth'], answer: 1,
      hint: X + ' negative, ' + Y + ' positive.', solution: ['<b>Second</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How far is (−3, 4) from the ' + X + '-axis?', template: '{0}', blanks: [{ answer: 4 }],
      hint: 'Distance from the ' + X + '-axis is |' + Y + '|.', solution: ['<b>4</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'P(2<i>a</i> − 1, <i>a</i> + 3) lies on the ' + Y + '-axis. Find P.', template: 'P = {0}', blanks: [{ kind: 'pair', answer: [0, 3.5] }],
      hint: 'On the ' + Y + '-axis, ' + X + ' = 0.', solution: ['<i>a</i> = ' + F(1, 2) + ', so P = (0, 3.5).'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'P(<i>m</i> + 2, <i>m</i> − 1) is in the fourth quadrant. Which values can <i>m</i> take?', template: '{0}', blanks: [{ kind: 'ineq', answer: '-2<m<1' }],
      hint: X + ' &gt; 0 and ' + Y + ' &lt; 0.', solution: ['<i>m</i> &gt; −2 and <i>m</i> &lt; 1: <b>−2 &lt; <i>m</i> &lt; 1</b>.'] },
    { id: 'e', level: 2, exam: true, type: 'blanks', prompt: 'A<sub>1</sub> is (1, 1). To get the next point, move 2 right after an odd-numbered point and 1 up after an even-numbered point: A<sub>2</sub>(3, 1), A<sub>3</sub>(3, 2), A<sub>4</sub>(5, 2), … Find A<sub>101</sub>.', template: '{0}', blanks: [{ kind: 'pair', answer: [101, 51] }],
      hint: 'A<sub>2<i>k</i>+1</sub> = (1 + 2<i>k</i>, 1 + <i>k</i>).', solution: ['101 = 2 × 50 + 1: (1 + 100, 1 + 50) = <b>(101, 51)</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> The Cartesian plane is MOE G3 Sec 1 (coordinates and linear graphs). The pattern questions add a remainder-and-cycle idea from number patterns.',
};

const s1t23 = {
  id: 's1t23',
  title: 'New Kinds of Points',
  intro: 'An invented rule turns one point into another. Apply it carefully a few times. Often the points come back round in a cycle; sometimes the rule gives equations to solve.',
  skills: ['Rules that repeat', 'Rules that give equations', 'New ways to measure distance'],
  beyond: 'Beyond Sec 1',
  types: [
    {
      title: 'Rules that repeat', idea: 'Find the cycle',
      master: {
        prompt: 'The <b>partner</b> of the point (' + X + ', ' + Y + ') is (' + Y + ' − 1, −' + X + '). A<sub>1</sub> = (3, 1), A<sub>2</sub> is the partner of A<sub>1</sub>, A<sub>3</sub> the partner of A<sub>2</sub>, and so on. Find A<sub>2026</sub>.',
        steps: [
          { why: 'Apply the rule step by step.', text: 'A<sub>1</sub>(3, 1) → A<sub>2</sub>(0, −3) → A<sub>3</sub>(−4, 0) → A<sub>4</sub>(−1, 4) → A<sub>5</sub>(3, 1).' },
          { why: 'A<sub>5</sub> = A<sub>1</sub>: the points repeat every 4.', text: '2026 ÷ 4 = 506 remainder 2.' },
          { why: 'Answer.', text: 'A<sub>2026</sub> = A<sub>2</sub> = <b>(0, −3)</b>.' },
        ],
        tip: 'Keep going until a point repeats. Then the remainder tells you which point in the cycle you land on.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'The <b>turn</b> of (' + X + ', ' + Y + ') is (1 − ' + Y + ', ' + X + ' + 1). Start with A<sub>0</sub> = (2, 0) and turn it again and again. Find A<sub>2026</sub>.', template: '{0}', blanks: [{ kind: 'pair', answer: [-2, 2] }],
          hint: 'A<sub>1</sub> = (1, 3), A<sub>2</sub> = (−2, 2), A<sub>3</sub> = (−1, −1), A<sub>4</sub> = …', solution: ['A<sub>4</sub> = (2, 0) = A<sub>0</sub>: a cycle of 4.', '2026 ÷ 4 leaves 2, so A<sub>2026</sub> = A<sub>2</sub> = <b>(−2, 2)</b>.'] },
      ],
    },
    {
      title: 'Rules that give equations', idea: 'Write the rule, solve the pair',
      master: {
        prompt: 'The <b>3-linked point</b> of P(' + X + ', ' + Y + ') is (' + X + ' + 3' + Y + ', 3' + X + ' + ' + Y + '). The 3-linked point of P is (5, 7). Find P.',
        steps: [
          { why: 'Match coordinates.', text: X + ' + 3' + Y + ' = 5 and 3' + X + ' + ' + Y + ' = 7.' },
          { why: 'Add: 4' + X + ' + 4' + Y + ' = 12. Subtract: 2' + Y + ' − 2' + X + ' = −2.', text: X + ' + ' + Y + ' = 3 and ' + X + ' − ' + Y + ' = 1.' },
          { why: 'Answer.', text: 'P = <b>(2, 1)</b>. Check: (2 + 3, 6 + 1) = (5, 7) ✓' },
        ],
        tip: 'A point rule is just two equations, one for each coordinate.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'The <i>a</i>-linked point of (' + X + ', ' + Y + ') is (' + X + ' + <i>a</i>' + Y + ', <i>a</i>' + X + ' + ' + Y + '). The <i>a</i>-linked point of (−2, 3) lies on the ' + X + '-axis. Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: 1.5 }],
          hint: 'On the ' + X + '-axis the ' + Y + '-coordinate is 0: −2<i>a</i> + 3 = 0.', solution: ['<i>a</i> = <b>' + F(3, 2) + '</b> (the linked point is (2.5, 0)).'] },
      ],
    },
    {
      title: 'New ways to measure distance', idea: 'Count the grid points',
      master: {
        prompt: 'In a city laid out in a grid, you cannot walk through blocks. The <b>taxi distance</b> from O to P(' + X + ', ' + Y + ') is |' + X + '| + |' + Y + '|. How many grid points (both coordinates whole numbers) are at taxi distance 2 from O?',
        art: () => cgrid({ x0: -3, x1: 3, y0: -3, y1: 3, s: 30, polys: [{ pts: [[2, 0], [0, 2], [-2, 0], [0, -2]], fill: '#fff3d6' }], pts: [[2, 0], [1, 1], [0, 2], [-1, 1], [-2, 0], [-1, -1], [0, -2], [1, -1]].map(p => ({ p, color: '#d6453a' })), label: 'A tilted square with corners (2, 0), (0, 2), (−2, 0) and (0, −2); eight grid points on its edges are marked', maxw: 300 }),
        steps: [
          { why: 'List by ' + X + '.', text: X + ' = 0: ' + Y + ' = ±2 (2 points). ' + X + ' = ±1: ' + Y + ' = ±1 (4 points). ' + X + ' = ±2: ' + Y + ' = 0 (2 points).' },
          { why: 'Answer.', text: '<b>8</b> points. They lie on a tilted square, not a circle!' },
        ],
        tip: 'Count systematically, one value of ' + X + ' at a time, using the symmetry of the four quadrants.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'Find the taxi distance from O to (−3, 4).', template: '{0}', blanks: [{ answer: 7 }],
          hint: '|−3| + |4|.', solution: ['<b>7</b>'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'How many grid points are at taxi distance 3 from O?', template: '{0}', blanks: [{ answer: 12 }],
          hint: X + ' = 0, ±1, ±2, ±3.', solution: ['2 + 4 + 4 + 2 = <b>12</b>'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Reflect P(2, −3) in the ' + X + '-axis.', template: '{0}', blanks: [{ kind: 'pair', answer: [2, 3] }],
      hint: 'The ' + Y + '-coordinate changes sign.', solution: ['<b>(2, 3)</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Move (1, −1) 3 units left and 2 units up.', template: '{0}', blanks: [{ kind: 'pair', answer: [-2, 1] }],
      hint: X + ' − 3, ' + Y + ' + 2.', solution: ['<b>(−2, 1)</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'The "big distance" of P(' + X + ', ' + Y + ') from O is the larger of |' + X + '| and |' + Y + '|. How many grid points have big distance exactly 2?', template: '{0}', blanks: [{ answer: 16 }],
      hint: 'They form the border of a 5 × 5 square of grid points.', solution: ['25 − 9 = <b>16</b>'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'The partner of (' + X + ', ' + Y + ') is (' + Y + ' − 1, −' + X + '). The partner of P is (2, 5). Find P.', template: 'P = {0}', blanks: [{ kind: 'pair', answer: [-5, 3] }],
      hint: Y + ' − 1 = 2 and −' + X + ' = 5.', solution: ['<b>(−5, 3)</b>'] },
  ],
  adult: '<b>Beyond Sec 1.</b> Invented point rules practise coordinates, cycles and simultaneous equations together. Taxi distance (the "Manhattan" or "taxicab" metric) is a gentle first look at other ways to measure distance.',
};

const s1t24 = {
  id: 's1t24',
  title: 'Areas on the Coordinate Plane',
  intro: 'Find the area of a slanted shape from its corners: cut it into right-angled pieces, or put a rectangle round it and take away the corners. Then let a point move and ask when an area takes a given value.',
  skills: ['Cut and fill', 'Moving points and areas'],
  types: [
    {
      title: 'Cut and fill', idea: 'Box it, then take away the corners',
      master: {
        prompt: 'Find the area of quadrilateral OABC with O(0, 0), A(6, 0), B(5, 4), C(1, 5).',
        art: () => cgrid({ x0: 0, x1: 7, y0: 0, y1: 6, polys: [{ pts: [[0, 0], [6, 0], [6, 5], [0, 5]], fill: '#fff3d6' }, { pts: [[0, 0], [6, 0], [5, 4], [1, 5]] }], pts: [{ p: [6, 0], label: 'A', dx: 12, dy: -8 }, { p: [5, 4], label: 'B', dx: -12, dy: 16 }, { p: [1, 5], label: 'C', dx: -2, dy: -10 }], label: 'Quadrilateral OABC inside the rectangle from (0, 0) to (6, 5); the four corner gaps are shaded lightly', maxw: 340 }),
        steps: [
          { why: 'Put the smallest rectangle round it: from (0, 0) to (6, 5).', text: 'Rectangle: 6 × 5 = 30.' },
          { why: 'Take away the pieces outside OABC.', text: 'Left triangle O, C, (0, 5): ' + F(1, 2) + ' × 1 × 5 = 2.5. Right triangle A, B, (6, 4): ' + F(1, 2) + ' × 1 × 4 = 2. Top triangle B, C, (5, 5): ' + F(1, 2) + ' × 4 × 1 = 2. Corner square (5, 4)–(6, 5): 1.' },
          { why: 'Subtract.', text: '30 − 2.5 − 2 − 2 − 1 = <b>22.5</b> square units.' },
        ],
        tip: '"Fill" (box and subtract) is usually quickest. "Cut" works too: drop vertical lines from each corner to the ' + X + '-axis and add up trapeziums.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'Find the area of triangle ABC with A(−2, −1), B(3, 0), C(1, 4).', template: '{0}', blanks: [{ answer: 11 }],
          hint: 'Box from (−2, −1) to (3, 4): 25. Subtract three right triangles.', solution: ['25 − ' + F(1, 2) + '(5 × 1) − ' + F(1, 2) + '(2 × 4) − ' + F(1, 2) + '(3 × 5) = 25 − 2.5 − 4 − 7.5 = <b>11</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Find the area of quadrilateral ABCD with A(0, 0), B(4, 0), C(6, 3), D(1, 5).', template: '{0}', blanks: [{ answer: 19.5 }],
          hint: 'Box from (0, 0) to (6, 5): 30. Subtract the three right triangles outside the shape.', solution: ['Box 30. Outside pieces: triangle B, C, (6, 0): 3; triangle C, D, (6, 5): ' + F(1, 2) + ' × 5 × 2 = 5; triangle D, A, (0, 5): 2.5.', '30 − 3 − 5 − 2.5 = <b>19.5</b>.'] },
      ],
    },
    {
      title: 'Moving points and areas', idea: 'Area as an expression in <i>t</i>',
      master: {
        prompt: 'Rectangle OABC has A on the ' + X + '-axis, C on the ' + Y + '-axis and B(10, 6). Point P starts at O and moves along the ' + X + '-axis towards A at 2 units per second. When is the area of triangle OPC one quarter of the rectangle?',
        art: () => cgrid({ x0: 0, x1: 11, y0: 0, y1: 7, s: 28, polys: [{ pts: [[0, 0], [10, 0], [10, 6], [0, 6]], fill: '#fff' }, { pts: [[0, 0], [5, 0], [0, 6]], fill: '#cdeffd' }], pts: [{ p: [10, 0], label: 'A', dx: 12, dy: -8 }, { p: [10, 6], label: 'B' }, { p: [0, 6], label: 'C', dx: 12 }, { p: [5, 0], label: 'P', dy: 16, color: '#d6453a' }], label: 'Rectangle OABC from (0, 0) to (10, 6); P on OA, with triangle OPC shaded', maxw: 360 }),
        steps: [
          { why: 'After <i>t</i> seconds, OP = 2<i>t</i>. OC = 6.', text: 'Area OPC = ' + F(1, 2) + ' × 2<i>t</i> × 6 = 6<i>t</i>.' },
          { why: 'Rectangle = 10 × 6 = 60; one quarter is 15.', text: '6<i>t</i> = 15, so <i>t</i> = <b>2.5 s</b>.' },
          { why: 'Check P is still on OA.', text: 'OP = 5 ≤ 10 ✓' },
        ],
        tip: 'Write lengths as expressions in <i>t</i>, write the area, then solve. Check the point is still on the side you assumed.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Same rectangle. P keeps going: after A it climbs up AB at the same speed. What is the area of triangle OPC when <i>t</i> = 6?', template: '{0}', blanks: [{ answer: 30 }],
          hint: 'P is on AB. Take OC as the base; the height is the distance from P to the ' + Y + '-axis.', solution: ['Base OC = 6, height = 10: area = <b>30</b> (the same for every point on AB).'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Same rectangle. Q(0, <i>q</i>) is on the ' + Y + '-axis and triangle QOB has area 20. Find <i>q</i>.', template: '<i>q</i> = {0}', blanks: [{ kind: 'set', answer: [4, -4] }],
          hint: 'Base OQ = |<i>q</i>|, height = 10 (the ' + X + '-coordinate of B).', solution: ['5|<i>q</i>| = 20, so <i>q</i> = <b>4 or −4</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the area of the triangle with corners (0, 0), (4, 0) and (0, 3).', template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Right angle at O.', solution: ['<b>6</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the area of the triangle with corners (1, 1), (5, 1) and (3, 6).', template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Base 4 along ' + Y + ' = 1, height 5.', solution: ['<b>10</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'A(−3, 0), B(5, 0) and C(2, <i>c</i>) make a triangle of area 12. Find <i>c</i>.', template: '<i>c</i> = {0}', blanks: [{ kind: 'set', answer: [3, -3] }],
      hint: 'Base AB = 8, height |<i>c</i>|.', solution: ['4|<i>c</i>| = 12: <b>3 or −3</b>.'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'Find the area of the quadrilateral with corners (−2, 0), (3, 0), (4, 3) and (0, 4).', template: '{0}', blanks: [{ answer: 16.5 }],
      hint: 'Box from (−2, 0) to (4, 4): 24. Subtract three triangles.', solution: ['Outside: (3, 0), (4, 3), (4, 0): 1.5; (4, 3), (0, 4), (4, 4): 2; (0, 4), (−2, 0), (−2, 4): 4.', '24 − 1.5 − 2 − 4 = <b>16.5</b>'] },
    { id: 'e', level: 3, exam: true, type: 'blanks', prompt: 'A(0, 4) and B(6, 0). P starts at O and moves right along the ' + X + '-axis at 1 unit per second. When is the area of triangle ABP equal to 6?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [3, 9] }],
      hint: 'P(<i>t</i>, 0). Base PB = |6 − <i>t</i>|, height 4.', solution: ['2|6 − <i>t</i>| = 6, so |6 − <i>t</i>| = 3.', '<i>t</i> = <b>3 or 9</b> (P before B or past it).'] },
  ],
  adult: '<b>Syllabus link.</b> Areas of triangles and rectangles on a coordinate grid fit MOE G3 Sec 1; the moving-point parts add linear equations and absolute value.',
};

const s1CZ = {
  id: 's1CZ',
  title: 'Challenge Space',
  intro: 'Sixteen hard problems close the book. Here is our own set in the same spirit: proofs by bounding and telescoping, clever substitutions, and counting whole-number solutions. Take your time: a good proof is worth more than a quick answer.',
  skills: ['Bounding and telescoping', 'Substitution', 'Absolute values and whole numbers'],
  beyond: 'Beyond Sec 1',
  practiceTitle: 'The Challenge Set',
  lead: { text: '<b>How to use this page.</b> The proofs carry no stars: write your argument first, then reveal the model answer and tick off the checklist. The answer questions are scored as usual. Most problems use one idea from an earlier chapter, so if you are stuck, ask yourself which chapter it belongs to.' },
  types: [],
  practice: [
    { id: 'a', level: 3, type: 'proof', prompt: 'Show that ' + F(1, '1²') + ' + ' + F(1, '2²') + ' + ' + F(1, '3²') + ' + … + ' + F(1, '<i>n</i>²') + ' &lt; 2 for every whole number <i>n</i> ≥ 2.',
      hint: 'For <i>k</i> ≥ 2, ' + F(1, '<i>k</i>²') + ' &lt; ' + F(1, '<i>k</i>(<i>k</i> − 1)') + ' = ' + F(1, '<i>k</i> − 1') + ' − ' + F(1, '<i>k</i>') + '.',
      solution: ['For <i>k</i> ≥ 2, <i>k</i>² &gt; <i>k</i>(<i>k</i> − 1), so ' + F(1, '<i>k</i>²') + ' &lt; ' + F(1, '<i>k</i> − 1') + ' − ' + F(1, '<i>k</i>') + '.', 'So the sum &lt; 1 + (1 − ' + F(1, 2) + ') + (' + F(1, 2) + ' − ' + F(1, 3) + ') + … + (' + F(1, '<i>n</i> − 1') + ' − ' + F(1, '<i>n</i>') + ').', 'The middle terms cancel (telescoping): the sum &lt; 2 − ' + F(1, '<i>n</i>') + ' &lt; 2.'],
      checklist: ['I bounded each term (from the second on) by a fraction that splits into a difference.', 'I showed the differences cancel in pairs.', 'I kept the first term 1 separate, and finished with a strict inequality.'] },
    { id: 'b', level: 3, type: 'proof', prompt: 'Show that ' + F(1, '<i>n</i> + 1') + ' + ' + F(1, '<i>n</i> + 2') + ' + … + ' + F(1, '2<i>n</i>') + ' ≥ ' + F(1, 2) + ' for every whole number <i>n</i> ≥ 1.',
      hint: 'There are <i>n</i> terms, and the smallest is ' + F(1, '2<i>n</i>') + '.',
      solution: ['There are <i>n</i> terms, and each is at least ' + F(1, '2<i>n</i>') + '.', 'So the sum ≥ <i>n</i> × ' + F(1, '2<i>n</i>') + ' = ' + F(1, 2) + ' (equality only when <i>n</i> = 1).'],
      checklist: ['I counted the terms correctly (<i>n</i> of them).', 'I replaced every term by the smallest one.', 'I noted when equality can happen.'] },
    { id: 'c', level: 3, type: 'blanks', prompt: 'Work out (1 − ' + F(1, '2²') + ')(1 − ' + F(1, '3²') + ')(1 − ' + F(1, '4²') + ') … (1 − ' + F(1, '50²') + ').', template: '{0}', blanks: [{ answer: 0.51 }],
      hint: '1 − ' + F(1, '<i>k</i>²') + ' = ' + F('(<i>k</i> − 1)(<i>k</i> + 1)', '<i>k</i> × <i>k</i>') + '. Write the factors out and cancel.', solution: ['= ' + F('1 × 3', '2 × 2') + ' × ' + F('2 × 4', '3 × 3') + ' × … × ' + F('49 × 51', '50 × 50') + '.', 'Almost everything cancels, leaving ' + F(1, 2) + ' × ' + F(51, 50) + ' = <b>' + F(51, 100) + '</b>.'] },
    { id: 'd', level: 3, type: 'blanks', prompt: 'Solve ' + F(2, X + ' + ' + Y) + ' + ' + F(3, X + ' − ' + Y) + ' = 2 and ' + F(4, X + ' + ' + Y) + ' − ' + F(3, X + ' − ' + Y) + ' = 1.', template: '(' + X + ', ' + Y + ') = {0}', blanks: [{ kind: 'pair', answer: [2.5, -0.5] }],
      hint: 'Let <i>u</i> = ' + F(1, X + ' + ' + Y) + ' and <i>v</i> = ' + F(1, X + ' − ' + Y) + '.', solution: ['2<i>u</i> + 3<i>v</i> = 2 and 4<i>u</i> − 3<i>v</i> = 1. Add: <i>u</i> = ' + F(1, 2) + '; then <i>v</i> = ' + F(1, 3) + '.', X + ' + ' + Y + ' = 2 and ' + X + ' − ' + Y + ' = 3: <b>(2.5, −0.5)</b>.'] },
    { id: 'e', level: 3, type: 'blanks', prompt: 'How many pairs of positive integers solve 3' + X + ' + 5' + Y + ' = 100?', template: '{0}', blanks: [{ answer: 6 }],
      hint: '100 − 5' + Y + ' must be a positive multiple of 3.', solution: [Y + ' = 2, 5, 8, 11, 14, 17 give ' + X + ' = 30, 25, 20, 15, 10, 5: <b>6</b> pairs.'] },
    { id: 'f', level: 3, type: 'proof', prompt: 'Show that the product of four consecutive whole numbers, plus 1, is always a perfect square.',
      hint: 'Pair the outer two and the inner two: <i>n</i>(<i>n</i> + 3) and (<i>n</i> + 1)(<i>n</i> + 2).',
      solution: ['Let the numbers be <i>n</i>, <i>n</i> + 1, <i>n</i> + 2, <i>n</i> + 3.', '<i>n</i>(<i>n</i> + 3) = <i>n</i>² + 3<i>n</i> and (<i>n</i> + 1)(<i>n</i> + 2) = <i>n</i>² + 3<i>n</i> + 2. Let <i>m</i> = <i>n</i>² + 3<i>n</i>.', 'The product plus 1 is <i>m</i>(<i>m</i> + 2) + 1 = <i>m</i>² + 2<i>m</i> + 1 = (<i>m</i> + 1)² = (<i>n</i>² + 3<i>n</i> + 1)².'],
      checklist: ['I used one letter for the first number and wrote the others from it.', 'I grouped the factors so a common block (<i>n</i>² + 3<i>n</i>) appeared.', 'I showed the result is a square of a whole number, not just "looks like" one.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'How many integers ' + X + ' satisfy |' + X + ' − 1| + |' + X + ' + 2| = 3?', template: '{0}', blanks: [{ answer: 4 }],
      hint: 'The distance from 1 to −2 is exactly 3. Where on the number line is the total distance 3?', solution: ['Every ' + X + ' from −2 to 1 works (the two distances add to 3); outside, the total is more than 3.', '−2, −1, 0, 1: <b>4</b> integers.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'For which value of <i>a</i> does ||' + X + '| − 2| = <i>a</i> have exactly 3 solutions?', template: '<i>a</i> = {0}', blanks: [{ answer: 2 }],
      hint: '|' + X + '| = 2 + <i>a</i> or |' + X + '| = 2 − <i>a</i>. When does one of these give only one solution?', solution: ['Three solutions needs 2 − <i>a</i> = 0, so <i>a</i> = <b>2</b>: then ' + X + ' = ±4 or 0.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '0 &lt; <i>a</i> &lt; 1, and exactly three of 2<i>a</i>, 3<i>a</i>, 4<i>a</i>, 6<i>a</i>, 12<i>a</i> are whole numbers. Find every possible <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ kind: 'set', answer: [1 / 3, 2 / 3] }],
      hint: '12<i>a</i> must be a whole number (it is a multiple of all the others), so <i>a</i> = ' + F('<i>k</i>', 12) + '.', solution: ['Try <i>a</i> = ' + F(1, 12) + ', ' + F(2, 12) + ', …, ' + F(11, 12) + ' and count.', '<i>a</i> = ' + F(1, 3) + ' or ' + F(2, 3) + ': then 3<i>a</i>, 6<i>a</i>, 12<i>a</i> are whole numbers but 2<i>a</i>, 4<i>a</i> are not.', '<i>a</i> = ' + F(1, 2) + ' gives four; ' + F(1, 4) + ' or ' + F(3, 4) + ' gives two; ' + F(1, 6) + ' or ' + F(5, 6) + ' gives two; others give one or none.'] },
    { id: 'j', level: 3, type: 'blanks', prompt: 'Find the smallest value of |' + X + ' − 1| + |' + X + ' − 3| + |' + X + ' − 8|.', template: '{0}', blanks: [{ answer: 7 }],
      hint: 'Think of distances on a number line. Where should ' + X + ' stand?', solution: ['At the middle point, ' + X + ' = 3: 2 + 0 + 5 = <b>7</b>.'] },
    { id: 'k', level: 3, type: 'proof', prompt: 'Show that ' + F(1, 2) + ' × ' + F(3, 4) + ' × ' + F(5, 6) + ' × … × ' + F(99, 100) + ' &lt; ' + F(1, 10) + '.',
      hint: 'Call the product <i>P</i>, and let <i>Q</i> = ' + F(2, 3) + ' × ' + F(4, 5) + ' × … × ' + F(100, 101) + '. Compare each factor of <i>P</i> with the matching factor of <i>Q</i>.',
      solution: ['Each fraction ' + F('<i>k</i>', '<i>k</i> + 1') + ' is less than the next one, ' + F('<i>k</i> + 1', '<i>k</i> + 2') + '. So ' + F(1, 2) + ' &lt; ' + F(2, 3) + ', ' + F(3, 4) + ' &lt; ' + F(4, 5) + ', …, and <i>P</i> &lt; <i>Q</i>.', '<i>P</i> × <i>Q</i> = ' + F(1, 2) + ' × ' + F(2, 3) + ' × ' + F(3, 4) + ' × … × ' + F(100, 101) + ' = ' + F(1, 101) + ' (telescoping).', 'So <i>P</i>² &lt; <i>P</i> × <i>Q</i> = ' + F(1, 101) + ' &lt; ' + F(1, 100) + ', and <i>P</i> &lt; ' + F(1, 10) + '.'],
      checklist: ['I introduced a partner product <i>Q</i> and showed <i>P</i> &lt; <i>Q</i> factor by factor.', 'I worked out <i>P</i> × <i>Q</i> by cancelling.', 'I used <i>P</i>² &lt; <i>P</i>×<i>Q</i> and took square roots carefully (everything is positive).'] },
  ],
  adult: '<b>Beyond Sec 1.</b> Olympiad-style problems written for this site in the spirit of the book\'s final section. Answers were checked by computer; proofs come with model answers.',
};

export default { s1t22, s1t23, s1t24, s1CZ };
