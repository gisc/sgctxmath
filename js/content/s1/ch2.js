// S1 Chapter 2 · Algebraic Expressions — topics 8 and 9. Original content, Singapore context.
import { frac } from '../../format.js';
import { svg, T, INK, table } from './draw.js';

const F = (a, b) => frac(a, b);
const x2 = '<i>x</i>²', X = '<i>x</i>', Y = '<i>y</i>';

// n squares in a row made of sticks
function sticks(n, { label = '' } = {}) {
  const s = 34, W = n * s + 20;
  let g = '';
  for (let i = 0; i <= n; i++) g += `<path d="M${10 + i * s} 10 v${s}" stroke="#c97b2b" stroke-width="5" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) g += `<path d="M${14 + i * s} 10 h${s - 8} M${14 + i * s} ${10 + s} h${s - 8}" stroke="#c97b2b" stroke-width="5" stroke-linecap="round"/>`;
  return svg(`0 0 ${W} ${s + 20}`, g, label || `${n} squares in a row made of ice-cream sticks`, `style="max-width:${Math.min(W, 260)}px;display:inline-block;margin-right:12px"`);
}
// triangle of dots with n rows
function dots(n) {
  const s = 18, W = n * s + 10; let g = '';
  for (let r = 0; r < n; r++) for (let c = 0; c <= r; c++) g += `<circle cx="${W / 2 + (c - r / 2) * s}" cy="${12 + r * s}" r="6" fill="#4b4fc9"/>`;
  return svg(`0 0 ${W} ${n * s + 8}`, g, `Triangle of dots with ${n} rows`, `style="max-width:${W}px;display:inline-block;margin-right:12px;vertical-align:bottom"`);
}
// tables pushed together in a row, with seats
function tables(n) {
  const w = 40, W = n * w + 40; let g = `<rect x="20" y="22" width="${n * w}" height="30" fill="#ffd27a" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i < n; i++) g += `<circle cx="${40 + i * w}" cy="12" r="7" fill="#7b61ff"/><circle cx="${40 + i * w}" cy="62" r="7" fill="#7b61ff"/>` + (i ? `<path d="M${20 + i * w} 22 v30" stroke="${INK}" stroke-width="1.5"/>` : '');
  g += `<circle cx="10" cy="37" r="7" fill="#7b61ff"/><circle cx="${W - 10}" cy="37" r="7" fill="#7b61ff"/>`;
  return svg(`0 0 ${W} 74`, g, `${n} tables in a row with seats around them`, `style="max-width:${W}px;display:inline-block;margin-right:12px"`);
}

const s1t08 = {
  id: 's1t08',
  title: 'Adding and Subtracting Expressions',
  intro: 'Like terms combine; unlike terms stay apart. Two big ideas make hard questions easy: treat a whole chunk such as (<i>a</i> − <i>b</i>) as one thing, and use "this term is missing" to find unknown numbers.',
  skills: ['Like terms', 'Whole substitution', '"Missing term" problems'],
  types: [
    {
      title: 'Substituting a whole chunk', idea: 'Treat a chunk as one thing',
      master: {
        prompt: '<i>a</i> − <i>b</i> = 3 and <i>ab</i> = −2. Find the value of 4(<i>a</i> − <i>b</i>) − 3<i>ab</i> − [2<i>ab</i> − (<i>a</i> − <i>b</i>)].',
        steps: [
          { why: 'We do not know <i>a</i> and <i>b</i> separately, so keep (<i>a</i> − <i>b</i>) and <i>ab</i> as chunks.', text: 'Remove the square brackets: 4(<i>a</i> − <i>b</i>) − 3<i>ab</i> − 2<i>ab</i> + (<i>a</i> − <i>b</i>).' },
          { why: 'Collect like chunks.', text: '= 5(<i>a</i> − <i>b</i>) − 5<i>ab</i>.' },
          { why: 'Now substitute.', text: '= 5 × 3 − 5 × (−2) = 15 + 10 = <b>25</b>.' },
        ],
        tip: 'Simplify first, substitute last. Look for the chunk the question gives you, and rewrite everything in terms of it.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: X + '² + 3' + X + ' = 2. Find 3' + X + '² + 9' + X + ' − 4.', template: '{0}', blanks: [{ answer: 2, signed: true }],
          hint: '3' + X + '² + 9' + X + ' = 3(' + X + '² + 3' + X + ').', solution: ['3(' + X + '² + 3' + X + ') − 4 = 3 × 2 − 4 = <b>2</b>'] },
        { id: '1b', level: 2, type: 'blanks', prompt: '<i>a</i> + <i>b</i> = −2 and <i>ab</i> = 3. Find (3<i>a</i> − 2<i>b</i>) − (<i>a</i> − 4<i>b</i>) − <i>ab</i>.', template: '{0}', blanks: [{ answer: -7, signed: true }],
          hint: 'Simplify: 3<i>a</i> − 2<i>b</i> − <i>a</i> + 4<i>b</i> = 2<i>a</i> + 2<i>b</i>.', solution: ['= 2<i>a</i> + 2<i>b</i> − <i>ab</i> = 2(<i>a</i> + <i>b</i>) − <i>ab</i>.', '= 2(−2) − 3 = <b>−7</b>'] },
        { id: '1c', level: 3, type: 'blanks', prompt: '2<i>a</i> − <i>b</i> = 5. Find (<i>b</i> − 2<i>a</i>)² − 4<i>a</i> + 2<i>b</i> + 1.', template: '{0}', blanks: [{ answer: 16 }],
          hint: '<i>b</i> − 2<i>a</i> = −5 and −4<i>a</i> + 2<i>b</i> = −2(2<i>a</i> − <i>b</i>).', solution: ['(<i>b</i> − 2<i>a</i>)² = (−5)² = 25.', '−4<i>a</i> + 2<i>b</i> = −2 × 5 = −10.', '25 − 10 + 1 = <b>16</b>'] },
      ],
    },
    {
      title: '"Missing term" problems', idea: 'Coefficient = 0',
      master: {
        prompt: 'The value of (2' + x2 + ' + <i>a</i>' + X + ' − ' + Y + ' + 6) − (2<i>b</i>' + x2 + ' − 3' + X + ' + 5' + Y + ' − 1) does not depend on ' + X + '. Find <i>a</i> and <i>b</i>.',
        steps: [
          { why: 'Collect the terms by power of ' + X + '.', text: '= (2 − 2<i>b</i>)' + x2 + ' + (<i>a</i> + 3)' + X + ' − 6' + Y + ' + 7.' },
          { why: '"Does not depend on ' + X + '" means every ' + X + ' term has coefficient 0.', text: '2 − 2<i>b</i> = 0 and <i>a</i> + 3 = 0.' },
          { why: 'Solve.', text: '<b><i>b</i> = 1</b> and <b><i>a</i> = −3</b>. The expression is then −6' + Y + ' + 7.' },
        ],
        tip: 'Phrases like "no ' + x2 + ' term", "does not contain ' + X + '" or "the value does not change when ' + X + ' changes" all mean: set the coefficient of that term to 0.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: '3' + x2 + ' − <i>m</i>' + X + ' + 2 − (<i>n</i>' + x2 + ' + 4' + X + ' − 1) has no ' + x2 + ' term and no ' + X + ' term. Find <i>m</i> and <i>n</i>.', template: '<i>m</i> = {0}, <i>n</i> = {1}', blanks: [{ answer: -4, signed: true, label: 'm' }, { answer: 3, signed: true, label: 'n' }],
          hint: 'Collect: (3 − <i>n</i>)' + x2 + ' + (−<i>m</i> − 4)' + X + ' + 3.', solution: ['3 − <i>n</i> = 0 gives <i>n</i> = 3.', '−<i>m</i> − 4 = 0 gives <i>m</i> = −4.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Chloe was asked to work out <i>A</i> − <i>B</i>, where <i>B</i> = ' + x2 + ' + ' + X + ' − 1. By mistake she worked out <i>A</i> + <i>B</i> and got 3' + x2 + ' − 2' + X + ' + 5. What is the correct answer <i>A</i> − <i>B</i>?', template: '{0}', blanks: [{ kind: 'expr', answer: 'x^2-4x+7', simplified: true }],
          hint: 'First find <i>A</i> = (3' + x2 + ' − 2' + X + ' + 5) − <i>B</i>. Then <i>A</i> − <i>B</i> = (<i>A</i> + <i>B</i>) − 2<i>B</i>.',
          solution: ['<i>A</i> − <i>B</i> = (<i>A</i> + <i>B</i>) − 2<i>B</i>.', '= 3' + x2 + ' − 2' + X + ' + 5 − 2' + x2 + ' − 2' + X + ' + 2 = <b>' + x2 + ' − 4' + X + ' + 7</b>'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'When ' + X + ' = 2, <i>a</i>' + X + '³ + <i>b</i>' + X + ' + 1 = 6. Find its value when ' + X + ' = −2.', template: '{0}', blanks: [{ answer: -4, signed: true }],
          hint: 'At ' + X + ' = 2: 8<i>a</i> + 2<i>b</i> = 5. At ' + X + ' = −2 the first two terms change sign.', solution: ['8<i>a</i> + 2<i>b</i> + 1 = 6, so 8<i>a</i> + 2<i>b</i> = 5.', 'At ' + X + ' = −2: −8<i>a</i> − 2<i>b</i> + 1 = −5 + 1 = <b>−4</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which pair are <b>like terms</b>?', options: ['3' + x2 + Y + ' and −' + x2 + Y, '2' + X + Y + '² and 2' + x2 + Y, '5<i>ab</i> and 5<i>ac</i>', '4' + X + ' and 4'], answer: 0,
      hint: 'Like terms have the same letters with the same powers.', solution: ['3' + x2 + Y + ' and −' + x2 + Y + ' both have ' + x2 + Y + ': <b>like terms</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Simplify 3(2<i>a</i> − <i>b</i>) − 2(<i>a</i> − 3<i>b</i>).', template: '{0}', blanks: [{ kind: 'expr', answer: '4a+3b', simplified: true }],
      hint: 'Expand both brackets, watching the − sign before the 2.', solution: ['6<i>a</i> − 3<i>b</i> − 2<i>a</i> + 6<i>b</i> = <b>4<i>a</i> + 3<i>b</i></b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<i>a</i> + <i>b</i> = 4. Find (<i>a</i> + <i>b</i>)² − 2<i>a</i> − 2<i>b</i> + 1.', template: '{0}', blanks: [{ answer: 9 }],
      hint: '−2<i>a</i> − 2<i>b</i> = −2(<i>a</i> + <i>b</i>).', solution: ['16 − 8 + 1 = <b>9</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '2' + X + '<sup><i>m</i></sup>' + Y + '³ and −5' + x2 + Y + '<sup><i>n</i> + 1</sup> are like terms. Find <i>m</i> and <i>n</i>.', template: '<i>m</i> = {0}, <i>n</i> = {1}', blanks: [{ answer: 2, label: 'm' }, { answer: 2, label: 'n' }],
      hint: 'The powers of ' + X + ' must match, and the powers of ' + Y + ' must match.', solution: ['<i>m</i> = 2, and <i>n</i> + 1 = 3 so <i>n</i> = 2.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: x2 + ' + <i>k</i>' + X + Y + ' − 3' + Y + '² − (2' + X + Y + ' − ' + Y + '²) has no ' + X + Y + ' term. Find <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ answer: 2, signed: true }],
      hint: 'The ' + X + Y + ' terms are <i>k</i>' + X + Y + ' − 2' + X + Y + '.', solution: ['(<i>k</i> − 2)' + X + Y + ' must vanish, so <i>k</i> = <b>2</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<i>A</i> = 2' + x2 + ' − 3' + X + Y + ' + ' + Y + '² and <i>B</i> = ' + x2 + ' − ' + X + Y + '. Simplify 2<i>A</i> − 3<i>B</i>.', template: '{0}', blanks: [{ kind: 'expr', answer: 'x^2-3xy+2y^2', simplified: true }],
      hint: '2<i>A</i> = 4' + x2 + ' − 6' + X + Y + ' + 2' + Y + '², 3<i>B</i> = 3' + x2 + ' − 3' + X + Y + '.', solution: ['4' + x2 + ' − 6' + X + Y + ' + 2' + Y + '² − 3' + x2 + ' + 3' + X + Y + ' = <b>' + x2 + ' − 3' + X + Y + ' + 2' + Y + '²</b>'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'A rectangular garden plot at a community centre is (2<i>a</i> + <i>b</i>) m long and (<i>a</i> − <i>b</i>) m wide. Write its perimeter as simply as possible.', template: '{0} m', blanks: [{ kind: 'expr', answer: '6a', simplified: true }],
      hint: 'Perimeter = 2 × (length + width).', solution: ['2[(2<i>a</i> + <i>b</i>) + (<i>a</i> − <i>b</i>)] = 2 × 3<i>a</i> = <b>6<i>a</i> m</b>'] },
    { id: 'h', level: 2, exam: true, type: 'blanks', prompt: x2 + ' − 2' + X + ' = 3. Find 2026 − 2' + x2 + ' + 4' + X + '.', template: '{0}', blanks: [{ answer: 2020 }],
      hint: '−2' + x2 + ' + 4' + X + ' = −2(' + x2 + ' − 2' + X + ').', solution: ['2026 − 2 × 3 = <b>2020</b>'] },
  ],
  adult: '<b>Syllabus link.</b> MOE G3 Secondary 1, Algebra: like terms, simplifying linear expressions and evaluating them. Treating (<i>a</i> − <i>b</i>) as one chunk and setting a coefficient to 0 are habits that pay off in Sec 2–3 (factorisation, comparing coefficients).',
};

const s1t09 = {
  id: 's1t09',
  title: 'Finding Patterns',
  intro: 'Spot what stays the same and what changes, write the <i>n</i>th case, test it, then use it. Patterns hide in number sentences and in growing pictures.',
  skills: ['Patterns in number sentences', 'Patterns in figures', 'The nth term'],
  types: [
    {
      title: 'Patterns in number sentences', idea: 'From special cases to the general rule',
      master: {
        prompt: 'Look: 1 × 3 + 1 = 2², &nbsp; 2 × 4 + 1 = 3², &nbsp; 3 × 5 + 1 = 4², …<br>(1) Write the <i>n</i>th line. (2) Use it to work out (1 + ' + F(1, '1 × 3') + ')(1 + ' + F(1, '2 × 4') + ')(1 + ' + F(1, '3 × 5') + ') … (1 + ' + F(1, '9 × 11') + ').',
        steps: [
          { why: 'What changes from line to line?', text: '(1) The first factor is <i>n</i>, the second is <i>n</i> + 2, the square is (<i>n</i> + 1)²: <b><i>n</i>(<i>n</i> + 2) + 1 = (<i>n</i> + 1)²</b>.' },
          { why: 'Rewrite each bracket with the pattern.', text: '(2) 1 + ' + F(1, '<i>n</i>(<i>n</i> + 2)') + ' = ' + F('<i>n</i>(<i>n</i> + 2) + 1', '<i>n</i>(<i>n</i> + 2)') + ' = ' + F('(<i>n</i> + 1)(<i>n</i> + 1)', '<i>n</i>(<i>n</i> + 2)') + '.' },
          { why: 'Split into two products that telescope.', text: 'Product = [' + F(2, 1) + ' × ' + F(3, 2) + ' × … × ' + F(10, 9) + '] × [' + F(2, 3) + ' × ' + F(3, 4) + ' × … × ' + F(10, 11) + '] = 10 × ' + F(2, 11) + ' = <b>' + F(20, 11) + '</b>.' },
        ],
        tip: 'Check the rule on a line you did not use to find it, for example <i>n</i> = 4: 4 × 6 + 1 = 25 = 5² ✓. Algebra proves it: <i>n</i>² + 2<i>n</i> + 1 = (<i>n</i> + 1)².',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'A list of terms: ' + X + ', −3' + x2 + ', 5' + X + '³, −7' + X + '<sup>4</sup>, … Write the 10th term.', template: '{0}', blanks: [{ kind: 'expr', answer: '-19x^10', simplified: true }],
          hint: 'Signs alternate; the numbers are odd numbers 2<i>n</i> − 1; the power is <i>n</i>.', solution: ['The <i>n</i>th term is (−1)<sup><i>n</i>+1</sup>(2<i>n</i> − 1)' + X + '<sup><i>n</i></sup>.', '10th: <b>−19' + X + '<sup>10</sup></b>'] },
        { id: '1b', level: 2, type: 'blanks', prompt: '1 = 1², 1 + 3 = 2², 1 + 3 + 5 = 3², … Use the pattern to work out 101 + 103 + 105 + … + 199.', template: '{0}', blanks: [{ answer: 7500 }],
          hint: '1 + 3 + … + 199 is the sum of the first 100 odd numbers; 1 + 3 + … + 99 is the first 50.', solution: ['1 + 3 + … + 199 = 100² = 10 000.', '1 + 3 + … + 99 = 50² = 2500.', 'Difference: <b>7500</b>'] },
        { id: '1c', level: 1, type: 'blanks', prompt: '2, 5, 10, 17, 26, … What is the 20th number?', template: '{0}', blanks: [{ answer: 401 }],
          hint: 'Subtract 1 from each: 1, 4, 9, 16, 25.', solution: ['The <i>n</i>th number is <i>n</i>² + 1.', '20² + 1 = <b>401</b>'] },
      ],
    },
    {
      title: 'Patterns in figures', idea: 'Count what each new step adds',
      master: {
        prompt: 'Arjun builds squares in a row with ice-cream sticks. How many sticks are needed for <i>n</i> squares? How many squares can he make with 2026 sticks?',
        art: () => sticks(1) + sticks(2) + sticks(3),
        steps: [
          { why: 'Count the first few.', text: '1 square: 4 sticks. 2 squares: 7. 3 squares: 10.' },
          { why: 'Each new square shares one side, so it adds 3 sticks.', text: '<i>n</i> squares: 4 + 3(<i>n</i> − 1) = <b>3<i>n</i> + 1</b> sticks.' },
          { why: 'Run the rule backwards.', text: '3<i>n</i> + 1 = 2026, so <i>n</i> = <b>675</b> squares.' },
        ],
        tip: 'Find what the first figure needs, and what each new step adds. "First + (<i>n</i> − 1) × step" is a linear rule.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Square tables are pushed together in a row at a hawker centre. One table seats 4, two tables seat 6, three seat 8. How many people can sit at 15 tables in a row?', art: tables(1) + tables(2) + tables(3), template: '{0}', blanks: [{ answer: 32 }],
          hint: 'Each extra table adds 2 seats.', solution: ['<i>n</i> tables seat 2<i>n</i> + 2.', '15 tables: <b>32</b>'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Dots are arranged in triangles. Which figure (which number of rows) has exactly <b>210</b> dots?', art: dots(1) + dots(2) + dots(3) + dots(4), template: 'Figure {0}', blanks: [{ answer: 20 }],
          hint: 'Figure <i>n</i> has 1 + 2 + … + <i>n</i> = ' + F('<i>n</i>(<i>n</i> + 1)', 2) + ' dots.', solution: [F('<i>n</i>(<i>n</i> + 1)', 2) + ' = 210, so <i>n</i>(<i>n</i> + 1) = 420 = 20 × 21.', 'Figure <b>20</b>'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'Using sticks, Chloe makes a row of <i>n</i> squares on top of another row of <i>n</i> squares (a 2-by-<i>n</i> grid). How many sticks does she need for <i>n</i> = 10?', template: '{0}', blanks: [{ answer: 52 }],
          hint: 'Count horizontal sticks (3 rows of <i>n</i>) and vertical sticks (2 rows of <i>n</i> + 1).', solution: ['Horizontal: 3<i>n</i>. Vertical: 2(<i>n</i> + 1).', 'Total 5<i>n</i> + 2 = <b>52</b> for <i>n</i> = 10.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '4, 7, 10, 13, … Write the <i>n</i>th number.', template: '{0}', blanks: [{ kind: 'expr', answer: '3n+1', simplified: true }],
      hint: 'Goes up by 3 each time.', solution: ['<b>3<i>n</i> + 1</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the last digit of 3<sup>2026</sup>.', template: '{0}', blanks: [{ answer: 9 }],
      hint: 'Last digits of 3, 9, 27, 81, 243, … repeat every 4.', solution: ['Last digits cycle 3, 9, 7, 1.', '2026 = 4 × 506 + 2, so it is the 2nd: <b>9</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: '1 × 2 × 3 × 4 + 1 = 5², 2 × 3 × 4 × 5 + 1 = 11², 3 × 4 × 5 × 6 + 1 = 19². Find 10 × 11 × 12 × 13 + 1 as a square: it is ?².', template: '{0}²', blanks: [{ answer: 131 }],
      hint: 'Look: 5 = 1 × 4 + 1, 11 = 2 × 5 + 1, 19 = 3 × 6 + 1.', solution: ['<i>n</i>(<i>n</i> + 1)(<i>n</i> + 2)(<i>n</i> + 3) + 1 = [<i>n</i>(<i>n</i> + 3) + 1]².', '10 × 13 + 1 = <b>131</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A point jumps around the corners of a square ABCD: A → B → C → D → A → B → … Where is it after 2026 jumps (starting from A)?', template: '{0}', blanks: [{ kind: 'text', answer: ['C'] }],
      hint: 'Every 4 jumps it is back at A.', solution: ['2026 = 4 × 506 + 2, so 2 jumps after A: <b>C</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Work out 1 − 2 + 3 − 4 + … + 99 − 100 + 101.', template: '{0}', blanks: [{ answer: 51, signed: true }],
      hint: '50 pairs, then the last number.', solution: ['50 pairs of −1 give −50, then + 101 = <b>51</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Figure 1 is a single square tile. Each new figure adds a ring of tiles round the previous one: figure 2 is 3 by 3, figure 3 is 5 by 5. How many tiles does figure <i>n</i> add compared with figure <i>n</i> − 1? (Answer for <i>n</i> ≥ 2.)', template: '{0}', blanks: [{ kind: 'expr', answer: '8n-8', simplified: true }],
      hint: '(2<i>n</i> − 1)² − (2<i>n</i> − 3)².', solution: ['Figure <i>n</i> is (2<i>n</i> − 1) by (2<i>n</i> − 1).', '(2<i>n</i> − 1)² − (2<i>n</i> − 3)² = <b>8<i>n</i> − 8</b>'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'Chairs are set out in rows for a school concert. Row 1 has 20 chairs and each row has 2 more than the row before. How many chairs are in row <i>n</i>, and how many in row 15?', template: 'Row <i>n</i>: {0}; row 15: {1}', blanks: [{ kind: 'expr', answer: '2n+18', simplified: true, label: 'row n' }, { answer: 48, label: 'row 15' }],
      hint: '20 + 2(<i>n</i> − 1).', solution: ['20 + 2(<i>n</i> − 1) = <b>2<i>n</i> + 18</b>; row 15: <b>48</b>.'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: 'Work out 1 + 2 + 2² + 2³ + … + 2<sup>9</sup>.', template: '{0}', blanks: [{ answer: 1023 }],
      hint: 'Let <i>S</i> be the sum and work out 2<i>S</i> − <i>S</i>.', solution: ['2<i>S</i> − <i>S</i> = 2<sup>10</sup> − 1.', '<i>S</i> = <b>1023</b>'] },
  ],
  adult: '<b>Syllabus link.</b> MOE G3 Secondary 1, Number patterns: recognising and writing the general term of a sequence. The telescoping product and the power sums are enrichment.',
};

export default { s1t08, s1t09 };
