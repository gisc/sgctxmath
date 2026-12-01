// S1 Chapter 1 · Real Numbers — method page and two investigations. Original content, Singapore context.
import { frac } from '../../format.js';
import { numberLine, table, svg, T, INK } from './draw.js';

const F = (a, b) => frac(a, b);

// A straight road with blocks at given positions (metres) and an optional locker point.
function road(blocks, { P = null, label = 'Blocks along a straight road', unit = '', maxw = 520 } = {}) {
  const lo = Math.min(...blocks.map(b => b.x)), hi = Math.max(...blocks.map(b => b.x));
  const W = 520, L = 40, Rr = W - 40, sx = x => L + (x - lo) * (Rr - L) / ((hi - lo) || 1);
  let g = `<rect x="10" y="62" width="${W - 20}" height="18" rx="9" fill="#d6dbe6"/><path d="M20 71 H${W - 20}" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>`;
  blocks.forEach(b => {
    const x = sx(b.x);
    g += `<rect x="${x - 13}" y="22" width="26" height="36" rx="3" fill="#ffd27a" stroke="${INK}" stroke-width="2"/><path d="M${x - 7} 30 h5 M${x + 2} 30 h5 M${x - 7} 40 h5 M${x + 2} 40 h5" stroke="${INK}" stroke-width="2"/>`;
    g += T(x, 16, b.label, { size: 14 }) + (b.x !== undefined && unit ? T(x, 100, b.x + unit, { size: 13, fill: '#56627a' }) : '');
  });
  if (P !== null) { const x = sx(P); g += `<rect x="${x - 10}" y="60" width="20" height="22" rx="3" fill="#ff6b5b" stroke="${INK}" stroke-width="2"/>` + T(x, 118, 'P', { size: 15, fill: '#d6453a' }); }
  return svg(`0 0 ${W} 124`, g, label, `style="max-width:${maxw}px"`);
}

const s1M1 = {
  id: 's1M1',
  title: 'Method: Zero Points for Absolute Values',
  intro: 'When an expression has several absolute values, like |<i>x</i> + 1| + |<i>x</i> − 2|, cut the number line at the "zero points" and deal with one piece at a time.',
  skills: ['Find the zero points', 'Split the number line', 'Simplify piece by piece'],
  beyond: 'Beyond Sec 1',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>What is the zero-point method, and when can I use it?</b> The <b>zero point</b> of |<i>x</i> − <i>a</i>| is <i>x</i> = <i>a</i>, where the inside is 0. On one side of it the inside is negative, on the other side positive. Mark every zero point on the number line: they cut it into pieces. Inside each piece, every absolute value has a fixed sign, so you can remove the bars. Use it to simplify, to solve equations, and to find largest and smallest values.' },
  types: [
    {
      label: 'The method', title: 'Simplify |<i>x</i> + 1| + |<i>x</i> − 2|', icon: '🔧', idea: 'Case by case',
      master: {
        prompt: 'Simplify |<i>x</i> + 1| + |<i>x</i> − 2| for every value of <i>x</i>.',
        steps: [
          { why: 'Step 1: find the zero points.', text: '<i>x</i> + 1 = 0 at <i>x</i> = −1; <i>x</i> − 2 = 0 at <i>x</i> = 2.',
            art: () => numberLine(-3, 4, { points: [{ v: -1, label: '−1', color: '#7b61ff' }, { v: 2, label: '2', color: '#7b61ff' }], label: 'Zero points −1 and 2 cut the number line into three pieces' }) },
          { why: 'Step 2: they cut the line into 3 pieces.', text: '<i>x</i> &lt; −1, &nbsp; −1 ≤ <i>x</i> &lt; 2, &nbsp; <i>x</i> ≥ 2.' },
          { why: 'Step 3: remove the bars in each piece.', text: table(['Piece', '|<i>x</i> + 1|', '|<i>x</i> − 2|', 'Sum'], [['<i>x</i> &lt; −1', '−<i>x</i> − 1', '2 − <i>x</i>', '<b>−2<i>x</i> + 1</b>'], ['−1 ≤ <i>x</i> &lt; 2', '<i>x</i> + 1', '2 − <i>x</i>', '<b>3</b>'], ['<i>x</i> ≥ 2', '<i>x</i> + 1', '<i>x</i> − 2', '<b>2<i>x</i> − 1</b>']]) },
        ],
        tip: 'Each zero point belongs to exactly one piece (here we put it with the piece to its right). At a zero point the neighbouring formulas always give the same value, which is a good check: at <i>x</i> = 2, both 3 and 2<i>x</i> − 1 give 3.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'What are the zero points of |<i>x</i> − 3| + |2<i>x</i> + 1|?', template: '{0}', blanks: [{ kind: 'set', answer: [3, -0.5] }],
          hint: 'Set each inside equal to 0.', solution: ['<i>x</i> − 3 = 0 gives 3; 2<i>x</i> + 1 = 0 gives −' + F(1, 2) + '.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Simplify |<i>x</i> − 1| − |<i>x</i> + 5| when −5 &lt; <i>x</i> &lt; 1.', template: '{0}', blanks: [{ kind: 'expr', answer: '-2x-4', simplified: true }],
          hint: 'In this piece, <i>x</i> − 1 &lt; 0 and <i>x</i> + 5 &gt; 0.', solution: ['(1 − <i>x</i>) − (<i>x</i> + 5) = <b>−2<i>x</i> − 4</b>'] },
      ],
    },
    {
      label: 'Using it', title: 'Solving an equation', icon: '✔', idea: 'Case by case',
      master: {
        prompt: 'Solve |<i>x</i> − 12| = 2|<i>x</i> + 1| + 4.',
        steps: [
          { why: 'Zero points: 12 and −1.', text: 'Pieces: <i>x</i> &lt; −1, −1 ≤ <i>x</i> &lt; 12, <i>x</i> ≥ 12.' },
          { why: 'Solve in each piece, then keep only answers that lie in that piece.', text: '<i>x</i> &lt; −1: 12 − <i>x</i> = −2<i>x</i> − 2 + 4, so <i>x</i> = −10. It is less than −1 ✓' },
          { why: '', text: '−1 ≤ <i>x</i> &lt; 12: 12 − <i>x</i> = 2<i>x</i> + 2 + 4, so 3<i>x</i> = 6 and <i>x</i> = 2 ✓' },
          { why: '', text: '<i>x</i> ≥ 12: <i>x</i> − 12 = 2<i>x</i> + 6, so <i>x</i> = −18. Not ≥ 12 ✗ (reject).' },
          { why: 'Answer.', text: '<i>x</i> = <b>−10 or 2</b>.' },
        ],
        tip: 'The most common mistake is forgetting to check whether an answer lies in its own piece.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Solve |<i>x</i> − 3| + |<i>x</i> + 4| = 9.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [4, -5] }],
          hint: 'Zero points 3 and −4. In the middle piece the sum is always 7.', solution: ['<i>x</i> &lt; −4: −2<i>x</i> − 1 = 9, <i>x</i> = −5 ✓', '−4 ≤ <i>x</i> &lt; 3: 7 = 9, no solution.', '<i>x</i> ≥ 3: 2<i>x</i> + 1 = 9, <i>x</i> = 4 ✓', 'Answer: <b>4 or −5</b>'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'Find the largest value of |<i>x</i> − 1| − 4|<i>x</i> + 1|.', template: '{0}', blanks: [{ answer: 2, signed: true }],
      hint: 'Write the expression in each of the three pieces. Where does it go up, and where down?',
      solution: ['<i>x</i> &lt; −1: (1 − <i>x</i>) + 4(<i>x</i> + 1) = 3<i>x</i> + 5, increasing.', '−1 ≤ <i>x</i> &lt; 1: (1 − <i>x</i>) − 4(<i>x</i> + 1) = −5<i>x</i> − 3, decreasing.', '<i>x</i> ≥ 1: (<i>x</i> − 1) − 4(<i>x</i> + 1) = −3<i>x</i> − 5, decreasing.', 'So the largest value is at <i>x</i> = −1: <b>2</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Simplify |<i>x</i> − 3| + |<i>x</i> + 2| + |<i>x</i> − 1| when 1 ≤ <i>x</i> &lt; 3.', template: '{0}', blanks: [{ kind: 'expr', answer: 'x+4', simplified: true }],
      hint: 'Here <i>x</i> − 3 &lt; 0, <i>x</i> + 2 &gt; 0 and <i>x</i> − 1 ≥ 0.', solution: ['(3 − <i>x</i>) + (<i>x</i> + 2) + (<i>x</i> − 1) = <b><i>x</i> + 4</b>'] },
    { id: 'c', level: 3, type: 'blanks', prompt: 'Solve |2<i>x</i> − 1| + |<i>x</i> + 2| = 6.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [-7 / 3, 5 / 3] }],
      hint: 'Zero points ' + F(1, 2) + ' and −2.', solution: ['<i>x</i> &lt; −2: −3<i>x</i> − 1 = 6, <i>x</i> = −' + F(7, 3) + ' ✓', '−2 ≤ <i>x</i> &lt; ' + F(1, 2) + ': −<i>x</i> + 3 = 6, <i>x</i> = −3 ✗', '<i>x</i> ≥ ' + F(1, 2) + ': 3<i>x</i> + 1 = 6, <i>x</i> = ' + F(5, 3) + ' ✓', 'Answer: <b>−' + F(7, 3) + ' or ' + F(5, 3) + '</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find the smallest value of |<i>x</i> − 1| + |<i>x</i> − 2| + |<i>x</i> − 3| + |<i>x</i> − 4| + |<i>x</i> − 5|.', template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Five zero points: put <i>x</i> at the middle one.', solution: ['At <i>x</i> = 3: 2 + 1 + 0 + 1 + 2 = <b>6</b>. Moving away from 3 makes more terms grow than shrink.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'For which values of <i>x</i> is |<i>x</i> + 1| + |<i>x</i> − 2| = 3? Write an inequality.', template: '{0}', blanks: [{ kind: 'ineq', answer: '-1<=x<=2' }],
      hint: 'Look at the table in the worked example.', solution: ['The sum is 3 exactly on the middle piece, including both zero points.', 'Answer: <b>−1 ≤ <i>x</i> ≤ 2</b>'] },
    { id: 'f', level: 3, exam: true, type: 'blanks', prompt: 'Find the largest and smallest values of |<i>x</i> − 3| − |<i>x</i> + 5|.', template: 'Largest {0}, smallest {1}', blanks: [{ answer: 8, signed: true, label: 'largest' }, { answer: -8, signed: true, label: 'smallest' }],
      hint: 'For <i>x</i> ≤ −5 and <i>x</i> ≥ 3 the expression is constant.', solution: ['<i>x</i> &lt; −5: (3 − <i>x</i>) + (<i>x</i> + 5) = 8.', '−5 ≤ <i>x</i> &lt; 3: (3 − <i>x</i>) − (<i>x</i> + 5) = −2<i>x</i> − 2, from 8 down to −8.', '<i>x</i> ≥ 3: (<i>x</i> − 3) − (<i>x</i> + 5) = −8.', 'Largest <b>8</b>, smallest <b>−8</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Not in the MOE G3 syllabus (absolute value is Additional Mathematics, Sec 3–4). It is a clean introduction to case analysis and piecewise expressions.',
};

const s1E1 = {
  id: 's1E1',
  title: 'Investigation: Fold a Sheet of Paper to the Moon?',
  intro: 'A sheet of paper is about <b>0.1 mm</b> thick. Each fold doubles the thickness. The Moon is about <b>384 400 km</b> away. How many folds would reach it? Guess first, then work it out.',
  skills: ['Doubling', 'Powers of 2', 'Units and large numbers'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'Fold and record', icon: '📄', idea: 'Find the rule',
      master: {
        prompt: 'Wei Ming folds a sheet of A4 paper in half again and again. Fill in the table and find a rule for the thickness after <i>n</i> folds.',
        steps: [
          { why: 'Each fold doubles the number of layers.', text: table(['Folds <i>n</i>', '0', '1', '2', '3', '4', '5'], [['Layers', '1', '2', '4', '8', '16', '32'], ['Thickness (mm)', '0.1', '0.2', '0.4', '0.8', '1.6', '3.2']]) },
          { why: 'Write the pattern with a power.', text: 'Layers after <i>n</i> folds = 2<sup><i>n</i></sup>. Thickness = <b>0.1 × 2<sup><i>n</i></sup> mm</b>.' },
        ],
        tip: 'Doubling grows slowly at first and then explosively. That is the point of this investigation.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'How thick is the paper after 10 folds?', template: '{0} mm', blanks: [{ answer: 102.4 }],
          hint: '2<sup>10</sup> = 1024.', solution: ['0.1 × 1024 = <b>102.4 mm</b>, about the thickness of a thick dictionary.'] },
      ],
    },
    {
      label: 'Task 2', title: 'Taller than…', icon: '🏙', idea: 'Compare with powers of 2',
      master: {
        prompt: 'After how many folds would the paper be taller than (1) Wei Ming, about 1.6 m? (2) the towers of Marina Bay Sands, about 200 m?',
        steps: [
          { why: 'Change metres to millimetres.', text: '1.6 m = 1600 mm. We need 0.1 × 2<sup><i>n</i></sup> &gt; 1600, that is 2<sup><i>n</i></sup> &gt; 16 000.' },
          { why: 'Powers of 2: 2<sup>13</sup> = 8192, 2<sup>14</sup> = 16 384.', text: '(1) <b>14 folds</b> (1638.4 mm).' },
          { why: '200 m = 200 000 mm, so 2<sup><i>n</i></sup> &gt; 2 000 000.', text: '2<sup>20</sup> = 1 048 576 is too small; 2<sup>21</sup> = 2 097 152 is enough. (2) <b>21 folds</b>.' },
        ],
        tip: 'Useful landmarks: 2<sup>10</sup> = 1024 ≈ 1000, so 2<sup>20</sup> ≈ 1 million and 2<sup>30</sup> ≈ 1 billion.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Mount Everest is about 8849 m high. After how many folds would the paper be taller than Everest?', template: '{0} folds', blanks: [{ answer: 27 }],
          hint: '8849 m = 8 849 000 mm, so 2<sup><i>n</i></sup> &gt; 88 490 000. 2<sup>26</sup> = 67 108 864.', solution: ['2<sup>26</sup> = 67 108 864 &lt; 88 490 000 &lt; 2<sup>27</sup> = 134 217 728.', 'Answer: <b>27 folds</b>'] },
      ],
    },
    {
      label: 'Task 3', title: 'To the Moon', icon: '🌙', idea: 'Large numbers',
      master: {
        prompt: 'The Moon is about 384 400 km from the Earth. How many folds would make the paper reach it?',
        steps: [
          { why: 'Change km to mm: × 1000 × 1000.', text: '384 400 km = 384 400 000 000 mm = 3.844 × 10<sup>11</sup> mm.' },
          { why: 'Divide by the thickness of one sheet.', text: 'We need 2<sup><i>n</i></sup> &gt; 3.844 × 10<sup>12</sup>.' },
          { why: 'Use 2<sup>40</sup> ≈ 1.1 × 10<sup>12</sup>.', text: '2<sup>41</sup> ≈ 2.2 × 10<sup>12</sup> is too small; 2<sup>42</sup> ≈ 4.4 × 10<sup>12</sup> is enough. Only <b>42 folds</b>!' },
        ],
        tip: 'In real life you cannot fold a sheet of paper more than about 7 or 8 times: each fold halves the area and doubles the thickness, so the paper soon becomes a tiny thick block.',
      },
      practice: [
        { id: '3a', level: 2, type: 'mcq', prompt: 'Why can\'t a real sheet of A4 paper be folded 42 times?', options: ['Each fold halves the area, so after a few folds the paper is a tiny, thick block that will not bend.', 'Paper gets thinner each time it is folded.', 'The Moon is moving away too fast.', 'Paper can only be folded an even number of times.'], answer: 0,
          hint: 'Think about what happens to the length and width each time.', solution: ['After 7 folds there are 128 layers on an area 128 times smaller than the sheet. It is too thick and too small to fold again.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'A classic saying: "A stick one metre long; cut away half of what is left each day, and it is never used up." How much of the stick is left after 10 days?', template: '{0} m', blanks: [{ answer: 1 / 1024 }],
      hint: 'After 1 day ' + F(1, 2) + ' is left, after 2 days ' + F(1, 4) + '.', solution: ['After <i>n</i> days ' + F(1, '2<sup><i>n</i></sup>') + ' m is left.', 'After 10 days: <b>' + F(1, 1024) + ' m</b> (about 1 mm).'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'Work out ' + F(1, 2) + ' + ' + F(1, 4) + ' + ' + F(1, 8) + ' + … + ' + F(1, 1024) + '.', template: '{0}', blanks: [{ answer: 1023 / 1024 }],
      hint: 'It is the total cut away in 10 days. Use the previous question.', solution: ['Cut away = 1 − what is left = 1 − ' + F(1, 1024) + ' = <b>' + F(1023, 1024) + '</b>.'] },
    { id: 'c', level: 3, type: 'blanks', prompt: 'Let <i>S</i> = 1 + 2 + 2² + 2³ + … + 2<sup>20</sup>. Work out 2<i>S</i> − <i>S</i> to find <i>S</i>. Give your answer as a power of 2 minus a number, e.g. 2^20 - 1.', template: '<i>S</i> = {0}', blanks: [{ kind: 'expr', answer: '2^21-1' }],
      hint: '2<i>S</i> = 2 + 2² + … + 2<sup>21</sup>. Most terms cancel.', solution: ['2<i>S</i> − <i>S</i> = 2<sup>21</sup> − 1.', 'So <i>S</i> = <b>2<sup>21</sup> − 1</b> = 2 097 151.'] },
  ],
  adult: '<b>Syllabus link.</b> Powers and standard form are in MOE G3 Secondary 1–2 (indices are Sec 3). The investigation is about the growth of doubling, unit conversion and estimation with 2<sup>10</sup> ≈ 10<sup>3</sup>.',
};

const s1E2 = {
  id: 's1E2',
  title: 'Investigation: The Best Spot for a Parcel Locker',
  intro: 'A new road in Punggol has several HDB blocks along it. The town council will put <b>one parcel locker</b> P on the road. Where should it go so that the total walking distance from all the blocks is as small as possible?',
  skills: ['Distance on a line', 'The median', 'Absolute value as distance'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'Two blocks, then three', icon: '📦', idea: 'Try every position',
      master: {
        prompt: 'Blocks A<sub>1</sub>, A<sub>2</sub> and A<sub>3</sub> stand in that order along the road. Where should P go?',
        art: () => road([{ x: 0, label: 'A1' }, { x: 40, label: 'A2' }, { x: 100, label: 'A3' }], { P: 40, label: 'Three blocks along a road; the locker P at the middle block A2' }),
        steps: [
          { why: 'Start with 2 blocks.', text: 'With only A<sub>1</sub> and A<sub>3</sub>: anywhere between them, PA<sub>1</sub> + PA<sub>3</sub> = A<sub>1</sub>A<sub>3</sub>. Outside, it is longer. So any point between them is best.' },
          { why: 'Add the middle block.', text: 'Now add PA<sub>2</sub>. The outer pair is already as small as it can be anywhere between A<sub>1</sub> and A<sub>3</sub>; PA<sub>2</sub> is smallest (0) when P is at A<sub>2</sub>.' },
          { why: 'Conclusion.', text: 'Put P <b>at A<sub>2</sub></b>, the middle block. The total is A<sub>1</sub>A<sub>3</sub>.' },
        ],
        tip: 'Pair the blocks from the outside in: first and last, second and second-last, … Each pair is happy anywhere between its two blocks.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'Three blocks stand at 0 m, 250 m and 600 m along the road. What is the smallest total walking distance?', template: '{0} m', blanks: [{ answer: 600 }],
          hint: 'Put P at the middle block.', solution: ['P at 250 m: 250 + 0 + 350 = <b>600 m</b>, which equals the distance between the end blocks.'] },
      ],
    },
    {
      label: 'Task 2', title: 'Four blocks', icon: '📦', idea: 'Pair from the outside in',
      master: {
        prompt: 'Now there are 4 blocks A<sub>1</sub>, A<sub>2</sub>, A<sub>3</sub>, A<sub>4</sub> in order. Where can P go?',
        art: () => road([{ x: 0, label: 'A1' }, { x: 30, label: 'A2' }, { x: 70, label: 'A3' }, { x: 100, label: 'A4' }], { label: 'Four blocks along a road' }),
        steps: [
          { why: 'Pair the outside blocks.', text: 'PA<sub>1</sub> + PA<sub>4</sub> is smallest anywhere between A<sub>1</sub> and A<sub>4</sub>.' },
          { why: 'Pair the inside blocks.', text: 'PA<sub>2</sub> + PA<sub>3</sub> is smallest anywhere between A<sub>2</sub> and A<sub>3</sub>.' },
          { why: 'Both happen together.', text: 'P can be <b>anywhere from A<sub>2</sub> to A<sub>3</sub></b>. The total is A<sub>1</sub>A<sub>4</sub> + A<sub>2</sub>A<sub>3</sub>.' },
        ],
        tip: 'Odd number of blocks: the middle block. Even number: anywhere between the two middle blocks. Mathematicians call this the <b>median</b>; in symbols, |<i>x</i> − <i>m</i><sub>1</sub>| + |<i>x</i> − <i>m</i><sub>2</sub>| + … is smallest at the median.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Four blocks stand at 0 m, 300 m, 700 m and 1000 m. What is the smallest total walking distance?', template: '{0} m', blanks: [{ answer: 1400 }],
          hint: 'A<sub>1</sub>A<sub>4</sub> + A<sub>2</sub>A<sub>3</sub>.', solution: ['1000 + 400 = <b>1400 m</b>, for any P from 300 m to 700 m.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'Five blocks stand at 0 m, 300 m, 700 m, 1000 m and 1600 m. Where should P go, and what is the smallest total walking distance?', template: 'P at {0} m; total {1} m', blanks: [{ answer: 700 }, { answer: 2300 }],
      art: road([{ x: 0, label: 'A1' }, { x: 300, label: 'A2' }, { x: 700, label: 'A3' }, { x: 1000, label: 'A4' }, { x: 1600, label: 'A5' }], { unit: ' m', label: 'Five blocks at 0, 300, 700, 1000 and 1600 m' }),
      hint: 'Middle block. Then add the five distances.', solution: ['P at the middle block, 700 m.', '700 + 400 + 0 + 300 + 900 = <b>2300 m</b>.'] },
    { id: 'b', level: 3, type: 'blanks', prompt: 'Only some residents use the locker. Block A at 0 m has 4 users, block B at 500 m has 3 users, and block C at 900 m has 2 users. Each user walks to P and back once a day. Where should P go to make the total daily walking smallest, and what is that total?', template: 'P at {0} m; total {1} m', blanks: [{ answer: 500 }, { answer: 5600 }],
      hint: 'Treat it as 9 people standing on the road. Where is the middle (5th) person?', solution: ['List the users in order: 4 at 0 m, 3 at 500 m, 2 at 900 m. The 5th user is at 500 m, so P goes at <b>500 m</b>.', 'One-way total: 4 × 500 + 3 × 0 + 2 × 400 = 2800 m.', 'There and back: 2 × 2800 = <b>5600 m</b>.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Which value of <i>x</i> makes |<i>x</i> + 3| + |<i>x</i> − 1| + |<i>x</i> − 4| + |<i>x</i> − 8| as small as possible?', options: ['Any <i>x</i> from 1 to 4', 'Only <i>x</i> = 1', 'Only <i>x</i> = 2.5', 'Only <i>x</i> = 0'], answer: 0,
      hint: 'Four points −3, 1, 4, 8: anywhere between the middle two.', solution: ['The points in order are −3, 1, 4, 8. The middle two are 1 and 4, so <b>any <i>x</i> from 1 to 4</b> works. (Value: 11 + 3 = 14.)'] },
  ],
  adult: '<b>Syllabus link.</b> The median appears in MOE G3 Secondary 2 statistics. This investigation shows a lovely geometric meaning of the median: it minimises the total distance. The weighted version is how real facilities are placed.',
};

export default { s1M1, s1E1, s1E2 };
