// S1 Chapter 1 · Real Numbers — topic 7. Original content, Singapore context.
import { frac } from '../../format.js';
import { numberLine } from './draw.js';

const F = (a, b) => frac(a, b);
const R = x => `√${x}`;               // square root of a single token
const RR = x => `√<span class="ov">${x}</span>`; // root over an expression
const C = x => `∛${x}`;

const s1t07 = {
  id: 's1t07',
  title: 'Square Roots and Cube Roots',
  intro: '√2 cannot be written as a fraction, yet it has an exact place on the number line. Learn to use the fact that square roots are never negative, to estimate roots, and to calculate with them.',
  skills: ['Square roots are never negative', 'Estimating irrational numbers', 'Real numbers on the number line', 'Calculating with roots', 'Patterns with roots'],
  types: [
    {
      title: 'Square roots are never negative', idea: 'Use a hidden condition',
      master: {
        prompt: RR('<i>a</i> − 2') + ' + |<i>b</i> + 3| + (<i>c</i> − 1)² = 0. Find <i>a</i> + <i>b</i> + <i>c</i>.',
        steps: [
          { why: 'Each part can never be negative.', text: RR('<i>a</i> − 2') + ' ≥ 0, |<i>b</i> + 3| ≥ 0 and (<i>c</i> − 1)² ≥ 0.' },
          { why: 'Numbers that are all ≥ 0 can only add up to 0 if each one is 0.', text: '<i>a</i> − 2 = 0, <i>b</i> + 3 = 0, <i>c</i> − 1 = 0.' },
          { why: 'Solve and add.', text: '<i>a</i> = 2, <i>b</i> = −3, <i>c</i> = 1, so <i>a</i> + <i>b</i> + <i>c</i> = <b>0</b>.' },
        ],
        tip: 'Three things are never negative: a square root ' + R('<i>x</i>') + ', an absolute value |<i>x</i>| and a square <i>x</i>². Also, ' + R('<i>x</i>') + ' only makes sense when <i>x</i> ≥ 0.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: RR('<i>x</i> − 3') + ' + (<i>y</i> + 2)² = 0. Find <i>xy</i>.', template: '{0}', blanks: [{ answer: -6, signed: true }],
          hint: 'Both parts must be 0.', solution: ['<i>x</i> = 3 and <i>y</i> = −2, so <i>xy</i> = <b>−6</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: '<i>y</i> = ' + RR('<i>x</i> − 5') + ' + ' + RR('5 − <i>x</i>') + ' + 3. Find <i>x</i> + <i>y</i>.', template: '{0}', blanks: [{ answer: 8 }],
          hint: 'For both roots to make sense, <i>x</i> − 5 ≥ 0 and 5 − <i>x</i> ≥ 0.',
          solution: ['<i>x</i> − 5 ≥ 0 and 5 − <i>x</i> ≥ 0, so <i>x</i> = 5.', 'Then <i>y</i> = 0 + 0 + 3 = 3.', '<i>x</i> + <i>y</i> = <b>8</b>'] },
      ],
    },
    {
      title: 'Estimating irrational numbers', idea: 'Squeeze between squares',
      master: {
        prompt: '(1) Between which two whole numbers is ' + R(13) + '?<br>(2) Write the <b>decimal part</b> of ' + R(13) + ' (what is left after taking away its whole-number part).',
        steps: [
          { why: 'Find the square numbers on either side of 13.', text: '9 &lt; 13 &lt; 16, so ' + R(9) + ' &lt; ' + R(13) + ' &lt; ' + R(16) + ', that is 3 &lt; ' + R(13) + ' &lt; 4.' },
          { why: 'The whole-number part is the smaller one.', text: 'The whole-number part of ' + R(13) + ' is 3.' },
          { why: 'Decimal part = number − whole part.', text: 'Decimal part: <b>' + R(13) + ' − 3</b>.' },
        ],
        tip: 'The decimal part of an irrational number cannot be written out, so we write it as "the number minus its whole part", for example ' + R(13) + ' − 3.',
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'Between which two numbers does ' + R(50) + ' lie?', options: ['7 and 8', '6 and 7', '8 and 9', '25 and 26'], answer: 0,
          hint: '49 &lt; 50 &lt; 64.', solution: ['7² = 49 and 8² = 64, so 7 &lt; ' + R(50) + ' &lt; 8.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'The whole-number part of ' + R(17) + ' is <i>a</i> and its decimal part is <i>b</i>. Find 2<i>a</i> − <i>b</i> + ' + R(17) + '.', template: '{0}', blanks: [{ kind: 'expr', answer: '12' }],
          hint: '<i>a</i> = 4 and <i>b</i> = ' + R(17) + ' − 4.', solution: ['16 &lt; 17 &lt; 25, so <i>a</i> = 4 and <i>b</i> = ' + R(17) + ' − 4.', '2<i>a</i> − <i>b</i> + ' + R(17) + ' = 8 − ' + R(17) + ' + 4 + ' + R(17) + ' = <b>12</b>.'] },
        { id: '2c', level: 2, type: 'mcq', prompt: 'Chloe has a square piece of plywood with area <b>1600 cm²</b>. She wants to cut out a rectangle with area <b>1200 cm²</b> whose length and width are in the ratio <b>3 : 2</b>, with its sides parallel to the sides of the square. Can she do it?',
          options: ['No: the long side would be 30' + R(2) + ' ≈ 42.4 cm, longer than the 40 cm side of the square.', 'Yes: 1200 cm² is less than 1600 cm².', 'Yes: the long side would be 30 cm.', 'No: the short side would be more than 40 cm.'], answer: 0,
          hint: 'Let the sides be 3<i>k</i> and 2<i>k</i>, so 6<i>k</i>² = 1200. Compare 3<i>k</i> with the side of the square.',
          solution: ['The square has side ' + R(1600) + ' = 40 cm.', '3<i>k</i> × 2<i>k</i> = 1200, so <i>k</i>² = 200 and <i>k</i> = ' + R(200) + ' = 10' + R(2) + '.', 'The long side is 3<i>k</i> = 30' + R(2) + ' ≈ 42.4 cm &gt; 40 cm.', 'So <b>no</b>: a big enough area is not the same as a shape that fits.'] },
      ],
    },
    {
      title: 'Real numbers on the number line', idea: 'Numbers and shapes together',
      master: {
        prompt: 'Points A and B are on a number line. A stands for 1 and B stands for ' + R(5) + '. Point C is on the other side of A, with AC = AB. Which number does C stand for?',
        art: () => numberLine(-2, 4, { minor: 0.5, points: [{ v: 1, label: 'A' }, { v: Math.sqrt(5), label: 'B', color: '#7b61ff' }, { v: 1 - (Math.sqrt(5) - 1), label: 'C', color: '#3dbb6b' }], label: 'A at 1, B at root 5, C on the other side of A' }),
        steps: [
          { why: 'Distance = right − left.', text: 'AB = ' + R(5) + ' − 1.' },
          { why: 'C is the same distance to the left of A.', text: 'C = 1 − (' + R(5) + ' − 1) = <b>2 − ' + R(5) + '</b>.' },
          { why: 'Sanity check.', text: R(5) + ' ≈ 2.24, so C ≈ −0.24: just left of 0, as in the picture.' },
        ],
        tip: 'Distances on the number line work for irrational numbers exactly as for whole numbers: subtract the left end from the right end.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'On a number line, A stands for −1 and B stands for ' + R(3) + '. C is on the other side of B with BC = AB. Which number does C stand for?', template: '{0}', blanks: [{ kind: 'expr', answer: '2√3+1' }],
          hint: 'AB = ' + R(3) + ' + 1. Add it to B.', solution: ['AB = ' + R(3) + ' − (−1) = ' + R(3) + ' + 1.', 'C = ' + R(3) + ' + (' + R(3) + ' + 1) = <b>2' + R(3) + ' + 1</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'A square with side 1 unit is drawn on a number line, with one corner at 0. Aisyah swings its diagonal down onto the number line, to the left of 0. Which number does the end of the diagonal stand for?', template: '{0}', blanks: [{ kind: 'expr', answer: '-√2' }],
          hint: 'The diagonal of a unit square is ' + R(2) + ' long.', solution: ['Diagonal² = 1² + 1² = 2, so the diagonal is ' + R(2) + '.', 'Swung to the left of 0 it ends at <b>−' + R(2) + '</b>.'] },
      ],
    },
    {
      title: 'Calculating with roots', idea: 'Know the rules',
      master: {
        prompt: 'Work out (−1)<sup>2026</sup> − ' + RR('(−3)²') + ' + ' + C('−8') + ' + |1 − ' + R(2) + '|.',
        steps: [
          { why: 'An even power of −1 is 1.', text: '(−1)<sup>2026</sup> = 1.' },
          { why: 'Square first, then take the root.', text: RR('(−3)²') + ' = ' + R(9) + ' = 3. (A square root is never negative.)' },
          { why: 'A cube root can be negative.', text: C('−8') + ' = −2, because (−2)³ = −8.' },
          { why: '√2 ≈ 1.41 &gt; 1, so 1 − √2 is negative.', text: '|1 − ' + R(2) + '| = ' + R(2) + ' − 1.' },
          { why: 'Add up.', text: '1 − 3 − 2 + ' + R(2) + ' − 1 = <b>' + R(2) + ' − 5</b>.' },
        ],
        tip: RR('<i>a</i>²') + ' = |<i>a</i>|, not <i>a</i>. Cube roots keep the sign: ' + C('−27') + ' = −3.',
      },
      practice: [
        { id: '4a', level: 1, type: 'blanks', prompt: 'Work out ' + R(16) + ' − ' + C(27) + ' + ' + RR('(−2)²') + '.', template: '{0}', blanks: [{ answer: 3, signed: true }],
          hint: '4 − 3 + 2.', solution: ['4 − 3 + 2 = <b>3</b>'] },
        { id: '4b', level: 2, type: 'blanks', prompt: 'Work out |' + R(3) + ' − 2| + |' + R(3) + ' − 1|.', template: '{0}', blanks: [{ answer: 1 }],
          hint: R(3) + ' ≈ 1.73: one inside is negative, one is positive.', solution: ['|' + R(3) + ' − 2| = 2 − ' + R(3) + '; |' + R(3) + ' − 1| = ' + R(3) + ' − 1.', 'Sum = <b>1</b>'] },
        { id: '4c', level: 2, type: 'blanks', prompt: 'Find <i>x</i> if (<i>x</i> − 1)³ = −27.', template: '<i>x</i> = {0}', blanks: [{ answer: -2, signed: true }],
          hint: '<i>x</i> − 1 = ' + C('−27') + '.', solution: ['<i>x</i> − 1 = −3, so <i>x</i> = <b>−2</b>.'] },
        { id: '4d', level: 2, type: 'blanks', prompt: 'Solve 4<i>x</i>² = 25.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [2.5, -2.5] }],
          hint: '<i>x</i>² = ' + F(25, 4) + '. A square number has two square roots.', solution: ['<i>x</i>² = ' + F(25, 4) + ', so <i>x</i> = ' + F(5, 2) + ' or −' + F(5, 2) + '.'] },
      ],
    },
    {
      title: 'Patterns with roots', idea: 'Spot and prove a pattern',
      master: {
        prompt: 'Look at: ' + RR('1 + ' + F(1, '1²') + ' + ' + F(1, '2²')) + ' = 1 + ' + F(1, 1) + ' − ' + F(1, 2) + ' = ' + F(3, 2) + ', &nbsp; ' + RR('1 + ' + F(1, '2²') + ' + ' + F(1, '3²')) + ' = 1 + ' + F(1, 2) + ' − ' + F(1, 3) + ' = ' + F(7, 6) + '.<br>(1) Write the pattern for ' + RR('1 + ' + F(1, '<i>n</i>²') + ' + ' + F(1, '(<i>n</i> + 1)²')) + '.<br>(2) Use it to work out ' + RR('1 + ' + F(1, '1²') + ' + ' + F(1, '2²')) + ' + ' + RR('1 + ' + F(1, '2²') + ' + ' + F(1, '3²')) + ' + … + ' + RR('1 + ' + F(1, '9²') + ' + ' + F(1, '10²')) + '.',
        steps: [
          { why: 'Copy the shape of the examples.', text: '(1) ' + RR('1 + ' + F(1, '<i>n</i>²') + ' + ' + F(1, '(<i>n</i> + 1)²')) + ' = 1 + ' + F(1, '<i>n</i>') + ' − ' + F(1, '<i>n</i> + 1') + '.' },
          { why: 'Use the pattern for <i>n</i> = 1 to 9.', text: '(2) The sum is (1 + 1 − ' + F(1, 2) + ') + (1 + ' + F(1, 2) + ' − ' + F(1, 3) + ') + … + (1 + ' + F(1, 9) + ' − ' + F(1, 10) + ').' },
          { why: 'Nine 1s, and the fractions telescope.', text: '= 9 + (1 − ' + F(1, 10) + ') = <b>' + F(99, 10) + '</b> (9.9).' },
        ],
        tip: 'Test a pattern on one more case before using it. Here <i>n</i> = 3: ' + RR('1 + ' + F(1, 9) + ' + ' + F(1, 16)) + ' = ' + RR(F(169, 144)) + ' = ' + F(13, 12) + ' = 1 + ' + F(1, 3) + ' − ' + F(1, 4) + ' ✓',
      },
      practice: [
        { id: '5a', level: 2, type: 'blanks', prompt: 'Using the pattern, work out ' + RR('1 + ' + F(1, '2025²') + ' + ' + F(1, '2026²')) + '. Give your answer as a mixed number or fraction.', template: '{0}', blanks: [{ answer: 1 + 1 / 2025 - 1 / 2026 }],
          hint: '1 + ' + F(1, 2025) + ' − ' + F(1, 2026) + '.', solution: ['= 1 + ' + F(1, 2025) + ' − ' + F(1, 2026) + ' = 1 + ' + F(1, '2025 × 2026') + ' = 1' + F(1, 4102650) + '.'] },
        { id: '5b', level: 2, type: 'mcq', prompt: 'Look at: ' + R(1) + ' = 1, ' + RR('1 + 3') + ' = 2, ' + RR('1 + 3 + 5') + ' = 3. What is ' + RR('1 + 3 + 5 + … + 99') + '?', options: ['50', '49', '99', '100'], answer: 0,
          hint: 'How many odd numbers from 1 to 99?', solution: ['1 + 3 + … + (2<i>n</i> − 1) = <i>n</i>².', 'From 1 to 99 there are 50 odd numbers, so the sum is 50² and the root is <b>50</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which of these is irrational?', options: [R(7), R(49), C(8), '0.3333… (repeating)'], answer: 0,
      hint: 'Which ones are whole numbers or repeating decimals?', solution: [R(49) + ' = 7, ' + C(8) + ' = 2 and 0.333… = ' + F(1, 3) + ' are all rational.', R(7) + ' is <b>irrational</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: RR('<i>a</i> + 1') + ' + |<i>b</i> − 2| = 0. Find <i>a</i><sup><i>b</i></sup>.', template: '{0}', blanks: [{ answer: 1 }],
      hint: '<i>a</i> = −1 and <i>b</i> = 2.', solution: ['<i>a</i> = −1, <i>b</i> = 2, so <i>a</i><sup><i>b</i></sup> = (−1)² = <b>1</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many integers are there between −' + R(5) + ' and ' + R(10) + '?', template: '{0}', blanks: [{ answer: 6 }],
      hint: R(5) + ' ≈ 2.24 and ' + R(10) + ' ≈ 3.16.', solution: ['The integers are −2, −1, 0, 1, 2, 3: <b>6</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The decimal part of ' + R(7) + ' is <i>m</i>. Find <i>m</i>(<i>m</i> + 4).', template: '{0}', blanks: [{ answer: 3 }],
      hint: '<i>m</i> = ' + R(7) + ' − 2, so <i>m</i> + 4 = ' + R(7) + ' + 2.', solution: ['2 &lt; ' + R(7) + ' &lt; 3, so <i>m</i> = ' + R(7) + ' − 2.', '<i>m</i>(<i>m</i> + 4) = (' + R(7) + ' − 2)(' + R(7) + ' + 2) = 7 − 4 = <b>3</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A square has the same area as a 4 cm by 9 cm rectangle. How long is the side of the square?', template: '{0} cm', blanks: [{ answer: 6 }],
      hint: 'Area = 36 cm².', solution: [R(36) + ' = <b>6 cm</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Work out ' + C('−' + F(27, 64)) + ' + ' + RR('2' + F(1, 4)) + '.', template: '{0}', blanks: [{ answer: 0.75, signed: true }],
      hint: C('−' + F(27, 64)) + ' = −' + F(3, 4) + '; 2' + F(1, 4) + ' = ' + F(9, 4) + '.', solution: ['−' + F(3, 4) + ' + ' + F(3, 2) + ' = <b>' + F(3, 4) + '</b>'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'The square roots of a positive number are 2<i>a</i> − 1 and <i>a</i> − 5. Find the number.', template: '{0}', blanks: [{ answer: 9 }],
      hint: 'The two square roots of a positive number are opposites, so they add up to 0.', solution: ['(2<i>a</i> − 1) + (<i>a</i> − 5) = 0, so 3<i>a</i> = 6 and <i>a</i> = 2.', 'The roots are 3 and −3, so the number is <b>9</b>.'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: 'Look at: ' + RR('2 + ' + F(2, 3)) + ' = 2' + RR(F(2, 3)) + ', ' + RR('3 + ' + F(3, 8)) + ' = 3' + RR(F(3, 8)) + ', ' + RR('4 + ' + F(4, 15)) + ' = 4' + RR(F(4, 15)) + '. If ' + RR('10 + ' + F('<i>a</i>', '<i>b</i>')) + ' = 10' + RR(F('<i>a</i>', '<i>b</i>')) + ' follows the same pattern, find <i>a</i> + <i>b</i>.', template: '{0}', blanks: [{ answer: 109 }],
      hint: 'The fractions are ' + F(2, '2² − 1') + ', ' + F(3, '3² − 1') + ', ' + F(4, '4² − 1') + '.', solution: ['The pattern is ' + RR('<i>n</i> + ' + F('<i>n</i>', '<i>n</i>² − 1')) + ' = <i>n</i>' + RR(F('<i>n</i>', '<i>n</i>² − 1')) + '.', 'For <i>n</i> = 10: <i>a</i> = 10, <i>b</i> = 99, so <i>a</i> + <i>b</i> = <b>109</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> MOE G3 Secondary 1: square roots and cube roots, real numbers, irrational numbers and the number line. Some items (the pattern questions, ' + RR('<i>a</i>²') + ' = |<i>a</i>|) go a little further.',
};

export default { s1t07 };
