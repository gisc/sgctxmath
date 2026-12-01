// S1 Chapter 3 · method pages and investigations. Original content, Singapore context.
import { frac } from '../../format.js';
import { numberLine, table } from './draw.js';
import { box2 } from './ch1c.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>', Y = '<i>y</i>', K = '<i>k</i>';
const XY = '(' + X + ', ' + Y + ') = {0}';

const s1M2 = {
  id: 's1M2',
  title: 'Method: Matching Coefficients',
  intro: 'If two expressions in ' + X + ' are equal for <b>every</b> value of ' + X + ', they must have the same coefficients. That one idea turns a single statement into several equations.',
  skills: ['Identities', 'Values that do not depend on ' + X, 'Lines through a fixed point'],
  beyond: 'Beyond Sec 1',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>What is matching coefficients?</b> An equation like 2' + X + ' + 1 = 7 is true for one value of ' + X + '. An <b>identity</b> like 2(' + X + ' + 3) = 2' + X + ' + 6 is true for <i>every</i> ' + X + '. If <i>a</i>' + X + ' + <i>b</i> = 4' + X + ' + 5 for every ' + X + ', then <i>a</i> = 4 and <i>b</i> = 5: the ' + X + ' terms must match and the numbers must match. Look out for the words "for all ' + X + '", "for every value" and "does not depend on ' + X + '".' },
  types: [
    {
      label: 'The method', title: 'Identities', icon: '🔧', idea: 'Match term by term',
      master: {
        prompt: '(2<i>a</i> − <i>b</i>)' + X + ' + (<i>a</i> + <i>b</i>) = 4' + X + ' + 5 for every value of ' + X + '. Find <i>a</i> and <i>b</i>.',
        steps: [
          { why: 'Match the ' + X + ' terms.', text: '2<i>a</i> − <i>b</i> = 4.' },
          { why: 'Match the number terms.', text: '<i>a</i> + <i>b</i> = 5.' },
          { why: 'Two equations, two unknowns. Add them.', text: '3<i>a</i> = 9: <i>a</i> = <b>3</b>, <i>b</i> = <b>2</b>.' },
        ],
        tip: 'Why must they match? Put ' + X + ' = 0: the numbers agree. Then the ' + X + ' parts must agree for every other ' + X + ' too.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: '<i>a</i>' + X + ' + 7 = 5' + X + ' + <i>b</i> for every ' + X + '. Find <i>a</i> and <i>b</i>.', template: '<i>a</i> = {0}, <i>b</i> = {1}', blanks: [{ answer: 5, label: 'a' }, { answer: 7, label: 'b' }],
          hint: 'Match term by term.', solution: ['<i>a</i> = 5, <i>b</i> = 7.'] },
        { id: '1b', level: 1, type: 'blanks', prompt: '(<i>m</i> − 1)' + X + ' + 2<i>n</i> = 3' + X + ' − 4 for every ' + X + '. Find <i>m</i> and <i>n</i>.', template: '<i>m</i> = {0}, <i>n</i> = {1}', blanks: [{ answer: 4, signed: true, label: 'm' }, { answer: -2, signed: true, label: 'n' }],
          hint: '<i>m</i> − 1 = 3 and 2<i>n</i> = −4.', solution: ['<i>m</i> = 4, <i>n</i> = −2.'] },
      ],
    },
    {
      label: 'Using it', title: 'A value that does not depend on ' + X, icon: '✔', idea: 'The ' + X + ' terms must vanish',
      master: {
        prompt: 'The value of (2' + X + '² + <i>a</i>' + X + ' − ' + Y + ' + 6) − (2<i>b</i>' + X + '² − 3' + X + ' + 5' + Y + ' − 1) does not depend on ' + X + '. Find <i>a</i> and <i>b</i>.',
        steps: [
          { why: 'Simplify and collect by powers of ' + X + '.', text: '(2 − 2<i>b</i>)' + X + '² + (<i>a</i> + 3)' + X + ' − 6' + Y + ' + 7.' },
          { why: '"Does not depend on ' + X + '" means every ' + X + ' term has coefficient 0.', text: '2 − 2<i>b</i> = 0 and <i>a</i> + 3 = 0.' },
          { why: 'Answer.', text: '<i>a</i> = <b>−3</b>, <i>b</i> = <b>1</b>. The value is then −6' + Y + ' + 7, whatever ' + X + ' is.' },
        ],
        tip: 'Collect first. Then set the coefficient of each power of ' + X + ' to 0.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'The value of 3' + X + ' − (<i>m</i>' + X + ' + 2) does not depend on ' + X + '. Find <i>m</i>.', template: '<i>m</i> = {0}', blanks: [{ answer: 3 }],
          hint: '(3 − <i>m</i>)' + X + ' − 2.', solution: ['3 − <i>m</i> = 0, <i>m</i> = 3.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'The value of (' + X + '² + <i>a</i>' + X + ' − 2' + Y + ' + 7) − (<i>b</i>' + X + '² − 2' + X + ' + 9' + Y + ' − 1) does not depend on ' + X + '. Find <i>a</i> + <i>b</i>.', template: '<i>a</i> + <i>b</i> = {0}', blanks: [{ answer: -1, signed: true }],
          hint: '(1 − <i>b</i>)' + X + '² + (<i>a</i> + 2)' + X + ' + …', solution: ['<i>b</i> = 1, <i>a</i> = −2, so <i>a</i> + <i>b</i> = <b>−1</b>.'] },
      ],
    },
    {
      label: 'Going further', title: 'A point that works for every ' + K, icon: '📍', idea: 'Collect by ' + K,
      master: {
        prompt: 'For every value of ' + K + ', the equation (' + K + ' + 1)' + X + ' + (' + K + ' − 2)' + Y + ' = 5' + K + ' − 1 is true at the same point (' + X + ', ' + Y + '). Find it.',
        steps: [
          { why: 'Now ' + K + ' is the letter that varies. Collect the ' + K + ' terms.', text: K + '(' + X + ' + ' + Y + ' − 5) + (' + X + ' − 2' + Y + ' + 1) = 0.' },
          { why: 'True for every ' + K + ': the ' + K + ' coefficient and the rest are both 0.', text: X + ' + ' + Y + ' = 5 and ' + X + ' − 2' + Y + ' = −1.' },
          { why: 'Solve.', text: '3' + Y + ' = 6: <b>(3, 2)</b>. Check: 3(' + K + ' + 1) + 2(' + K + ' − 2) = 5' + K + ' − 1 ✓' },
        ],
        tip: 'Each value of ' + K + ' gives a different straight line, but they all pass through this one point.',
      },
      practice: [
        { id: '3a', level: 3, type: 'blanks', prompt: 'For every ' + K + ', (' + K + ' − 1)' + X + ' + (' + K + ' + 2)' + Y + ' = 3' + K + ' is true at the same point. Find it.', template: XY, blanks: [{ kind: 'pair', answer: [2, 1] }],
          hint: K + '(' + X + ' + ' + Y + ' − 3) + (−' + X + ' + 2' + Y + ') = 0.', solution: [X + ' + ' + Y + ' = 3 and ' + X + ' = 2' + Y + ': (2, 1).'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '(<i>a</i> + 1)' + X + ' + <i>b</i> − 3 = 0 for every ' + X + '. Find <i>a</i> and <i>b</i>.', template: '<i>a</i> = {0}, <i>b</i> = {1}', blanks: [{ answer: -1, signed: true, label: 'a' }, { answer: 3, signed: true, label: 'b' }],
      hint: 'Both coefficients are 0.', solution: ['<i>a</i> = −1, <i>b</i> = 3.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '4' + X + ' + 5 = <i>A</i>(' + X + ' + 1) + <i>B</i> for every ' + X + '. Find <i>A</i> and <i>B</i>.', template: '<i>A</i> = {0}, <i>B</i> = {1}', blanks: [{ answer: 4, label: 'A' }, { answer: 1, label: 'B' }],
      hint: 'The right side is <i>A</i>' + X + ' + (<i>A</i> + <i>B</i>).', solution: ['<i>A</i> = 4, <i>A</i> + <i>B</i> = 5, so <i>B</i> = 1.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: X + '² + 3' + X + ' + 2 = (' + X + ' + 1)(' + X + ' + <i>m</i>) for every ' + X + '. Find <i>m</i>.', template: '<i>m</i> = {0}', blanks: [{ answer: 2 }],
      hint: 'Expand: ' + X + '² + (<i>m</i> + 1)' + X + ' + <i>m</i>.', solution: ['<i>m</i> = 2 (and <i>m</i> + 1 = 3 ✓).'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The value of (<i>a</i>' + X + '² + 2' + X + ' − 1) − (3' + X + '² − <i>b</i>' + X + ' + 5) does not depend on ' + X + '. Find <i>a</i> and <i>b</i>.', template: '<i>a</i> = {0}, <i>b</i> = {1}', blanks: [{ answer: 3, signed: true, label: 'a' }, { answer: -2, signed: true, label: 'b' }],
      hint: '(<i>a</i> − 3)' + X + '² + (2 + <i>b</i>)' + X + ' − 6.', solution: ['<i>a</i> = 3, <i>b</i> = −2.'] },
    { id: 'e', level: 2, exam: true, type: 'blanks', prompt: '5' + X + ' − 7 = <i>A</i>(' + X + ' − 1) + <i>B</i>(' + X + ' + 1) for every ' + X + '. Find <i>A</i> and <i>B</i>.', template: '<i>A</i> = {0}, <i>B</i> = {1}', blanks: [{ answer: 6, signed: true, label: 'A' }, { answer: -1, signed: true, label: 'B' }],
      hint: '<i>A</i> + <i>B</i> = 5 and −<i>A</i> + <i>B</i> = −7.', solution: ['Add: 2<i>B</i> = −2, <i>B</i> = −1; <i>A</i> = 6.'] },
    { id: 'f', level: 3, exam: true, type: 'blanks', prompt: 'For every <i>m</i>, (2<i>m</i> − 1)' + X + ' − (<i>m</i> + 3)' + Y + ' − (<i>m</i> − 11) = 0 is true at one fixed point. Find it.', template: XY, blanks: [{ kind: 'pair', answer: [2, 3] }],
      hint: '<i>m</i>(2' + X + ' − ' + Y + ' − 1) + (−' + X + ' − 3' + Y + ' + 11) = 0.', solution: ['2' + X + ' − ' + Y + ' = 1 and ' + X + ' + 3' + Y + ' = 11.', 'From the first, ' + Y + ' = 2' + X + ' − 1; then 7' + X + ' = 14: (2, 3).'] },
  ],
  adult: '<b>Beyond Sec 1.</b> Comparing coefficients is used in Additional Mathematics (partial fractions, the remainder theorem). Pupils need only expansion and simultaneous equations.',
};

const s1M3 = {
  id: 's1M3',
  title: 'Method: Substitute a Whole Expression',
  intro: 'Sometimes you never need to find ' + X + ' itself. Treat a whole expression, like 2' + X + ' − ' + Y + ' or ' + X + ' + 1, as a single block.',
  skills: ['Values without solving', 'A bracket as one unknown', 'Pairs of blocks'],
  beyond: 'Beyond Sec 1',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>What does "substitute a whole expression" mean?</b> If you know 2' + X + ' − ' + Y + ' = 3, then 4' + X + ' − 2' + Y + ' is just 2 × 3 = 6, even though you do not know ' + X + ' or ' + Y + '. Look for the given block inside the expression you need. The same idea solves equations: if (' + X + ' + 3) appears several times, call it <i>u</i>, solve for <i>u</i>, then find ' + X + '.' },
  types: [
    {
      label: 'The method', title: 'Values without solving', icon: '🔧', idea: 'Spot the block',
      master: {
        prompt: '2' + X + ' − ' + Y + ' = 3. Find 4' + X + ' − 2' + Y + ' + 5.',
        steps: [
          { why: 'Look for 2' + X + ' − ' + Y + ' inside the expression.', text: '4' + X + ' − 2' + Y + ' = 2(2' + X + ' − ' + Y + ').' },
          { why: 'Replace the block with its value.', text: '2 × 3 + 5 = <b>11</b>.' },
        ],
        tip: 'Pull out a common factor to reveal the block. One equation with two unknowns cannot give ' + X + ' and ' + Y + ', but it can give this.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: X + ' + 2' + Y + ' = 4. Find 3' + X + ' + 6' + Y + ' − 7.', template: '{0}', blanks: [{ answer: 5, signed: true }],
          hint: '3(' + X + ' + 2' + Y + ') − 7.', solution: ['12 − 7 = <b>5</b>'] },
        { id: '1b', level: 2, type: 'blanks', prompt: '<i>a</i> − <i>b</i> = 2. Find (<i>b</i> − <i>a</i>)² − 2<i>a</i> + 2<i>b</i>.', template: '{0}', blanks: [{ answer: 0, signed: true }],
          hint: '<i>b</i> − <i>a</i> = −2 and −2<i>a</i> + 2<i>b</i> = −2(<i>a</i> − <i>b</i>).', solution: ['4 − 4 = <b>0</b>'] },
      ],
    },
    {
      label: 'Using it', title: 'A bracket as one unknown', icon: '✔', idea: 'Let <i>u</i> = the bracket',
      master: {
        prompt: 'Solve 2(' + X + ' + 3) − ' + F(X + ' + 3', 3) + ' = 10.',
        steps: [
          { why: 'The block ' + X + ' + 3 appears twice. Call it <i>u</i>.', text: '2<i>u</i> − ' + F('<i>u</i>', 3) + ' = 10, so ' + F('5<i>u</i>', 3) + ' = 10.' },
          { why: 'Solve for the block.', text: '<i>u</i> = 6.' },
          { why: 'Then for ' + X + '.', text: X + ' + 3 = 6, so ' + X + ' = <b>3</b>.' },
        ],
        tip: 'Do not expand the brackets: keeping the block whole saves work and mistakes.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Solve 5(2' + X + ' − 1) − 3(2' + X + ' − 1) = 6.', template: X + ' = {0}', blanks: [{ answer: 2, signed: true }],
          hint: '2<i>u</i> = 6.', solution: ['2' + X + ' − 1 = 3, so ' + X + ' = <b>2</b>.'] },
      ],
    },
    {
      label: 'Going further', title: 'Pairs of blocks', icon: '🧩', idea: 'Two blocks, two equations',
      master: {
        prompt: 'Solve ' + F(X + ' + ' + Y, 4) + ' + ' + F(X + ' − ' + Y, 2) + ' = 3 and ' + F(X + ' + ' + Y, 2) + ' − (' + X + ' − ' + Y + ') = 2.',
        steps: [
          { why: 'Let <i>u</i> = ' + X + ' + ' + Y + ' and <i>v</i> = ' + X + ' − ' + Y + '.', text: F('<i>u</i>', 4) + ' + ' + F('<i>v</i>', 2) + ' = 3 and ' + F('<i>u</i>', 2) + ' − <i>v</i> = 2.' },
          { why: 'Clear fractions.', text: '<i>u</i> + 2<i>v</i> = 12 and <i>u</i> − 2<i>v</i> = 4. Add: <i>u</i> = 8; then <i>v</i> = 2.' },
          { why: 'Back to ' + X + ' and ' + Y + '.', text: X + ' + ' + Y + ' = 8, ' + X + ' − ' + Y + ' = 2: <b>(5, 3)</b>.' },
        ],
        tip: 'Expanding everything would give messy fractions. The blocks make it a quick pair.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'Solve 3(' + X + ' + ' + Y + ') − 2(' + X + ' − ' + Y + ') = 10 and 2(' + X + ' + ' + Y + ') + (' + X + ' − ' + Y + ') = 9.', template: XY, blanks: [{ kind: 'pair', answer: [2.5, 1.5] }],
          hint: '3<i>u</i> − 2<i>v</i> = 10, 2<i>u</i> + <i>v</i> = 9.', solution: ['<i>v</i> = 9 − 2<i>u</i>; 7<i>u</i> − 18 = 10, <i>u</i> = 4, <i>v</i> = 1.', X + ' = 2.5, ' + Y + ' = 1.5.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '3<i>a</i> − <i>b</i> = 4. Find 6<i>a</i> − 2<i>b</i> − 1.', template: '{0}', blanks: [{ answer: 7, signed: true }],
      hint: '2(3<i>a</i> − <i>b</i>) − 1.', solution: ['<b>7</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: X + '² + 2' + X + ' = 3. Find 2' + X + '² + 4' + X + ' − 5.', template: '{0}', blanks: [{ answer: 1, signed: true }],
      hint: '2(' + X + '² + 2' + X + ') − 5.', solution: ['6 − 5 = <b>1</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Solve 4(' + X + ' − 2) + 3 = 2(' + X + ' − 2) + 7.', template: X + ' = {0}', blanks: [{ answer: 4, signed: true }],
      hint: '4<i>u</i> + 3 = 2<i>u</i> + 7.', solution: ['<i>u</i> = 2, so ' + X + ' = <b>4</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'When ' + X + ' = 2, <i>a</i>' + X + '³ + <i>b</i>' + X + ' − 4 = 10. Find its value when ' + X + ' = −2.', template: '{0}', blanks: [{ answer: -18, signed: true }],
      hint: 'At 2: 8<i>a</i> + 2<i>b</i> = 14. At −2: −(8<i>a</i> + 2<i>b</i>) − 4.', solution: ['−14 − 4 = <b>−18</b>'] },
    { id: 'e', level: 2, exam: true, type: 'blanks', prompt: '2' + X + ' − 3' + Y + ' = 4. Find 7 − 4' + X + ' + 6' + Y + '.', template: '{0}', blanks: [{ answer: -1, signed: true }],
      hint: '7 − 2(2' + X + ' − 3' + Y + ').', solution: ['7 − 8 = <b>−1</b>'] },
    { id: 'f', level: 2, exam: true, type: 'blanks', prompt: 'Solve ' + F(X + ' + ' + Y, 2) + ' + ' + F(X + ' − ' + Y, 3) + ' = 6 and ' + F(X + ' + ' + Y, 2) + ' − ' + F(X + ' − ' + Y, 3) + ' = 2.', template: XY, blanks: [{ kind: 'pair', answer: [7, 1] }],
      hint: 'Add and subtract the two equations as they stand.', solution: ['Add: ' + X + ' + ' + Y + ' = 8. Subtract: ' + F(2, 3) + '(' + X + ' − ' + Y + ') = 4, so ' + X + ' − ' + Y + ' = 6.', '(7, 1).'] },
  ],
  adult: '<b>Beyond Sec 1.</b> Substitution of a whole expression ("evaluate without solving") is a standard Sec 1–2 enrichment idea and leads to substitution methods in Additional Mathematics.',
};

const nlPts = (pts, label, a = -12, b = 24, step = 2) => () => numberLine(a, b, { points: pts, label, step, maxw: 560 });

const s1M4 = {
  id: 's1M4',
  title: 'Method: Moving Points on a Number Line',
  intro: 'A point that moves along the number line has a position that changes with time. Write the position as an expression in <i>t</i>, and meeting, chasing and "how far apart" questions become equations.',
  skills: ['Distances and midpoints', 'Meeting and chasing', 'Turning back'],
  beyond: 'Beyond Sec 1',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>How do moving points work?</b> On a number line, the distance between <i>a</i> and <i>b</i> is |<i>a</i> − <i>b</i>| and the midpoint is ' + F('<i>a</i> + <i>b</i>', 2) + '. A point starting at <i>p</i> and moving right at <i>v</i> units per second is at <i>p</i> + <i>vt</i> after <i>t</i> seconds; moving left, at <i>p</i> − <i>vt</i>. Write every position like this, then turn the question into an equation in <i>t</i>.' },
  types: [
    {
      label: 'The basics', title: 'Distances and midpoints', icon: '📏', idea: 'Distance = |difference|',
      master: {
        prompt: 'A is at −4 and B is at 8. Find AB and the midpoint of AB. Then find the point P between A and B with PA = 2PB.',
        steps: [
          { why: 'Distance and midpoint.', text: 'AB = |8 − (−4)| = 12. Midpoint = ' + F('−4 + 8', 2) + ' = 2.',
            art: nlPts([{ v: -4, label: 'A' }, { v: 2, label: 'M', color: '#7b61ff' }, { v: 8, label: 'B' }], 'A at −4, midpoint M at 2, B at 8', -6, 10, 1) },
          { why: 'P is at ' + X + ' between them, so PA = ' + X + ' + 4 and PB = 8 − ' + X + '.', text: X + ' + 4 = 2(8 − ' + X + '), so 3' + X + ' = 12.' },
          { why: 'Answer.', text: 'P is at <b>4</b>. Check: PA = 8, PB = 4 ✓' },
        ],
        tip: 'Between A and B you can drop the bars: the bigger number minus the smaller. Outside, think about which side P is on.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'A is at −3 and B is at 7. Where is the midpoint of AB?', template: '{0}', blanks: [{ answer: 2, signed: true }],
          hint: F('−3 + 7', 2) + '.', solution: ['<b>2</b>'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'A is at −3 and B is at 7. Find every point P with PA + PB = 14.', template: 'P = {0}', blanks: [{ kind: 'set', answer: [9, -5] }],
          hint: 'AB is only 10, so P is outside AB: 2 units beyond one end.', solution: ['Right of B: (' + X + ' + 3) + (' + X + ' − 7) = 14 gives 9.', 'Left of A: (−3 − ' + X + ') + (7 − ' + X + ') = 14 gives −5.', '<b>9 or −5</b>'] },
      ],
    },
    {
      label: 'The method', title: 'Meeting and chasing', icon: '🏃', idea: 'Positions as expressions in <i>t</i>',
      master: {
        prompt: 'P starts at −10 and moves right at 3 units per second. At the same time Q starts at 20 and moves left at 2 units per second. When and where do they meet? When are they 10 units apart?',
        art: nlPts([{ v: -10, label: 'P' }, { v: 8, label: 'meet', color: '#7b61ff' }, { v: 20, label: 'Q' }], 'P starts at −10, Q starts at 20; they meet at 8', -12, 24, 4),
        steps: [
          { why: 'Positions after <i>t</i> seconds.', text: 'P: −10 + 3<i>t</i>. &nbsp; Q: 20 − 2<i>t</i>.' },
          { why: 'They meet when the positions are equal.', text: '−10 + 3<i>t</i> = 20 − 2<i>t</i>, so <i>t</i> = <b>6</b>, at <b>8</b>.' },
          { why: 'Distance apart = |difference of positions|.', text: '|30 − 5<i>t</i>| = 10, so 30 − 5<i>t</i> = 10 or −10: <i>t</i> = <b>4 or 8</b> (once before meeting, once after).' },
        ],
        tip: 'A distance question almost always has two answers: before and after the points pass each other.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'P starts at 0 and Q at 30. Both move right, P at 4 units/s and Q at 1 unit/s. When and where does P catch Q?', template: '<i>t</i> = {0}, at {1}', blanks: [{ answer: 10, label: 't' }, { answer: 40, label: 'position' }],
          hint: '4<i>t</i> = 30 + <i>t</i>.', solution: ['<i>t</i> = 10, at 40.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'A starts at −5 and moves right at 3 units/s; B starts at 15 and moves left at 1 unit/s. At what times are they 8 units apart?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [3, 7] }],
          hint: '|(15 − <i>t</i>) − (−5 + 3<i>t</i>)| = |20 − 4<i>t</i>| = 8.', solution: ['20 − 4<i>t</i> = 8 gives 3; = −8 gives 7.', '<b>3 or 7</b>'] },
      ],
    },
    {
      label: 'Going further', title: 'Turning back', icon: '↩️', idea: 'Split the journey',
      master: {
        prompt: 'P starts at 0 and moves right at 2 units/s to B at 12, then turns straight back at the same speed. Where is P after 8 seconds? When is P at 4?',
        steps: [
          { why: 'First leg: 0 to 12 takes 6 s.', text: 'For 0 ≤ <i>t</i> ≤ 6, P is at 2<i>t</i>. For <i>t</i> ≥ 6, P is at 12 − 2(<i>t</i> − 6).' },
          { why: 'At <i>t</i> = 8 P is on the way back.', text: '12 − 2(2) = <b>8</b>.' },
          { why: 'Solve on each leg.', text: '2<i>t</i> = 4 gives <i>t</i> = 2. &nbsp; 12 − 2(<i>t</i> − 6) = 4 gives <i>t</i> = 10. So <b><i>t</i> = 2 or 10</b>.' },
        ],
        tip: 'Each leg has its own formula and its own time range. Check every answer lies in the range of its leg.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'Same journey. Where is P at <i>t</i> = 11?', template: '{0}', blanks: [{ answer: 2 }],
          hint: '12 − 2(11 − 6).', solution: ['<b>2</b>'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A is at −6 and B is at 10. Find the midpoint of AB.', template: '{0}', blanks: [{ answer: 2, signed: true }],
      hint: F('−6 + 10', 2) + '.', solution: ['<b>2</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A point starts at −2 and moves right at 3 units/s. Write its position after <i>t</i> seconds.', template: '{0}', blanks: [{ kind: 'expr', answer: '3t-2' }],
      hint: 'Start + speed × time.', solution: ['<b>−2 + 3<i>t</i></b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Points start at −5 and 15 and move towards each other at 3 and 1 units/s. When and where do they meet?', template: '<i>t</i> = {0}, at {1}', blanks: [{ answer: 5, label: 't' }, { answer: 10, signed: true, label: 'position' }],
      hint: '−5 + 3<i>t</i> = 15 − <i>t</i>.', solution: ['<i>t</i> = 5, at 10.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'P starts at −8 and moves right at 2 units/s; Q starts at 4 and moves right at 1 unit/s. At what times are they 2 units apart?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [10, 14] }],
      hint: '|(4 + <i>t</i>) − (−8 + 2<i>t</i>)| = |12 − <i>t</i>| = 2.', solution: ['<b>10 or 14</b>'] },
    { id: 'e', level: 2, exam: true, type: 'blanks', prompt: 'P is at −10 + 3<i>t</i> and Q is at 20 − 2<i>t</i>. M is the midpoint of PQ. Where is M at <i>t</i> = 4?', template: '{0}', blanks: [{ answer: 7 }],
      hint: 'P at 2, Q at 12.', solution: [F('2 + 12', 2) + ' = <b>7</b>'] },
    { id: 'f', level: 3, exam: true, type: 'blanks', prompt: 'A is at −6 and B is at 6. P starts at A and moves right at 2 units/s. When is PB = 2PA?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [2] }],
      hint: 'P is at −6 + 2<i>t</i>. PA = 2<i>t</i>, PB = |12 − 2<i>t</i>|.', solution: ['|12 − 2<i>t</i>| = 4<i>t</i>.', '12 − 2<i>t</i> = 4<i>t</i> gives <i>t</i> = 2. 12 − 2<i>t</i> = −4<i>t</i> gives <i>t</i> = −6: rejected (time cannot be negative).', '<b><i>t</i> = 2</b>'] },
  ],
  adult: '<b>Beyond Sec 1.</b> "Moving point" problems are a favourite in maths competitions. They combine absolute value (distance), linear expressions and case analysis.',
};

const s1E3 = {
  id: 's1E3',
  title: 'Investigation: Solving with Determinants',
  intro: 'Remember the box of four numbers, ' + box2('<i>a</i>', '<i>b</i>', '<i>c</i>', '<i>d</i>') + ' = <i>ad</i> − <i>bc</i>? It turns out to solve any pair of simultaneous equations in one go.',
  skills: ['The determinant of a pair', 'The formula', 'When it fails'],
  beyond: 'Beyond Sec 1',
  practiceTitle: 'Try It Yourself',
  lead: { text: '<b>What is a determinant?</b> For the pair <i>a</i>' + X + ' + <i>b</i>' + Y + ' = <i>e</i>, <i>c</i>' + X + ' + <i>d</i>' + Y + ' = <i>f</i>, the box of coefficients ' + box2('<i>a</i>', '<i>b</i>', '<i>c</i>', '<i>d</i>') + ' = <i>ad</i> − <i>bc</i> is called the <b>determinant</b>, <i>D</i>. Swap the right-hand numbers into the ' + X + ' column to get <i>D</i><sub>' + X + '</sub>, or into the ' + Y + ' column to get <i>D</i><sub>' + Y + '</sub>. Then ' + X + ' = <i>D</i><sub>' + X + '</sub> ÷ <i>D</i> and ' + Y + ' = <i>D</i><sub>' + Y + '</sub> ÷ <i>D</i>. This is <b>Cramer\'s rule</b>.' },
  types: [
    {
      label: 'Discover', title: 'The formula at work', icon: '🔍', idea: 'Three boxes, two divisions',
      master: {
        prompt: 'Solve 3' + X + ' + 4' + Y + ' = 10, 5' + X + ' − 2' + Y + ' = 8 using determinants.',
        steps: [
          { why: 'Coefficients.', text: '<i>D</i> = ' + box2(3, 4, 5, '−2') + ' = −6 − 20 = −26.' },
          { why: 'Right-hand numbers in the ' + X + ' column.', text: '<i>D</i><sub>' + X + '</sub> = ' + box2(10, 4, 8, '−2') + ' = −20 − 32 = −52, so ' + X + ' = −52 ÷ −26 = 2.' },
          { why: 'Right-hand numbers in the ' + Y + ' column.', text: '<i>D</i><sub>' + Y + '</sub> = ' + box2(3, 10, 5, 8) + ' = 24 − 50 = −26, so ' + Y + ' = 1.' },
          { why: 'Compare with elimination (Topic 14): same answer, <b>(2, 1)</b>.', text: 'Why does it work? Eliminating ' + Y + ' from the general pair gives (<i>ad</i> − <i>bc</i>)' + X + ' = <i>ed</i> − <i>bf</i>, which is exactly <i>D</i>' + X + ' = <i>D</i><sub>' + X + '</sub>.' },
        ],
        tip: 'Always work out <i>D</i> first. If <i>D</i> = 0 you cannot divide.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'Find <i>D</i> for 2' + X + ' + 3' + Y + ' = 12, 2' + X + ' − ' + Y + ' = 4.', template: '<i>D</i> = {0}', blanks: [{ answer: -8, signed: true }],
          hint: box2(2, 3, 2, '−1') + '.', solution: ['−2 − 6 = <b>−8</b>'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Use determinants to solve 4' + X + ' − 3' + Y + ' = 1, 3' + X + ' + 2' + Y + ' = 22.', template: XY, blanks: [{ kind: 'pair', answer: [4, 5] }],
          hint: '<i>D</i> = 8 + 9 = 17.', solution: ['<i>D</i><sub>' + X + '</sub> = 2 + 66 = 68, ' + X + ' = 4.', '<i>D</i><sub>' + Y + '</sub> = 88 − 3 = 85, ' + Y + ' = 5.'] },
      ],
    },
    {
      label: 'Explore', title: 'When <i>D</i> = 0', icon: '🤔', idea: 'No division possible',
      master: {
        prompt: 'What happens with ' + X + ' + 2' + Y + ' = 3, 2' + X + ' + 4' + Y + ' = 7?',
        steps: [
          { why: 'Find <i>D</i>.', text: '<i>D</i> = ' + box2(1, 2, 2, 4) + ' = 4 − 4 = 0.' },
          { why: 'The left side of the second equation is double the first, but 7 is not double 3.', text: 'So there is <b>no solution</b>.' },
          { why: 'If the second were 2' + X + ' + 4' + Y + ' = 6, it would be the same equation.', text: 'Then there are <b>infinitely many</b> solutions.' },
        ],
        tip: '<i>D</i> ≠ 0 means exactly one solution. <i>D</i> = 0 means none or infinitely many (Topic 15).',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'For which <i>k</i> is <i>D</i> = 0 for <i>k</i>' + X + ' + 3' + Y + ' = 1, 2' + X + ' + 6' + Y + ' = 5?', template: '<i>k</i> = {0}', blanks: [{ answer: 1 }],
          hint: '6<i>k</i> − 6 = 0.', solution: ['<i>k</i> = <b>1</b> (and then there is no solution, since 2 × 1 ≠ 5).'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find <i>D</i> for ' + X + ' + ' + Y + ' = 5, ' + X + ' − ' + Y + ' = 1.', template: '<i>D</i> = {0}', blanks: [{ answer: -2, signed: true }],
      hint: box2(1, 1, 1, '−1') + '.', solution: ['−1 − 1 = <b>−2</b>'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'Use determinants to solve 5' + X + ' + 2' + Y + ' = 11, 3' + X + ' − 2' + Y + ' = 13.', template: XY, blanks: [{ kind: 'pair', answer: [3, -2] }],
      hint: '<i>D</i> = −10 − 6 = −16.', solution: ['<i>D</i><sub>' + X + '</sub> = −22 − 26 = −48, ' + X + ' = 3.', '<i>D</i><sub>' + Y + '</sub> = 65 − 33 = 32, ' + Y + ' = −2.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Which pair has exactly one solution?', options: ['2' + X + ' + ' + Y + ' = 1, 4' + X + ' + 2' + Y + ' = 3', X + ' − ' + Y + ' = 2, 3' + X + ' − 3' + Y + ' = 6', '3' + X + ' + ' + Y + ' = 4, ' + X + ' + 3' + Y + ' = 4', X + ' + 2' + Y + ' = 0, 2' + X + ' + 4' + Y + ' = 1'], answer: 2,
      hint: 'Find <i>D</i> for each.', solution: ['Only the third has <i>D</i> = 9 − 1 = 8 ≠ 0. The others have <i>D</i> = 0.'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'For the pair 2' + X + ' + 4' + Y + ' = 3, ' + X + ' + <i>m</i>' + Y + ' = 7 to have no solution, what is <i>m</i>?', template: '<i>m</i> = {0}', blanks: [{ answer: 2, signed: true }],
      hint: '<i>D</i> = 2<i>m</i> − 4 = 0.', solution: ['<i>m</i> = 2; then the second equation doubled reads 2' + X + ' + 4' + Y + ' = 14, not 3 ✓'] },
  ],
  adult: '<b>Beyond Sec 1.</b> Determinants and matrices belong to pre-university Further Mathematics. Here they appear only as an investigation, using the "box of four numbers" from Topic 5.',
};

const s1E4 = {
  id: 's1E4',
  title: 'Investigation: The Hundred Chickens Problem',
  intro: 'A classic puzzle asks: with 100 coins, buy exactly 100 birds. Roosters cost 5 coins, hens 3 coins, and 3 chicks cost 1 coin. How many of each? There are three unknowns but only two equations, and still only a few answers.',
  skills: ['Three unknowns, two equations', 'Whole-number answers', 'Listing every case'],
  beyond: 'Beyond Sec 1',
  practiceTitle: 'Try It Yourself',
  lead: { text: '<b>Why does this work?</b> Normally two equations cannot fix three unknowns: there are infinitely many answers. But here the numbers of birds must be <b>whole numbers</b> and cannot be negative, which leaves only a handful of possibilities. We eliminate one unknown, then list the whole-number cases one by one.' },
  types: [
    {
      label: 'Discover', title: 'Setting up and solving', icon: '🐓', idea: 'Eliminate, then list',
      master: {
        prompt: 'Roosters ' + X + ', hens ' + Y + ', chicks <i>z</i>. Find every way to buy 100 birds with exactly 100 coins.',
        steps: [
          { why: 'Two facts.', text: X + ' + ' + Y + ' + <i>z</i> = 100 and 5' + X + ' + 3' + Y + ' + ' + F('<i>z</i>', 3) + ' = 100.' },
          { why: 'Multiply the second by 3 and subtract the first to remove <i>z</i>.', text: '15' + X + ' + 9' + Y + ' + <i>z</i> = 300, so 14' + X + ' + 8' + Y + ' = 200, i.e. 7' + X + ' + 4' + Y + ' = 100.' },
          { why: Y + ' = ' + F('100 − 7' + X, 4) + ' is a whole number only when ' + X + ' is a multiple of 4.', text: table(['Roosters ' + X, 'Hens ' + Y, 'Chicks <i>z</i>'], [['0', '25', '75'], ['4', '18', '78'], ['8', '11', '81'], ['12', '4', '84']]) },
          { why: 'Check one row: 4 roosters, 18 hens, 78 chicks.', text: '20 + 54 + 26 = 100 coins ✓. With at least one rooster there are <b>3</b> answers.' },
        ],
        tip: 'Use the divisibility condition to cut the list down, and stop when a number would go negative (' + X + ' = 16 gives ' + Y + ' &lt; 0).',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'Aisyah spends exactly $1 on 10 sweets: lollipops at 20¢, toffees at 10¢, and mints at 3 for 10¢. She buys at least one of each. How many lollipops?', template: '{0}', blanks: [{ answer: 2 }],
          hint: 'In cents: 20' + X + ' + 10' + Y + ' + ' + F('10<i>z</i>', 3) + ' = 100 and ' + X + ' + ' + Y + ' + <i>z</i> = 10. Eliminate <i>z</i>.', solution: ['× 3 and divide by 10: 6' + X + ' + 3' + Y + ' + <i>z</i> = 30. Subtract: 5' + X + ' + 2' + Y + ' = 20.', X + ' must be even: (0, 10, 0), (2, 5, 3), (4, 0, 6).', 'With at least one of each: <b>2</b> lollipops, 5 toffees, 3 mints.'] },
      ],
    },
    {
      label: 'Explore', title: 'Counting whole-number solutions', icon: '🔢', idea: 'Step through one unknown',
      master: {
        prompt: 'How many pairs of positive integers solve 3' + X + ' + 5' + Y + ' = 40?',
        steps: [
          { why: 'Make ' + X + ' the subject.', text: X + ' = ' + F('40 − 5' + Y, 3) + '.' },
          { why: 'Try ' + Y + ' = 1, 2, … while 40 − 5' + Y + ' &gt; 0.', text: Y + ' = 2 gives ' + X + ' = 10; ' + Y + ' = 5 gives ' + X + ' = 5. The other values do not divide by 3.' },
          { why: 'Answer.', text: '<b>2</b> pairs: (10, 2) and (5, 5).' },
        ],
        tip: 'Once you find one solution, the next comes by adding 3 to ' + Y + ' and taking 5 from ' + X + ': the steps follow the coefficients.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'How many pairs of positive integers solve ' + X + ' + 3' + Y + ' = 10?', template: '{0}', blanks: [{ answer: 3 }],
          hint: Y + ' = 1, 2, 3.', solution: ['(7, 1), (4, 2), (1, 3): <b>3</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many pairs of positive integers solve 2' + X + ' + 3' + Y + ' = 20?', template: '{0}', blanks: [{ answer: 3 }],
      hint: Y + ' must be even.', solution: ['(7, 2), (4, 4), (1, 6): <b>3</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Chloe has 11 coins, all 20¢ and 50¢, worth $3.10. How many 50¢ coins?', template: '{0}', blanks: [{ answer: 3 }],
      hint: X + ' + ' + Y + ' = 11 and 20' + X + ' + 50' + Y + ' = 310.', solution: ['220 + 30' + Y + ' = 310, ' + Y + ' = <b>3</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'In how many ways can you make exactly $5 with 50¢ and $1 coins, using at least one of each?', template: '{0}', blanks: [{ answer: 4 }],
      hint: X + ' + 2' + Y + ' = 10 with ' + X + ', ' + Y + ' ≥ 1.', solution: [Y + ' = 1, 2, 3, 4: <b>4</b> ways.'] },
    { id: 'd', level: 3, exam: true, type: 'blanks', prompt: 'Wei Ming buys 20 items for exactly $20: pens at $2, rulers at $1 and erasers at 50¢, at least one of each. In how many ways can he do it?', template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Eliminate the erasers: 3' + X + ' + ' + Y + ' = 20.', solution: ['2' + X + ' + ' + Y + ' + ' + F('<i>z</i>', 2) + ' = 20 and ' + X + ' + ' + Y + ' + <i>z</i> = 20.', 'Double the first and subtract: 3' + X + ' + ' + Y + ' = 20, and then <i>z</i> = 2' + X + '.', X + ' = 1 to 6 all work (' + Y + ' = 17 down to 2): <b>6</b> ways.'] },
  ],
  adult: '<b>Beyond Sec 1.</b> A classic puzzle. Whole-number equations like these are called Diophantine equations; they appear in olympiad training. <b>Earlier levels:</b> the P2 page The Hundred Birds Rhyme and the P4 chickens-and-rabbits topic are gentler cousins of this puzzle.',
};

export default { s1M2, s1M3, s1M4, s1E3, s1E4 };
