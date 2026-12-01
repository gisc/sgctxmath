// S1 Chapter 3 · Simultaneous Equations — topics 14–16 (a Sec 2 topic in Singapore). Original content.
import { frac } from '../../format.js';
import { svg, T, INK } from './draw.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>', Y = '<i>y</i>';
const sysT = (a, b) => `<br>${a},<br>${b}<br>`;
const XY = '(' + X + ', ' + Y + ') = {0}';

// Big rectangle: 3 small rectangles standing in a row on top, 2 lying below (as in s1t16).
function rects() {
  const s = 8, w = 10 * s, L = 15 * s, x0 = 20, y0 = 14;
  let g = '';
  for (let i = 0; i < 3; i++) g += `<rect x="${x0 + i * w}" y="${y0}" width="${w}" height="${L}" fill="#cdeffd" stroke="${INK}" stroke-width="2.5"/>`;
  for (let i = 0; i < 2; i++) g += `<rect x="${x0 + i * L}" y="${y0 + L}" width="${L}" height="${w}" fill="#ffe3a6" stroke="${INK}" stroke-width="2.5"/>`;
  const H = L + w;
  g += `<path d="M${x0 + 3 * w + 16} ${y0} v${H}" stroke="#4b4fc9" stroke-width="2"/><path d="M${x0 + 3 * w + 10} ${y0} h12 M${x0 + 3 * w + 10} ${y0 + H} h12" stroke="#4b4fc9" stroke-width="2"/>` + T(x0 + 3 * w + 44, y0 + H / 2 + 6, '25 cm', { size: 16, fill: '#4b4fc9' });
  return svg(`0 0 ${x0 + 3 * w + 90} ${y0 + H + 14}`, g, 'A large rectangle made of five identical small rectangles: three standing upright side by side on top, two lying flat end to end below; the total height is 25 cm', 'style="max-width:340px"');
}

const s1t14 = {
  id: 's1t14',
  title: 'Solving Simultaneous Equations',
  beyond: 'Sec 2 topic',
  intro: 'Two unknowns need two equations. Get rid of one unknown, by substituting or by adding and subtracting the equations, and you are back to a single linear equation.',
  skills: ['Substitution', 'Elimination', 'Equations with fractions', 'Equations with absolute values'],
  types: [
    {
      title: 'Substitution', idea: 'Replace one unknown',
      master: {
        prompt: 'Solve ' + sysT(Y + ' = 2' + X + ' − 1', '3' + X + ' + 2' + Y + ' = 12.'),
        steps: [
          { why: 'The first equation already says what ' + Y + ' is. Put it into the second.', text: '3' + X + ' + 2(2' + X + ' − 1) = 12.' },
          { why: 'Now there is one unknown.', text: '7' + X + ' − 2 = 12, so ' + X + ' = 2.' },
          { why: 'Go back for ' + Y + ', then check in both equations.', text: Y + ' = 2(2) − 1 = 3. Check: 6 + 6 = 12 ✓. Answer: <b>(2, 3)</b>.' },
        ],
        tip: 'Substitution is quickest when one equation already reads ' + Y + ' = … or ' + X + ' = …, or has a coefficient of 1.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'Solve ' + X + ' + ' + Y + ' = 7 and ' + X + ' − ' + Y + ' = 1.', template: XY, blanks: [{ kind: 'pair', answer: [4, 3] }],
          hint: X + ' = ' + Y + ' + 1.', solution: ['(' + Y + ' + 1) + ' + Y + ' = 7, so ' + Y + ' = 3 and ' + X + ' = 4: <b>(4, 3)</b>.'] },
        { id: '1b', level: 1, type: 'blanks', prompt: 'Solve ' + X + ' = 3' + Y + ' + 1 and 2' + X + ' − 5' + Y + ' = 4.', template: XY, blanks: [{ kind: 'pair', answer: [7, 2] }],
          hint: '2(3' + Y + ' + 1) − 5' + Y + ' = 4.', solution: [Y + ' + 2 = 4, so ' + Y + ' = 2 and ' + X + ' = 7: <b>(7, 2)</b>.'] },
      ],
    },
    {
      title: 'Elimination', idea: 'Match a coefficient, then add or subtract',
      master: {
        prompt: 'Solve ' + sysT('3' + X + ' + 4' + Y + ' = 10', '5' + X + ' − 2' + Y + ' = 8.'),
        steps: [
          { why: 'Make the ' + Y + ' coefficients opposite: double the second equation.', text: '10' + X + ' − 4' + Y + ' = 16.' },
          { why: 'Add it to the first; the ' + Y + ' terms cancel.', text: '13' + X + ' = 26, so ' + X + ' = 2.' },
          { why: 'Substitute back and check.', text: '6 + 4' + Y + ' = 10, so ' + Y + ' = 1. Check: 10 − 2 = 8 ✓. Answer: <b>(2, 1)</b>.' },
        ],
        tip: 'Same sign on the matched terms → subtract. Opposite signs → add.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Solve 2' + X + ' + 3' + Y + ' = 12 and 2' + X + ' − ' + Y + ' = 4.', template: XY, blanks: [{ kind: 'pair', answer: [3, 2] }],
          hint: 'Subtract: the 2' + X + ' terms cancel.', solution: ['4' + Y + ' = 8, so ' + Y + ' = 2; 2' + X + ' = 6, ' + X + ' = 3: <b>(3, 2)</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Solve 4' + X + ' − 3' + Y + ' = 1 and 3' + X + ' + 2' + Y + ' = 22.', template: XY, blanks: [{ kind: 'pair', answer: [4, 5] }],
          hint: 'Multiply by 2 and by 3 so the ' + Y + ' terms become −6' + Y + ' and +6' + Y + '.', solution: ['8' + X + ' − 6' + Y + ' = 2 and 9' + X + ' + 6' + Y + ' = 66.', 'Add: 17' + X + ' = 68, ' + X + ' = 4; then ' + Y + ' = 5: <b>(4, 5)</b>.'] },
      ],
    },
    {
      title: 'Equations with fractions', idea: 'Tidy up first',
      master: {
        prompt: 'Solve ' + sysT(F(X, 2) + ' + ' + F(Y, 3) + ' = 4', F(X, 4) + ' = ' + F(Y, 6) + '.'),
        steps: [
          { why: 'Clear each equation of fractions separately.', text: '× 6: 3' + X + ' + 2' + Y + ' = 24. &nbsp; × 12: 3' + X + ' = 2' + Y + '.' },
          { why: 'Substitute 2' + Y + ' = 3' + X + '.', text: '3' + X + ' + 3' + X + ' = 24, so ' + X + ' = 4.' },
          { why: 'Then ' + Y + '.', text: '2' + Y + ' = 12, ' + Y + ' = 6. Answer: <b>(4, 6)</b>.' },
        ],
        tip: 'Rewrite each equation in the neat form <i>a</i>' + X + ' + <i>b</i>' + Y + ' = <i>c</i> before you start eliminating.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'Solve ' + F(X + ' + ' + Y, 2) + ' = 3 and ' + F(X + ' − ' + Y, 3) + ' = 1.', template: XY, blanks: [{ kind: 'pair', answer: [4.5, 1.5] }],
          hint: X + ' + ' + Y + ' = 6 and ' + X + ' − ' + Y + ' = 3.', solution: ['Add: 2' + X + ' = 9, ' + X + ' = 4.5; ' + Y + ' = 1.5.'] },
      ],
    },
    {
      title: 'Equations with absolute values', idea: 'Case by case',
      master: {
        prompt: 'Solve |' + X + '| + ' + Y + ' = 4 and ' + X + ' − ' + Y + ' = 2.',
        steps: [
          { why: 'Case ' + X + ' ≥ 0: |' + X + '| = ' + X + '.', text: X + ' + ' + Y + ' = 4 and ' + X + ' − ' + Y + ' = 2 give ' + X + ' = 3, ' + Y + ' = 1. ' + X + ' ≥ 0 ✓' },
          { why: 'Case ' + X + ' &lt; 0: |' + X + '| = −' + X + '.', text: '−' + X + ' + ' + Y + ' = 4 and ' + X + ' − ' + Y + ' = 2. Adding gives 0 = 6: impossible.' },
          { why: 'Answer.', text: 'Only <b>(3, 1)</b>.' },
        ],
        tip: 'Each case is an ordinary pair of equations. Keep an answer only if it fits its own case.',
      },
      practice: [
        { id: '4a', level: 3, type: 'mcq', prompt: 'How many solutions does |' + X + '| + |' + Y + '| = 5, ' + X + ' − ' + Y + ' = 1 have?', options: ['0', '1', '2', '4'], answer: 2,
          hint: 'Try the four sign cases for ' + X + ' and ' + Y + '.', solution: ['Both ≥ 0: (3, 2) ✓.', 'Both &lt; 0: −' + X + ' − ' + Y + ' = 5 with ' + X + ' − ' + Y + ' = 1 gives (−2, −3) ✓.', 'Mixed signs lead to 5 = 1 or −5 = 1: impossible.', '<b>2</b> solutions.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Solve ' + Y + ' = ' + X + ' + 2 and 2' + X + ' + ' + Y + ' = 11.', template: XY, blanks: [{ kind: 'pair', answer: [3, 5] }],
      hint: 'Substitute.', solution: ['3' + X + ' + 2 = 11, ' + X + ' = 3, ' + Y + ' = 5.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Solve 5' + X + ' + 2' + Y + ' = 11 and 3' + X + ' − 2' + Y + ' = 13.', template: XY, blanks: [{ kind: 'pair', answer: [3, -2] }],
      hint: 'Add.', solution: ['8' + X + ' = 24, ' + X + ' = 3; 2' + Y + ' = −4, ' + Y + ' = −2.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Solve 3' + X + ' − 2' + Y + ' = 7 and 4' + X + ' + 3' + Y + ' = 15.', template: XY, blanks: [{ kind: 'pair', answer: [3, 1] }],
      hint: '× 3 and × 2, then add.', solution: ['9' + X + ' − 6' + Y + ' = 21, 8' + X + ' + 6' + Y + ' = 30.', '17' + X + ' = 51, ' + X + ' = 3, ' + Y + ' = 1.'] },
    { id: 'd', level: 1, type: 'blanks', prompt: X + ' : ' + Y + ' = 2 : 3 and ' + X + ' + ' + Y + ' = 20. Find ' + X + ' and ' + Y + '.', template: XY, blanks: [{ kind: 'pair', answer: [8, 12] }],
      hint: 'Let ' + X + ' = 2<i>k</i>, ' + Y + ' = 3<i>k</i>.', solution: ['5<i>k</i> = 20, <i>k</i> = 4: (8, 12).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Solve ' + F(X + ' + ' + Y, 3) + ' = ' + F(X + ' − ' + Y, 2) + ' = 2.', template: XY, blanks: [{ kind: 'pair', answer: [5, 1] }],
      hint: 'This says ' + X + ' + ' + Y + ' = 6 and ' + X + ' − ' + Y + ' = 4.', solution: [X + ' = 5, ' + Y + ' = 1.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Solve 0.2' + X + ' + 0.3' + Y + ' = 1.3 and ' + X + ' − ' + Y + ' = 4.', template: XY, blanks: [{ kind: 'pair', answer: [5, 1] }],
      hint: '× 10: 2' + X + ' + 3' + Y + ' = 13; then ' + X + ' = ' + Y + ' + 4.', solution: ['2' + Y + ' + 8 + 3' + Y + ' = 13, ' + Y + ' = 1, ' + X + ' = 5.'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: '2' + X + ' + ' + Y + ' = 7 and ' + X + ' + 2' + Y + ' = 8. Without finding ' + X + ' and ' + Y + ', find ' + X + ' + ' + Y + '.', template: X + ' + ' + Y + ' = {0}', blanks: [{ answer: 5 }],
      hint: 'Add the equations.', solution: ['3' + X + ' + 3' + Y + ' = 15, so ' + X + ' + ' + Y + ' = <b>5</b>.'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: 'Solve 2025' + X + ' + 2026' + Y + ' = 2027 and 2026' + X + ' + 2025' + Y + ' = 2024.', template: XY, blanks: [{ kind: 'pair', answer: [-1, 2] }],
      hint: 'Add the equations, then subtract them.', solution: ['Add: 4051(' + X + ' + ' + Y + ') = 4051, so ' + X + ' + ' + Y + ' = 1.', 'Subtract: −' + X + ' + ' + Y + ' = 3.', X + ' = −1, ' + Y + ' = 2.'] },
  ],
  adult: '<b>Syllabus link.</b> Simultaneous linear equations in two variables are in MOE G3 <b>Secondary 2</b>; the book introduces them in Sec 1. The absolute-value case goes further.',
};

const s1t15 = {
  id: 's1t15',
  title: 'Simultaneous Equations with Unknown Constants',
  beyond: 'Sec 2 topic',
  intro: 'Letters such as <i>a</i> and <i>b</i> again stand for fixed unknown numbers. A known solution, a mistake someone made, or the number of solutions gives you equations for them.',
  skills: ['Using a known solution', 'Wrong-solution problems', 'How many solutions?'],
  types: [
    {
      title: 'Using a known solution', idea: 'Substitute the solution',
      master: {
        prompt: 'The pairs ' + sysT('2' + X + ' + ' + Y + ' = 5, &nbsp; <i>a</i>' + X + ' − ' + Y + ' = 7', X + ' − ' + Y + ' = 1, &nbsp; ' + X + ' + <i>b</i>' + Y + ' = 4') + 'have the same solution. Find <i>a</i> and <i>b</i>.',
        steps: [
          { why: 'The shared solution satisfies all four equations. Two of them have no unknown constants: solve those together.', text: '2' + X + ' + ' + Y + ' = 5 and ' + X + ' − ' + Y + ' = 1 give 3' + X + ' = 6, so (2, 1).' },
          { why: 'Substitute into the other two.', text: '2<i>a</i> − 1 = 7, so <i>a</i> = <b>4</b>. &nbsp; 2 + <i>b</i> = 4, so <i>b</i> = <b>2</b>.' },
        ],
        tip: 'Regroup: first pair up the equations you can solve, then use the result in the rest.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: X + ' = 2, ' + Y + ' = −1 solves <i>a</i>' + X + ' + 3' + Y + ' = 5 and 2' + X + ' − <i>b</i>' + Y + ' = 7. Find <i>a</i> and <i>b</i>.', template: '<i>a</i> = {0}, <i>b</i> = {1}', blanks: [{ answer: 4, signed: true, label: 'a' }, { answer: 3, signed: true, label: 'b' }],
          hint: '2<i>a</i> − 3 = 5 and 4 + <i>b</i> = 7.', solution: ['<i>a</i> = 4, <i>b</i> = 3.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: '(2, 1) solves <i>a</i>' + X + ' + <i>b</i>' + Y + ' = 7 and <i>b</i>' + X + ' + <i>a</i>' + Y + ' = 8. Find <i>a</i> and <i>b</i>.', template: '<i>a</i> = {0}, <i>b</i> = {1}', blanks: [{ answer: 2, signed: true, label: 'a' }, { answer: 3, signed: true, label: 'b' }],
          hint: '2<i>a</i> + <i>b</i> = 7 and 2<i>b</i> + <i>a</i> = 8: a new pair of simultaneous equations.', solution: ['From the first, <i>b</i> = 7 − 2<i>a</i>; then 14 − 4<i>a</i> + <i>a</i> = 8, so <i>a</i> = 2 and <i>b</i> = 3.'] },
      ],
    },
    {
      title: 'Wrong-solution problems', idea: 'Each mistake leaves one equation untouched',
      master: {
        prompt: 'Solving ' + sysT('<i>a</i>' + X + ' + 5' + Y + ' = 15 &nbsp;(1)', '4' + X + ' − <i>b</i>' + Y + ' = −2 &nbsp;(2)') + 'Wei Ming misread <i>a</i> and got (−3, −1). Aisyah misread <i>b</i> and got (5, 4). Find <i>a</i>, <i>b</i> and the correct solution.',
        steps: [
          { why: 'Wei Ming misread only <i>a</i>, so equation (2) was copied correctly: his answer fits (2).', text: '4(−3) − <i>b</i>(−1) = −2, so <i>b</i> = <b>10</b>.' },
          { why: 'Aisyah misread only <i>b</i>, so her answer fits (1).', text: '5<i>a</i> + 20 = 15, so <i>a</i> = <b>−1</b>.' },
          { why: 'Solve the real pair: −' + X + ' + 5' + Y + ' = 15 and 4' + X + ' − 10' + Y + ' = −2.', text: 'Double (1): −2' + X + ' + 10' + Y + ' = 30. Add: 2' + X + ' = 28, ' + X + ' = 14; then 5' + Y + ' = 29, ' + Y + ' = ' + F(29, 5) + '.' },
        ],
        tip: 'Ask: which equation did this person copy correctly? Their wrong answer still satisfies that one.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Leo solved <i>a</i>' + X + ' + ' + Y + ' = 5 and 2' + X + ' − <i>b</i>' + Y + ' = 1. He copied <i>a</i> correctly but misread <i>b</i>, and got (1, 2). Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: 3, signed: true }],
          hint: 'His answer fits the first equation.', solution: ['<i>a</i> + 2 = 5, so <i>a</i> = <b>3</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Same equations. The correct solution has ' + X + ' = 2. Find <i>b</i>.', template: '<i>b</i> = {0}', blanks: [{ answer: -3, signed: true }],
          hint: 'With <i>a</i> = 3: 6 + ' + Y + ' = 5.', solution: [Y + ' = −1; then 4 + <i>b</i> = 1, so <i>b</i> = <b>−3</b>.'] },
      ],
    },
    {
      title: 'How many solutions?', idea: 'Parallel lines never meet',
      master: {
        prompt: 'For ' + sysT(X + ' + 2' + Y + ' = 3', '2' + X + ' + <i>k</i>' + Y + ' = <i>c</i>,') + 'when is there exactly one solution, no solution, or infinitely many?',
        steps: [
          { why: 'Double the first: 2' + X + ' + 4' + Y + ' = 6. Compare it with the second.', text: 'If <i>k</i> ≠ 4, the ' + Y + ' terms differ and elimination works: <b>exactly one</b> solution.' },
          { why: 'If <i>k</i> = 4, subtracting gives 0 = <i>c</i> − 6.', text: '<i>k</i> = 4, <i>c</i> ≠ 6: <b>no solution</b>.' },
          { why: '', text: '<i>k</i> = 4, <i>c</i> = 6: the two equations are the same, so <b>infinitely many</b>.' },
        ],
        tip: 'When the ' + X + ' and ' + Y + ' parts of one equation are a multiple of the other\'s, there is either no solution or infinitely many. It depends on the numbers on the right.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: '3' + X + ' − ' + Y + ' = 2 and 6' + X + ' + <i>m</i>' + Y + ' = 5 have no solution. Find <i>m</i>.', template: '<i>m</i> = {0}', blanks: [{ answer: -2, signed: true }],
          hint: 'The left side of the second must be double the first.', solution: ['<i>m</i> = −2. Then 6' + X + ' − 2' + Y + ' = 4 and = 5 cannot both hold ✓'] },
        { id: '3b', level: 2, type: 'blanks', prompt: '<i>a</i>' + X + ' + 2' + Y + ' = 4 and 3' + X + ' + 6' + Y + ' = 12 have infinitely many solutions. Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: 1 }],
          hint: 'The second is 3 times the first.', solution: ['3<i>a</i> = 3, so <i>a</i> = <b>1</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '(1, −1) solves 2' + X + ' + <i>a</i>' + Y + ' = 5. Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: -3, signed: true }],
      hint: '2 − <i>a</i> = 5.', solution: ['<i>a</i> = −3'] },
    { id: 'b', level: 2, type: 'blanks', prompt: X + ' = 3, ' + Y + ' = 2 solves <i>m</i>' + X + ' − <i>n</i>' + Y + ' = 5 and <i>n</i>' + X + ' + <i>m</i>' + Y + ' = 12. Find <i>m</i> and <i>n</i>.', template: '<i>m</i> = {0}, <i>n</i> = {1}', blanks: [{ answer: 3, signed: true, label: 'm' }, { answer: 2, signed: true, label: 'n' }],
      hint: '3<i>m</i> − 2<i>n</i> = 5 and 2<i>m</i> + 3<i>n</i> = 12.', solution: ['× 3 and × 2: 9<i>m</i> − 6<i>n</i> = 15, 4<i>m</i> + 6<i>n</i> = 24.', '13<i>m</i> = 39: <i>m</i> = 3, <i>n</i> = 2.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'The solution of ' + X + ' + ' + Y + ' = 5<i>k</i>, ' + X + ' − ' + Y + ' = <i>k</i> also satisfies 2' + X + ' + 3' + Y + ' = 12. Find <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ answer: 1 }],
      hint: 'Solve in terms of <i>k</i>: ' + X + ' = 3<i>k</i>, ' + Y + ' = 2<i>k</i>.', solution: ['6<i>k</i> + 6<i>k</i> = 12, <i>k</i> = 1.'] },
    { id: 'd', level: 1, type: 'mcq', prompt: X + ' + ' + Y + ' = 3 and 2' + X + ' + 2' + Y + ' = <i>k</i> have no solution. Which is true?', options: ['<i>k</i> ≠ 6', '<i>k</i> = 6', '<i>k</i> = 3', '<i>k</i> can be anything'], answer: 0,
      hint: 'Double the first equation.', solution: ['2' + X + ' + 2' + Y + ' = 6. If <i>k</i> ≠ 6 there is no solution; if <i>k</i> = 6, infinitely many.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In the solution of 2' + X + ' + 3' + Y + ' = <i>k</i>, 3' + X + ' + 5' + Y + ' = <i>k</i> + 2, the values of ' + X + ' and ' + Y + ' are opposite numbers. Find <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ answer: 2, signed: true }],
      hint: 'Put ' + Y + ' = −' + X + ' into both.', solution: ['−' + X + ' = <i>k</i> and −2' + X + ' = <i>k</i> + 2.', 'So 2<i>k</i> = <i>k</i> + 2, <i>k</i> = 2.'] },
    { id: 'f', level: 1, type: 'blanks', prompt: 'How many pairs of positive integers solve 2' + X + ' + ' + Y + ' = 7?', template: '{0}', blanks: [{ answer: 3 }],
      hint: 'Try ' + X + ' = 1, 2, 3.', solution: ['(1, 5), (2, 3), (3, 1): <b>3</b>.'] },
    { id: 'g', level: 3, exam: true, type: 'blanks', prompt: 'For <i>a</i>' + X + ' + ' + Y + ' = 10 and ' + X + ' + <i>b</i>' + Y + ' = 7, Chloe misread <i>a</i> and got (1, 6); Arjun misread <i>b</i> and got (−1, 12). Find the correct solution.', template: XY, blanks: [{ kind: 'pair', answer: [3, 4] }],
      hint: 'Chloe\'s answer fits the second equation; Arjun\'s fits the first.', solution: ['1 + 6<i>b</i> = 7: <i>b</i> = 1. &nbsp; −<i>a</i> + 12 = 10: <i>a</i> = 2.', '2' + X + ' + ' + Y + ' = 10 and ' + X + ' + ' + Y + ' = 7: (3, 4).'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: 'For <i>k</i>' + X + ' + 2' + Y + ' = 1 and 2' + X + ' + <i>k</i>' + Y + ' = 1, find the value of <i>k</i> that gives infinitely many solutions, and the value that gives none.', template: 'infinitely many: <i>k</i> = {0}; none: <i>k</i> = {1}', blanks: [{ answer: 2, signed: true, label: 'infinitely many' }, { answer: -2, signed: true, label: 'none' }],
      hint: 'The ' + X + ', ' + Y + ' parts must be multiples: <i>k</i>² = 4.', solution: ['<i>k</i> = 2: both read 2' + X + ' + 2' + Y + ' = 1, infinitely many.', '<i>k</i> = −2: −2' + X + ' + 2' + Y + ' = 1 and 2' + X + ' − 2' + Y + ' = 1; adding gives 0 = 2, none.'] },
  ],
  adult: '<b>Syllabus link.</b> Extends Sec 2 simultaneous equations with parameters. Counting solutions links to the graphs of two straight lines (meeting, parallel, or the same line), met in Sec 2.',
};

const s1t16 = {
  id: 's1t16',
  title: 'Simultaneous Equations in Real Life',
  beyond: 'Sec 2 topic',
  intro: 'When a problem has two unknown amounts and gives two facts, use two letters and two equations. It is often easier than squeezing everything into one letter.',
  skills: ['Prices and tickets', 'Journeys', 'Shapes made of rectangles', 'Puzzles from long ago'],
  types: [
    {
      title: 'Prices and tickets', icon: '🍛', idea: 'One equation per fact',
      master: {
        prompt: 'At a hawker centre, 3 plates of chicken rice and 2 plates of nasi lemak cost $21. 2 plates of chicken rice and 3 plates of nasi lemak cost $19. Find the price of each.',
        steps: [
          { why: 'Chicken rice $<i>c</i>, nasi lemak $<i>n</i>.', text: '3<i>c</i> + 2<i>n</i> = 21 and 2<i>c</i> + 3<i>n</i> = 19.' },
          { why: 'A neat trick: add, then subtract.', text: 'Add: 5(<i>c</i> + <i>n</i>) = 40, so <i>c</i> + <i>n</i> = 8. Subtract: <i>c</i> − <i>n</i> = 2.' },
          { why: 'Solve and check.', text: '<i>c</i> = <b>5</b>, <i>n</i> = <b>3</b>. Check: 15 + 6 = 21 ✓, 10 + 9 = 19 ✓' },
        ],
        tip: 'When the coefficients swap places (3, 2 and 2, 3), adding and subtracting the equations is the fastest route.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: '2 pens and 3 notebooks cost $13. 4 pens and 1 notebook cost $11. Find the price of a pen and of a notebook.', template: 'pen ${0}, notebook ${1}', blanks: [{ answer: 2, label: 'pen' }, { answer: 3, label: 'notebook' }],
          hint: 'From the second, <i>n</i> = 11 − 4<i>p</i>.', solution: ['2<i>p</i> + 33 − 12<i>p</i> = 13, <i>p</i> = 2, <i>n</i> = 3.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'At the Science Centre, 2 adult and 3 child tickets cost $68; 3 adult and 2 child tickets cost $77. Find each price.', template: 'adult ${0}, child ${1}', blanks: [{ answer: 19, label: 'adult' }, { answer: 10, label: 'child' }],
          hint: 'Add: 5(<i>a</i> + <i>c</i>) = 145. Subtract: <i>a</i> − <i>c</i> = 9.', solution: ['<i>a</i> + <i>c</i> = 29, <i>a</i> − <i>c</i> = 9: <i>a</i> = 19, <i>c</i> = 10.'] },
      ],
    },
    {
      title: 'Journeys', icon: '⛴️', idea: 'With and against',
      master: {
        prompt: 'A boat goes 48 km downstream in 3 hours and returns upstream in 4 hours. Find its speed in still water and the speed of the current.',
        steps: [
          { why: 'Boat <i>b</i> km/h, current <i>c</i> km/h. Downstream the speeds add; upstream they subtract.', text: '3(<i>b</i> + <i>c</i>) = 48 and 4(<i>b</i> − <i>c</i>) = 48.' },
          { why: 'Simplify.', text: '<i>b</i> + <i>c</i> = 16, <i>b</i> − <i>c</i> = 12.' },
          { why: 'Add and subtract.', text: '<i>b</i> = <b>14 km/h</b>, <i>c</i> = <b>2 km/h</b>.' },
        ],
        tip: 'The same idea works for runners on a track (same direction: speeds subtract; opposite: speeds add) and for planes with wind.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Two runners on a 400 m track meet every 200 seconds when running in the same direction, and every 40 seconds in opposite directions. Find their speeds.', template: 'faster {0} m/s, slower {1} m/s', blanks: [{ answer: 6, label: 'faster' }, { answer: 4, label: 'slower' }],
          hint: 'Same direction: the faster gains one lap, so 200(<i>u</i> − <i>v</i>) = 400. Opposite: 40(<i>u</i> + <i>v</i>) = 400.', solution: ['<i>u</i> − <i>v</i> = 2, <i>u</i> + <i>v</i> = 10.', '<i>u</i> = 6, <i>v</i> = 4.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'A plane flies 1200 km in 2 hours with the wind and takes 3 hours to fly back against it. Find the plane\'s speed in still air and the wind speed.', template: 'plane {0} km/h, wind {1} km/h', blanks: [{ answer: 500, label: 'plane' }, { answer: 100, label: 'wind' }],
          hint: '<i>p</i> + <i>w</i> = 600, <i>p</i> − <i>w</i> = 400.', solution: ['<i>p</i> = 500, <i>w</i> = 100.'] },
      ],
    },
    {
      title: 'Shapes made of rectangles', icon: '▭', idea: 'Read two equal lengths from the picture',
      master: {
        prompt: 'Five identical small rectangles make one large rectangle: three stand upright side by side, and two lie flat end to end below them. The large rectangle is 25 cm tall. Find the length and width of a small rectangle.',
        art: rects,
        steps: [
          { why: 'Let each small rectangle be <i>L</i> cm long and <i>w</i> cm wide.', text: 'Across the top: 3 widths. Across the bottom: 2 lengths. Both are the width of the large rectangle: 3<i>w</i> = 2<i>L</i>.' },
          { why: 'Up the side: one length (standing) and one width (lying).', text: '<i>L</i> + <i>w</i> = 25.' },
          { why: 'Solve.', text: '<i>L</i> = 1.5<i>w</i>, so 2.5<i>w</i> = 25: <i>w</i> = <b>10 cm</b>, <i>L</i> = <b>15 cm</b>.' },
        ],
        tip: 'Look for two different ways to measure the same side. Each gives an equation.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'Two identical rectangles stand upright side by side. A third identical rectangle lies flat on top of them, exactly covering their tops. The whole shape is 36 cm tall. Find the length and width of one rectangle.', template: 'length {0} cm, width {1} cm', blanks: [{ answer: 24, label: 'length' }, { answer: 12, label: 'width' }],
          hint: 'Width of the shape: <i>L</i> = 2<i>w</i>. Height: <i>L</i> + <i>w</i> = 36.', solution: ['3<i>w</i> = 36: <i>w</i> = 12, <i>L</i> = 24.'] },
      ],
    },
    {
      title: 'Puzzles from long ago', icon: '📜', idea: 'Old puzzles, two letters',
      master: {
        prompt: 'A classic puzzle: a rope is used to measure a log. The rope is 4.5 m longer than the log. Folded in half, the rope is 1 m shorter than the log. How long are the rope and the log?',
        steps: [
          { why: 'Rope ' + X + ' m, log ' + Y + ' m.', text: X + ' − ' + Y + ' = 4.5 and ' + Y + ' − ' + F(X, 2) + ' = 1.' },
          { why: 'Add the equations.', text: F(X, 2) + ' = 5.5, so ' + X + ' = 11.' },
          { why: 'Then the log.', text: Y + ' = 6.5. Rope <b>11 m</b>, log <b>6.5 m</b>. Check: half the rope is 5.5, 1 m shorter ✓' },
        ],
        tip: 'Turn each sentence into one equation, and say in words what each letter means.',
      },
      practice: [
        { id: '4a', level: 1, type: 'blanks', prompt: 'Some fishermen share their catch. If each gets 3 fish, 2 are left over; if each gets 4, they are 3 short. How many fishermen and fish?', template: '{0} fishermen, {1} fish', blanks: [{ answer: 5, label: 'fishermen' }, { answer: 17, label: 'fish' }],
          hint: '<i>f</i> = 3<i>p</i> + 2 and <i>f</i> = 4<i>p</i> − 3.', solution: ['3<i>p</i> + 2 = 4<i>p</i> − 3: <i>p</i> = 5, <i>f</i> = 17.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Two numbers add up to 40 and differ by 8. Find them.', template: '{0} and {1}', blanks: [{ answer: 24, label: 'larger' }, { answer: 16, label: 'smaller' }],
      hint: 'Add and subtract.', solution: ['24 and 16.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A class of 40 has 4 more boys than girls. How many boys and girls?', template: '{0} boys, {1} girls', blanks: [{ answer: 22, label: 'boys' }, { answer: 18, label: 'girls' }],
      hint: '<i>b</i> + <i>g</i> = 40, <i>b</i> − <i>g</i> = 4.', solution: ['22 boys, 18 girls.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'The digits of a two-digit number add up to 9. Swapping the digits makes the number 27 bigger. Find the number.', template: '{0}', blanks: [{ answer: 36 }],
      hint: 'Tens <i>t</i>, ones <i>u</i>: (10<i>u</i> + <i>t</i>) − (10<i>t</i> + <i>u</i>) = 27, so <i>u</i> − <i>t</i> = 3.', solution: ['<i>u</i> + <i>t</i> = 9, <i>u</i> − <i>t</i> = 3: <i>u</i> = 6, <i>t</i> = 3.', 'The number is <b>36</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A kopi shop blends coffee beans at $20/kg and $30/kg to make 10 kg worth $24/kg. How much of each?', template: '$20 beans: {0} kg, $30 beans: {1} kg', blanks: [{ answer: 6, label: '$20 beans' }, { answer: 4, label: '$30 beans' }],
      hint: '<i>a</i> + <i>b</i> = 10, 20<i>a</i> + 30<i>b</i> = 240.', solution: ['20 × 10 = 200, so 10<i>b</i> = 40: <i>b</i> = 4, <i>a</i> = 6.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '$5000 is split between two accounts paying 2% and 3% simple interest. After one year the interest is $120. How much is in each?', template: '2%: ${0}, 3%: ${1}', blanks: [{ answer: 3000, label: '2%' }, { answer: 2000, label: '3%' }],
      hint: '0.02' + X + ' + 0.03' + Y + ' = 120.', solution: ['0.02 × 5000 = 100, so 0.01' + Y + ' = 20: ' + Y + ' = 2000, ' + X + ' = 3000.'] },
    { id: 'f', level: 3, type: 'blanks', prompt: 'A and B together finish a job in 6 days. If A works 4 days and then B works 9 days, the job is also finished. How long would each take alone?', template: 'A {0} days, B {1} days', blanks: [{ answer: 10, label: 'A' }, { answer: 15, label: 'B' }],
      hint: 'Daily rates <i>a</i>, <i>b</i>: 6<i>a</i> + 6<i>b</i> = 1, 4<i>a</i> + 9<i>b</i> = 1.', solution: ['From the first, 4<i>a</i> + 4<i>b</i> = ' + F(2, 3) + '. Subtract from the second: 5<i>b</i> = ' + F(1, 3) + ', <i>b</i> = ' + F(1, 15) + '.', '<i>a</i> = ' + F(1, 6) + ' − ' + F(1, 15) + ' = ' + F(1, 10) + '. A: 10 days, B: 15 days.'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'Chloe\'s family (2 adults, 3 children) pays $34 at a theme park; Arjun\'s family (3 adults, 1 child) pays $37. How much would 4 adults and 5 children pay?', template: '${0}', blanks: [{ answer: 64 }],
      hint: '2<i>a</i> + 3<i>c</i> = 34, 3<i>a</i> + <i>c</i> = 37.', solution: ['<i>c</i> = 37 − 3<i>a</i>; 2<i>a</i> + 111 − 9<i>a</i> = 34, <i>a</i> = 11, <i>c</i> = 4.', '4 × 11 + 5 × 4 = <b>64</b>.'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: 'Two cars start 300 km apart and drive towards each other; they meet after 2 hours. Another day car A starts 1 hour earlier, and they meet 1.6 hours after car B starts. Find both speeds.', template: 'A {0} km/h, B {1} km/h', blanks: [{ answer: 60, label: 'A' }, { answer: 90, label: 'B' }],
      hint: '2(<i>a</i> + <i>b</i>) = 300 and 2.6<i>a</i> + 1.6<i>b</i> = 300.', solution: ['<i>b</i> = 150 − <i>a</i>; 2.6<i>a</i> + 240 − 1.6<i>a</i> = 300, <i>a</i> = 60.', '<i>b</i> = 90.'] },
  ],
  adult: '<b>Syllabus link.</b> Sec 2 problem solving with simultaneous equations. The rope puzzle is a classic measuring puzzle.',
};

export default { s1t14, s1t15, s1t16 };
