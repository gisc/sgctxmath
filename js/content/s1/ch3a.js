// S1 Chapter 3 · Linear Equations — topics 10–12. Original content, Singapore context.
import { frac } from '../../format.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>';

const s1t10 = {
  id: 's1t10',
  title: 'Solving Linear Equations',
  intro: 'Brackets, fractions, decimals in the denominator, even absolute values: every linear equation falls to the same steps. Remove brackets, clear fractions, collect terms, divide. Then check.',
  skills: ['Removing brackets', 'Clearing fractions', 'Equations with absolute values'],
  types: [
    {
      title: 'Removing brackets', idea: 'Work from the inside out',
      master: {
        prompt: 'Solve 2[' + X + ' − 3(' + X + ' − 1)] = 5 − (' + X + ' − 4).',
        steps: [
          { why: 'Inner bracket first.', text: X + ' − 3(' + X + ' − 1) = ' + X + ' − 3' + X + ' + 3 = −2' + X + ' + 3.' },
          { why: 'Then the outer bracket; a minus sign before a bracket flips every sign inside.', text: '2(−2' + X + ' + 3) = 5 − ' + X + ' + 4, so −4' + X + ' + 6 = 9 − ' + X + '.' },
          { why: 'Collect ' + X + ' terms on one side, numbers on the other.', text: '−4' + X + ' + ' + X + ' = 9 − 6, so −3' + X + ' = 3.' },
          { why: 'Divide and check.', text: X + ' = <b>−1</b>. Check: left 2[−1 − 3(−2)] = 10; right 5 − (−5) = 10 ✓' },
        ],
        tip: 'Most errors happen at a minus sign in front of a bracket: −(' + X + ' − 4) = −' + X + ' + 4.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'Solve 3(' + X + ' − 2) − (2' + X + ' + 1) = 4.', template: X + ' = {0}', blanks: [{ answer: 11, signed: true }],
          hint: '3' + X + ' − 6 − 2' + X + ' − 1 = 4.', solution: [X + ' − 7 = 4, so ' + X + ' = <b>11</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Solve ' + F(1, 2) + '[' + X + ' − ' + F(1, 2) + '(' + X + ' − 1)] = ' + F(2, 3) + '(' + X + ' − ' + F(1, 2) + ').', template: X + ' = {0}', blanks: [{ answer: 7 / 5, signed: true }],
          hint: 'Left side: ' + F(1, 2) + '[' + F(X, 2) + ' + ' + F(1, 2) + '] = ' + F(X, 4) + ' + ' + F(1, 4) + '. Then multiply both sides by 12.', solution: [F(X, 4) + ' + ' + F(1, 4) + ' = ' + F('2' + X, 3) + ' − ' + F(1, 3) + '.', '× 12: 3' + X + ' + 3 = 8' + X + ' − 4, so 5' + X + ' = 7.', X + ' = <b>' + F(7, 5) + '</b>'] },
      ],
    },
    {
      title: 'Clearing fractions', idea: 'Multiply every term',
      master: {
        prompt: 'Solve ' + F(X + ' − 1', '0.2') + ' − ' + F(X + ' + 1', '0.5') + ' = 3.',
        steps: [
          { why: 'Make each denominator a whole number. This does not change the value of the fraction.', text: F(X + ' − 1', '0.2') + ' = ' + F('5(' + X + ' − 1)', 1) + ' and ' + F(X + ' + 1', '0.5') + ' = 2(' + X + ' + 1).' },
          { why: 'Now there are no fractions left.', text: '5(' + X + ' − 1) − 2(' + X + ' + 1) = 3.' },
          { why: 'Expand and solve.', text: '5' + X + ' − 5 − 2' + X + ' − 2 = 3, so 3' + X + ' = 10 and ' + X + ' = <b>' + F(10, 3) + '</b>.' },
        ],
        tip: 'Two different moves: changing 0.2 into 1 inside one fraction (multiply its top and bottom by 5) keeps that fraction the same; multiplying both sides of the equation by the LCM changes every term, including the number on the right.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Solve ' + F('2' + X + ' − 1', 3) + ' − ' + F(X + ' + 2', 4) + ' = 1.', template: X + ' = {0}', blanks: [{ answer: 22 / 5, signed: true }],
          hint: 'Multiply every term by 12 (including the 1).', solution: ['4(2' + X + ' − 1) − 3(' + X + ' + 2) = 12.', '8' + X + ' − 4 − 3' + X + ' − 6 = 12, so 5' + X + ' = 22.', X + ' = <b>' + F(22, 5) + '</b>'] },
        { id: '2b', level: 1, type: 'mcq', prompt: 'Arjun clears the fractions in ' + F(X, 2) + ' − ' + F(X + ' − 1', 3) + ' = 1. Which first line is correct?', options: ['3' + X + ' − 2(' + X + ' − 1) = 6', '3' + X + ' − 2' + X + ' − 1 = 6', '3' + X + ' − 2(' + X + ' − 1) = 1', '3' + X + ' − 2' + X + ' + 1 = 1'], answer: 0,
          hint: 'Multiply every term, including the right side, by 6, and keep ' + X + ' − 1 in brackets.', solution: ['× 6: 3' + X + ' − 2(' + X + ' − 1) = 6.', 'Then ' + X + ' + 2 = 6 and ' + X + ' = 4.'] },
      ],
    },
    {
      title: 'Equations with absolute values', idea: 'Case by case',
      master: {
        prompt: 'Solve |' + X + ' − 1| = 2' + X + '.',
        steps: [
          { why: 'An absolute value is never negative, so the right side must be ≥ 0.', text: '2' + X + ' ≥ 0, so ' + X + ' ≥ 0.' },
          { why: 'Two cases: the inside equals 2' + X + ' or its opposite.', text: X + ' − 1 = 2' + X + ' gives ' + X + ' = −1, but ' + X + ' must be ≥ 0: reject.' },
          { why: '', text: X + ' − 1 = −2' + X + ' gives 3' + X + ' = 1, ' + X + ' = ' + F(1, 3) + '. ✓' },
          { why: 'Check.', text: '|' + F(1, 3) + ' − 1| = ' + F(2, 3) + ' = 2 × ' + F(1, 3) + ' ✓. Answer: ' + X + ' = <b>' + F(1, 3) + '</b>.' },
        ],
        tip: 'When the right side contains ' + X + ', it must be ≥ 0. Always check each answer in the original equation.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'Solve |3' + X + ' − 1| = 8.', template: X + ' = {0}', blanks: [{ kind: 'set', answer: [3, -7 / 3] }],
          hint: '3' + X + ' − 1 = 8 or 3' + X + ' − 1 = −8.', solution: [X + ' = 3 or ' + X + ' = −' + F(7, 3) + '.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'Solve |' + X + ' + 2| = 3' + X + ' − 2.', template: X + ' = {0}', blanks: [{ kind: 'set', answer: [2] }],
          hint: 'Need 3' + X + ' − 2 ≥ 0. Try both cases and check.', solution: [X + ' + 2 = 3' + X + ' − 2 gives ' + X + ' = 2 (right side 4 ✓).', X + ' + 2 = −(3' + X + ' − 2) gives ' + X + ' = 0, but then the right side is −2 &lt; 0: reject.', 'Answer: <b>2</b>'] },
        { id: '3c', level: 3, type: 'blanks', prompt: 'Solve ||' + X + '| − 3| = 1.', template: X + ' = {0}', blanks: [{ kind: 'set', answer: [4, -4, 2, -2] }],
          hint: '|' + X + '| − 3 = 1 or |' + X + '| − 3 = −1.', solution: ['|' + X + '| = 4 or |' + X + '| = 2.', X + ' = <b>±4 or ±2</b>'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Solve 2(' + X + ' + 3) − 5(1 − ' + X + ') = 3(' + X + ' − 1).', template: X + ' = {0}', blanks: [{ answer: -1, signed: true }],
      hint: '2' + X + ' + 6 − 5 + 5' + X + ' = 3' + X + ' − 3.', solution: ['7' + X + ' + 1 = 3' + X + ' − 3, so 4' + X + ' = −4 and ' + X + ' = <b>−1</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Solve ' + F(X, 3) + ' − ' + F(X + ' − 1', 6) + ' = 1.', template: X + ' = {0}', blanks: [{ answer: 5, signed: true }],
      hint: '× 6.', solution: ['2' + X + ' − (' + X + ' − 1) = 6, so ' + X + ' + 1 = 6 and ' + X + ' = <b>5</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Solve ' + F('0.1' + X + ' − 0.2', '0.02') + ' − ' + F(X + ' + 1', '0.5') + ' = 3.', template: X + ' = {0}', blanks: [{ answer: 5, signed: true }],
      hint: F('0.1' + X + ' − 0.2', '0.02') + ' = ' + F('10' + X + ' − 20', 2) + ' = 5' + X + ' − 10.', solution: ['5' + X + ' − 10 − 2(' + X + ' + 1) = 3.', '3' + X + ' − 12 = 3, so ' + X + ' = <b>5</b>.'] },
    { id: 'd', level: 1, type: 'blanks', prompt: 'Solve |' + X + ' − 2| = 3.', template: X + ' = {0}', blanks: [{ kind: 'set', answer: [5, -1] }],
      hint: X + ' is 3 away from 2.', solution: [X + ' = 5 or −1.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: X + ' = −2 is a solution of <i>a</i>' + X + ' + 3 = 2' + X + ' − <i>a</i>. Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: 7, signed: true }],
      hint: 'Put ' + X + ' = −2 in: −2<i>a</i> + 3 = −4 − <i>a</i>.', solution: ['−2<i>a</i> + 3 = −4 − <i>a</i>, so −<i>a</i> = −7 and <i>a</i> = <b>7</b>.'] },
    { id: 'f', level: 3, type: 'blanks', prompt: 'Solve ' + F(1, 2) + '{' + F(1, 2) + '[' + F(1, 2) + '(' + X + ' − 1) − 1] − 1} − 1 = 0.', template: X + ' = {0}', blanks: [{ answer: 15, signed: true }],
      hint: 'Peel from the outside: ' + F(1, 2) + '{…} = 1, so {…} = 2.', solution: ['{' + F(1, 2) + '[…] − 1} = 2, so ' + F(1, 2) + '[…] = 3 and […] = 6.', F(1, 2) + '(' + X + ' − 1) − 1 = 6, so ' + F(1, 2) + '(' + X + ' − 1) = 7.', X + ' − 1 = 14, ' + X + ' = <b>15</b>.'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'Solve |2' + X + ' + 1| = |' + X + ' − 3|.', template: X + ' = {0}', blanks: [{ kind: 'set', answer: [-4, 2 / 3] }],
      hint: 'Two absolute values are equal when the insides are equal or opposite.', solution: ['2' + X + ' + 1 = ' + X + ' − 3 gives ' + X + ' = −4.', '2' + X + ' + 1 = −(' + X + ' − 3) gives 3' + X + ' = 2, ' + X + ' = ' + F(2, 3) + '.', 'Answer: <b>−4 or ' + F(2, 3) + '</b>'] },
    { id: 'h', level: 2, exam: true, type: 'blanks', prompt: 'Solve ' + F('3' + X + ' + 2', 2) + ' − 1 = ' + F('2' + X + ' − 1', 4) + ' − ' + F('2' + X + ' + 1', 5) + '.', template: X + ' = {0}', blanks: [{ answer: -9 / 28, signed: true }],
      hint: 'Multiply every term by 20.', solution: ['10(3' + X + ' + 2) − 20 = 5(2' + X + ' − 1) − 4(2' + X + ' + 1).', '30' + X + ' = 10' + X + ' − 5 − 8' + X + ' − 4 = 2' + X + ' − 9.', '28' + X + ' = −9, so ' + X + ' = <b>−' + F(9, 28) + '</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> MOE G3 Secondary 1: solving linear equations, including those with fractional coefficients. Equations with absolute values are beyond the syllabus.',
};

const s1t11 = {
  id: 's1t11',
  title: 'Equations with Unknown Constants',
  intro: 'Sometimes an equation contains a letter such as <i>a</i> or <i>m</i> that stands for a fixed but unknown number. Clues about the solution let you find it.',
  skills: ['Linked solutions', 'Wrong-solution problems', 'Integer solutions', 'How many solutions?'],
  types: [
    {
      title: 'Linked solutions', idea: 'Solve the equation you can, use the link',
      master: {
        prompt: 'The solution of 2(' + X + ' − 1) = ' + X + ' + 3 is twice the solution of 3' + X + ' − <i>m</i> = ' + X + ' + 1. Find <i>m</i>.',
        steps: [
          { why: 'Solve the equation with no unknown constant.', text: '2' + X + ' − 2 = ' + X + ' + 3, so ' + X + ' = 5.' },
          { why: 'Solve the other in terms of <i>m</i>.', text: '2' + X + ' = <i>m</i> + 1, so ' + X + ' = ' + F('<i>m</i> + 1', 2) + '.' },
          { why: 'Use the link: first = 2 × second.', text: '5 = 2 × ' + F('<i>m</i> + 1', 2) + ' = <i>m</i> + 1, so <i>m</i> = <b>4</b>.' },
        ],
        tip: '"Same solution", "opposite solutions", "twice as big", "1 more": first solve each equation for ' + X + ', then turn the link into a new equation for the unknown constant.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: '4' + X + ' − 3 = ' + X + ' + 9 and 2' + X + ' + <i>a</i> = 5 have the same solution. Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: -3, signed: true }],
          hint: 'Solve the first: ' + X + ' = 4.', solution: [X + ' = 4, so 8 + <i>a</i> = 5 and <i>a</i> = <b>−3</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'The solutions of 3' + X + ' + 2 = 8 and ' + X + ' − 2<i>k</i> = 5 are opposite numbers. Find <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ answer: -3.5, signed: true }],
          hint: 'The first gives ' + X + ' = 2, so the second has solution −2.', solution: ['−2 − 2<i>k</i> = 5, so <i>k</i> = −' + F(7, 2) + '.'] },
      ],
    },
    {
      title: 'Wrong-solution problems', idea: 'Use the mistake as a clue',
      master: {
        prompt: 'Aisyah solved ' + F('2' + X + ' − 1', 3) + ' = ' + F(X + ' + <i>a</i>', 2) + ' − 1. When she cleared the fractions she forgot to multiply the "− 1" by 6, and got ' + X + ' = 2. Find <i>a</i> and the correct solution.',
        steps: [
          { why: 'Rebuild her wrong equation.', text: 'Her line: 2(2' + X + ' − 1) = 3(' + X + ' + <i>a</i>) − 1.' },
          { why: 'Her answer satisfies her wrong equation, so substitute it.', text: '2(3) = 3(2 + <i>a</i>) − 1, so 6 = 5 + 3<i>a</i> and <i>a</i> = <b>' + F(1, 3) + '</b>.' },
          { why: 'Now solve the real equation.', text: '2(2' + X + ' − 1) = 3(' + X + ' + ' + F(1, 3) + ') − 6, so 4' + X + ' − 2 = 3' + X + ' + 1 − 6 and ' + X + ' = <b>−3</b>.' },
        ],
        tip: 'A wrong answer still fits the wrong equation. Write the wrong equation down, substitute, and you get the unknown constant.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Solving 3(' + X + ' − <i>a</i>) = 2' + X + ' + 4, Arjun copied −<i>a</i> as +<i>a</i> and got ' + X + ' = 7. Find the correct solution.', template: X + ' = {0}', blanks: [{ answer: 1, signed: true }],
          hint: 'His equation 3(' + X + ' + <i>a</i>) = 2' + X + ' + 4 has solution 7.', solution: ['3(7 + <i>a</i>) = 18, so <i>a</i> = −1.', 'Correct: 3(' + X + ' + 1) = 2' + X + ' + 4, so ' + X + ' = <b>1</b>.'] },
      ],
    },
    {
      title: 'Integer solutions', idea: 'Use factors',
      master: {
        prompt: '<i>a</i> is an integer and <i>a</i>' + X + ' − 4 = 2' + X + ' has a <b>positive integer</b> solution. Find every possible <i>a</i>.',
        steps: [
          { why: 'Collect ' + X + ' terms.', text: '(<i>a</i> − 2)' + X + ' = 4, so ' + X + ' = ' + F(4, '<i>a</i> − 2') + '.' },
          { why: 'For a positive integer, <i>a</i> − 2 must be a positive factor of 4.', text: '<i>a</i> − 2 = 1, 2 or 4.' },
          { why: 'Answer.', text: '<i>a</i> = <b>3, 4 or 6</b> (giving ' + X + ' = 4, 2, 1).' },
        ],
        tip: 'Write ' + X + ' as a fraction. "Integer solution" means the bottom divides the top; list the factors (positive and negative if needed).',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: '<i>k</i> is an integer and <i>k</i>' + X + ' + 3 = 2' + X + ' − 1 has an integer solution. Find every possible <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ kind: 'set', answer: [3, 1, 4, 0, 6, -2] }],
          hint: '(<i>k</i> − 2)' + X + ' = −4. <i>k</i> − 2 is a factor of 4, positive or negative.', solution: ['<i>k</i> − 2 ∈ {±1, ±2, ±4}.', '<i>k</i> ∈ {<b>3, 1, 4, 0, 6, −2</b>}'] },
        { id: '3b', level: 2, type: 'blanks', prompt: '<i>m</i> is a positive integer and (<i>m</i> + 1)' + X + ' = 6 has a positive integer solution. Find every possible <i>m</i>.', template: '<i>m</i> = {0}', blanks: [{ kind: 'set', answer: [1, 2, 5] }],
          hint: '<i>m</i> + 1 is a factor of 6 and at least 2.', solution: ['<i>m</i> + 1 ∈ {2, 3, 6}, so <i>m</i> ∈ {<b>1, 2, 5</b>}.'] },
      ],
    },
    {
      title: 'How many solutions?', idea: 'Case by case',
      master: {
        prompt: 'For the equation (<i>a</i> − 3)' + X + ' = <i>b</i> + 2, when does it have (1) exactly one solution, (2) no solution, (3) infinitely many solutions?',
        steps: [
          { why: 'If the coefficient is not 0, divide.', text: '(1) <i>a</i> ≠ 3: exactly one solution, ' + X + ' = ' + F('<i>b</i> + 2', '<i>a</i> − 3') + '.' },
          { why: 'If the coefficient is 0, the equation says 0 = <i>b</i> + 2.', text: '(2) <i>a</i> = 3 and <i>b</i> ≠ −2: 0 = a non-zero number, <b>no solution</b>.' },
          { why: '', text: '(3) <i>a</i> = 3 and <i>b</i> = −2: 0 = 0, true for every ' + X + ': <b>infinitely many</b>.' },
        ],
        tip: 'For <i>A</i>' + X + ' = <i>B</i>: <i>A</i> ≠ 0 → one solution; <i>A</i> = 0, <i>B</i> ≠ 0 → none; <i>A</i> = <i>B</i> = 0 → infinitely many.',
      },
      practice: [
        { id: '4a', level: 2, type: 'blanks', prompt: '<i>m</i>' + X + ' − 2 = 3' + X + ' + <i>n</i> has infinitely many solutions. Find <i>m</i> and <i>n</i>.', template: '<i>m</i> = {0}, <i>n</i> = {1}', blanks: [{ answer: 3, signed: true, label: 'm' }, { answer: -2, signed: true, label: 'n' }],
          hint: '(<i>m</i> − 3)' + X + ' = <i>n</i> + 2. Both sides must be 0.', solution: ['<i>m</i> − 3 = 0 and <i>n</i> + 2 = 0: <i>m</i> = 3, <i>n</i> = −2.'] },
        { id: '4b', level: 2, type: 'blanks', prompt: '(2<i>a</i> − 1)' + X + ' = <i>a</i> + 2 has no solution. Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: 0.5 }],
          hint: 'The coefficient is 0, and the right side is not.', solution: ['2<i>a</i> − 1 = 0 gives <i>a</i> = ' + F(1, 2) + '; then <i>a</i> + 2 = ' + F(5, 2) + ' ≠ 0 ✓'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: X + ' = 3 is a solution of 2' + X + ' + <i>a</i> = ' + X + ' − 1. Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: -4, signed: true }],
      hint: '6 + <i>a</i> = 2.', solution: ['<i>a</i> = <b>−4</b>'] },
    { id: 'b', level: 2, type: 'blanks', prompt: '2' + X + ' − 1 = 3 and ' + X + ' + <i>a</i> = 4 − 2<i>a</i> have the same solution. Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: 2 / 3 }],
      hint: X + ' = 2.', solution: ['2 + <i>a</i> = 4 − 2<i>a</i>, so 3<i>a</i> = 2 and <i>a</i> = ' + F(2, 3) + '.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'The solution of 3' + X + ' + 5 = 2' + X + ' + <i>k</i> is negative. Which values can <i>k</i> take?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'k<5' }],
      hint: X + ' = <i>k</i> − 5.', solution: [X + ' = <i>k</i> − 5 &lt; 0, so <b><i>k</i> &lt; 5</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '(<i>k</i> − 1)' + X + '² + 3' + X + ' − 2 = 0 is a <b>linear</b> equation in ' + X + '. Find <i>k</i> and the solution.', template: '<i>k</i> = {0}, ' + X + ' = {1}', blanks: [{ answer: 1, label: 'k' }, { answer: 2 / 3, label: 'x' }],
      hint: 'A linear equation has no ' + X + '² term.', solution: ['<i>k</i> − 1 = 0, so <i>k</i> = 1.', '3' + X + ' − 2 = 0, so ' + X + ' = ' + F(2, 3) + '.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<i>m</i> is a positive integer and 2' + X + ' + <i>m</i> = 7 has a positive integer solution. Find every possible <i>m</i>.', template: '<i>m</i> = {0}', blanks: [{ kind: 'set', answer: [1, 3, 5] }],
      hint: X + ' = ' + F('7 − <i>m</i>', 2) + ' must be a positive integer.', solution: ['7 − <i>m</i> must be even and positive: <i>m</i> = <b>1, 3 or 5</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'For which values does <i>a</i>' + X + ' = <i>b</i> have <b>no</b> solution?', options: ['<i>a</i> = 0 and <i>b</i> ≠ 0', '<i>a</i> = 0 and <i>b</i> = 0', '<i>a</i> ≠ 0', '<i>b</i> = 0'], answer: 0,
      hint: 'If <i>a</i> = 0 the equation reads 0 = <i>b</i>.', solution: ['<b><i>a</i> = 0 and <i>b</i> ≠ 0</b>: then 0 = <i>b</i> is false for every ' + X + '.'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'Chloe solved 5' + X + ' − <i>a</i> = 2' + X + ' + 7 but misread −<i>a</i> as −2<i>a</i>, getting ' + X + ' = 3. Find the correct solution.', template: X + ' = {0}', blanks: [{ answer: 8 / 3, signed: true }],
      hint: 'Her equation 5' + X + ' − 2<i>a</i> = 2' + X + ' + 7 is true at ' + X + ' = 3.', solution: ['15 − 2<i>a</i> = 13, so <i>a</i> = 1.', 'Correct: 5' + X + ' − 1 = 2' + X + ' + 7, so 3' + X + ' = 8 and ' + X + ' = <b>' + F(8, 3) + '</b>.'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: 'For which values of <i>a</i> does |' + X + ' − 2| = <i>a</i> have exactly two solutions?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'a>0' }],
      hint: X + ' is <i>a</i> units from 2. How many such points are there when <i>a</i> &gt; 0, <i>a</i> = 0, <i>a</i> &lt; 0?', solution: ['<i>a</i> &gt; 0: two points (2 ± <i>a</i>). <i>a</i> = 0: one. <i>a</i> &lt; 0: none.', 'Answer: <b><i>a</i> &gt; 0</b>'] },
  ],
  adult: '<b>Syllabus link.</b> MOE G3 Secondary 1 linear equations, used in a more abstract way. Letters standing for unknown constants ("parameters") and the case analysis of <i>A</i>' + X + ' = <i>B</i> prepare pupils for Sec 3–4 and Additional Mathematics.',
};

const s1t12 = {
  id: 's1t12',
  title: 'New Definitions with Equations',
  intro: 'Two invented kinds of equation. Read each definition carefully, test it on a simple case, then set up an equation from it.',
  skills: ['Following a definition', 'Setting up equations'],
  beyond: 'Beyond Sec 1',
  types: [
    {
      title: 'Sum-solution equations', idea: 'Read, then follow the rule',
      master: {
        prompt: 'Call <i>a</i>' + X + ' = <i>b</i> (<i>a</i> ≠ 0) a <b>sum-solution equation</b> if its solution equals <i>a</i> + <i>b</i>.<br>(1) Is −2' + X + ' = 4 a sum-solution equation?<br>(2) If 3' + X + ' = <i>m</i> is one, find <i>m</i>.',
        steps: [
          { why: 'Compare the solution with <i>a</i> + <i>b</i>.', text: '(1) The solution is ' + X + ' = −2, but <i>a</i> + <i>b</i> = −2 + 4 = 2. <b>No.</b>' },
          { why: 'Set the solution equal to <i>a</i> + <i>b</i>.', text: '(2) The solution is ' + F('<i>m</i>', 3) + ', and <i>a</i> + <i>b</i> = 3 + <i>m</i>. So ' + F('<i>m</i>', 3) + ' = 3 + <i>m</i>.' },
          { why: 'Solve.', text: '<i>m</i> = 9 + 3<i>m</i>, so <i>m</i> = <b>−' + F(9, 2) + '</b>. Check: 3' + X + ' = −' + F(9, 2) + ' gives ' + X + ' = −' + F(3, 2) + ' = 3 − ' + F(9, 2) + ' ✓' },
        ],
        tip: 'Write the definition as an equation in the unknown constant, then solve as usual.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: '−4' + X + ' = <i>n</i> is a sum-solution equation. Find <i>n</i>.', template: '<i>n</i> = {0}', blanks: [{ answer: 16 / 5, signed: true }],
          hint: '−' + F('<i>n</i>', 4) + ' = −4 + <i>n</i>.', solution: ['−<i>n</i> = −16 + 4<i>n</i>, so 5<i>n</i> = 16 and <i>n</i> = ' + F(16, 5) + '.'] },
      ],
    },
    {
      title: 'Neighbour equations', idea: 'Read, then follow the rule',
      master: {
        prompt: 'Two linear equations are <b>neighbours</b> if their solutions differ by exactly 1. Are 2' + X + ' − 4 = 0 and 3' + X + ' − 9 = 0 neighbours? If ' + X + ' − 2 = 0 and 2' + X + ' + <i>m</i> = 0 are neighbours, find <i>m</i>.',
        steps: [
          { why: 'Solve both.', text: '2' + X + ' − 4 = 0 gives 2; 3' + X + ' − 9 = 0 gives 3. They differ by 1: <b>yes</b>.' },
          { why: '"Differ by 1" can go either way.', text: X + ' − 2 = 0 gives 2, so the other solution is 1 or 3.' },
          { why: 'Solve for <i>m</i> in each case.', text: '2' + X + ' + <i>m</i> = 0 gives ' + X + ' = −' + F('<i>m</i>', 2) + '. So −' + F('<i>m</i>', 2) + ' = 1 or 3, and <i>m</i> = <b>−2 or −6</b>.' },
        ],
        tip: '"Differ by 1" does not say which is bigger: check both cases.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: '3' + X + ' + <i>k</i> = 0 and ' + X + ' + 1 = 0 are neighbours. Find <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ kind: 'set', answer: [6, 0] }],
          hint: 'The second solution is −1, so the first is 0 or −2.', solution: [X + ' = −' + F('<i>k</i>', 3) + ' = 0 or −2, so <i>k</i> = <b>0 or 6</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which is a sum-solution equation?', options: ['2' + X + ' = −4', '3' + X + ' = 4', '−' + X + ' = 3', '5' + X + ' = 1'], answer: 0,
      hint: 'For <i>a</i>' + X + ' = <i>b</i>, check ' + F('<i>b</i>', '<i>a</i>') + ' = <i>a</i> + <i>b</i>.', solution: ['2' + X + ' = −4: solution −2 = 2 + (−4) ✓. The others fail.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'Define <i>a</i> ⊕ <i>b</i> = 2<i>a</i> − 3<i>b</i>. Solve ' + X + ' ⊕ (' + X + ' − 1) = 5.', template: X + ' = {0}', blanks: [{ answer: -2, signed: true }],
      hint: '2' + X + ' − 3(' + X + ' − 1) = 5.', solution: ['−' + X + ' + 3 = 5, so ' + X + ' = <b>−2</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Call a linear equation <b>balanced</b> if its solution equals the constant term on its right side. If 4' + X + ' + 3 = <i>c</i> is balanced, find <i>c</i>.', template: '<i>c</i> = {0}', blanks: [{ answer: -1, signed: true }],
      hint: 'The solution is ' + F('<i>c</i> − 3', 4) + ' and must equal <i>c</i>.', solution: [F('<i>c</i> − 3', 4) + ' = <i>c</i>, so <i>c</i> − 3 = 4<i>c</i> and <i>c</i> = <b>−1</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Define [<i>a</i>, <i>b</i>] = <i>a</i>' + X + ' + <i>b</i>. If [2, −1] = [−1, 5], find ' + X + '.', template: X + ' = {0}', blanks: [{ answer: 2, signed: true }],
      hint: '2' + X + ' − 1 = −' + X + ' + 5.', solution: ['3' + X + ' = 6, so ' + X + ' = <b>2</b>.'] },
    { id: 'e', level: 3, exam: true, type: 'blanks', prompt: '−2' + X + ' = <i>mn</i> + <i>n</i> is a sum-solution equation, and its solution is <i>n</i>. Find <i>m</i> and <i>n</i>.', template: '<i>m</i> = {0}, <i>n</i> = {1}', blanks: [{ answer: -3, signed: true, label: 'm' }, { answer: -2 / 3, signed: true, label: 'n' }],
      hint: 'Solution = <i>a</i> + <i>b</i> gives <i>n</i> = −2 + <i>mn</i> + <i>n</i>, so <i>mn</i> = 2. Then solve −2<i>n</i> = <i>mn</i> + <i>n</i>.',
      solution: ['Sum-solution: <i>n</i> = −2 + <i>mn</i> + <i>n</i>, so <i>mn</i> = 2.', 'Solution is <i>n</i>: −2<i>n</i> = <i>mn</i> + <i>n</i> = 2 + <i>n</i>, so <i>n</i> = −' + F(2, 3) + '.', '<i>m</i> = 2 ÷ <i>n</i> = <b>−3</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Practice in reading a definition and turning it into an equation (MOE G3 Secondary 1 linear equations). The names are invented for these questions.',
};

export default { s1t10, s1t11, s1t12 };
