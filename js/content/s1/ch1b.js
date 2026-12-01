// S1 Chapter 1 · Real Numbers — topics 3 and 4. Original content, Singapore context.
import { frac } from '../../format.js';
import { numberLine } from './draw.js';

const F = (a, b) => frac(a, b);
const M = (w, a, b) => `${w}${F(a, b)}`; // mixed number
const nl = (pts, lab, a = -4, b = 4) => numberLine(a, b, { minor: 0.5, points: pts, label: lab });

const s1t03 = {
  id: 's1t03',
  title: 'Clever Calculation',
  intro: 'Long sums like 1 − 2 + 3 − 4 + … + 2025 − 2026 look scary, but they collapse once you see the right grouping. Five tricks: group, split, substitute, telescope, and flip.',
  skills: ['Grouping', 'Splitting mixed numbers', 'Whole substitution', 'Telescoping sums', 'Using the reciprocal'],
  types: [
    {
      title: 'Grouping', idea: 'Look for structure',
      master: {
        prompt: 'Work out 1 − 2 + 3 − 4 + 5 − 6 + … + 2025 − 2026.',
        steps: [
          { why: 'Pair neighbouring terms.', text: '(1 − 2) + (3 − 4) + … + (2025 − 2026). Each bracket is −1.' },
          { why: 'Count the pairs.', text: 'There are 2026 numbers, so 2026 ÷ 2 = 1013 pairs.' },
          { why: 'Multiply.', text: '1013 × (−1) = <b>−1013</b>.' },
        ],
        tip: 'Before you start, look at how the signs repeat. If they repeat every 2 terms, group in twos; every 4 terms, group in fours. Then count the groups carefully.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'Work out 2 − 4 + 6 − 8 + … + 98 − 100.', template: '{0}', blanks: [{ answer: -50, signed: true }],
          hint: 'Each pair (2 − 4), (6 − 8), … is −2. How many pairs?', solution: ['There are 50 numbers, so 25 pairs.', 'Each pair is −2: 25 × (−2) = <b>−50</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Work out 1 + 2 − 3 − 4 + 5 + 6 − 7 − 8 + … + 97 + 98 − 99 − 100.', template: '{0}', blanks: [{ answer: -100, signed: true }],
          hint: 'The signs repeat every 4 terms: + + − −.', solution: ['Group in fours: (1 + 2 − 3 − 4) = −4, (5 + 6 − 7 − 8) = −4, …', '100 numbers make 25 groups.', '25 × (−4) = <b>−100</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'Work out 2026 − 2025 + 2024 − 2023 + … + 2 − 1.', template: '{0}', blanks: [{ answer: 1013, signed: true }],
          hint: 'Pair (2026 − 2025), (2024 − 2023), …', solution: ['Each pair is 1, and there are 2026 ÷ 2 = 1013 pairs.', 'Answer: <b>1013</b>'] },
      ],
    },
    {
      title: 'Splitting mixed numbers', idea: 'Change the form',
      master: {
        prompt: 'Work out (−' + M(5, 5, 6) + ') + (−' + M(9, 2, 3) + ') + ' + M(17, 3, 4) + ' + (−' + M(3, 1, 2) + ').',
        steps: [
          { why: 'A mixed number is a whole number plus a fraction, with the same sign.', text: '−' + M(5, 5, 6) + ' = −5 − ' + F(5, 6) + ', and so on.' },
          { why: 'Add the whole numbers.', text: '−5 − 9 + 17 − 3 = 0.' },
          { why: 'Add the fractions with a common denominator.', text: '−' + F(5, 6) + ' − ' + F(2, 3) + ' + ' + F(3, 4) + ' − ' + F(1, 2) + ' = ' + F('−10 − 8 + 9 − 6', 12) + ' = −' + F(15, 12) + ' = −' + F(5, 4) + '.' },
          { why: 'Combine.', text: '0 + (−' + F(5, 4) + ') = <b>−' + F(5, 4) + '</b> (that is −' + M(1, 1, 4) + ').' },
        ],
        tip: 'Split each mixed number into its whole part and its fraction part, keeping the sign on both. Whole numbers often cancel neatly.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Work out (−' + M(2024, 5, 6) + ') + (−' + M(2023, 2, 3) + ') + ' + M(4048, 2, 3) + ' + (−' + M(1, 1, 2) + '). Give your answer as a fraction.',
          template: '{0}', blanks: [{ answer: -4 / 3, signed: true }],
          hint: 'Whole parts: −2024 − 2023 + 4048 − 1. Fraction parts: −' + F(5, 6) + ' − ' + F(2, 3) + ' + ' + F(2, 3) + ' − ' + F(1, 2) + '.',
          solution: ['Whole parts: −2024 − 2023 + 4048 − 1 = 0.', 'Fractions: −' + F(5, 6) + ' − ' + F(1, 2) + ' = −' + F(8, 6) + ' = −' + F(4, 3) + '.', 'Answer: <b>−' + F(4, 3) + '</b>'] },
        { id: '2b', level: 1, type: 'blanks', prompt: 'Work out 3.25 + (−' + M(2, 3, 5) + ') + 5.75 + (−' + M(8, 2, 5) + ').', template: '{0}', blanks: [{ answer: -2, signed: true }],
          hint: 'Group the numbers that make whole numbers: 3.25 + 5.75 and ' + M(2, 3, 5) + ' + ' + M(8, 2, 5) + '.',
          solution: ['3.25 + 5.75 = 9.', '−' + M(2, 3, 5) + ' − ' + M(8, 2, 5) + ' = −11.', '9 − 11 = <b>−2</b>'] },
      ],
    },
    {
      title: 'Substituting a whole expression', idea: 'Treat a chunk as one thing',
      master: {
        prompt: 'Work out (1 + ' + F(1, 2) + ' + ' + F(1, 3) + ')(' + F(1, 2) + ' + ' + F(1, 3) + ' + ' + F(1, 4) + ') − (1 + ' + F(1, 2) + ' + ' + F(1, 3) + ' + ' + F(1, 4) + ')(' + F(1, 2) + ' + ' + F(1, 3) + ').',
        steps: [
          { why: 'The chunk ' + F(1, 2) + ' + ' + F(1, 3) + ' appears everywhere. Give it a name.', text: 'Let <i>A</i> = ' + F(1, 2) + ' + ' + F(1, 3) + ' and <i>B</i> = ' + F(1, 4) + '.' },
          { why: 'Rewrite with the letters.', text: '(1 + <i>A</i>)(<i>A</i> + <i>B</i>) − (1 + <i>A</i> + <i>B</i>)<i>A</i>.' },
          { why: 'Expand both products.', text: '= <i>A</i> + <i>B</i> + <i>A</i>² + <i>AB</i> − <i>A</i> − <i>A</i>² − <i>AB</i>.' },
          { why: 'Almost everything cancels.', text: '= <i>B</i> = <b>' + F(1, 4) + '</b>.' },
        ],
        tip: 'When the same long chunk appears more than once, replace it by a letter. The working becomes short algebra, and most terms cancel.',
      },
      practice: [
        { id: '3a', level: 3, type: 'blanks', prompt: 'Work out (' + F(1, 2) + ' + ' + F(1, 3) + ' + … + ' + F(1, 2025) + ')(1 + ' + F(1, 2) + ' + … + ' + F(1, 2024) + ') − (1 + ' + F(1, 2) + ' + … + ' + F(1, 2025) + ')(' + F(1, 2) + ' + … + ' + F(1, 2024) + ').',
          template: '{0}', blanks: [{ answer: 1 / 2025 }],
          hint: 'Let <i>A</i> = ' + F(1, 2) + ' + … + ' + F(1, 2024) + ' and <i>c</i> = ' + F(1, 2025) + '.',
          solution: ['Let <i>A</i> = ' + F(1, 2) + ' + … + ' + F(1, 2024) + ' and <i>c</i> = ' + F(1, 2025) + '.', 'The expression is (<i>A</i> + <i>c</i>)(1 + <i>A</i>) − (1 + <i>A</i> + <i>c</i>)<i>A</i>.', '= <i>A</i> + <i>A</i>² + <i>c</i> + <i>cA</i> − <i>A</i> − <i>A</i>² − <i>cA</i> = <i>c</i>.', 'Answer: <b>' + F(1, 2025) + '</b>'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'Given <i>x</i> − 2<i>y</i> = 3, find the value of 5 − 2<i>x</i> + 4<i>y</i>.', template: '{0}', blanks: [{ answer: -1, signed: true }],
          hint: '−2<i>x</i> + 4<i>y</i> = −2(<i>x</i> − 2<i>y</i>).', solution: ['5 − 2<i>x</i> + 4<i>y</i> = 5 − 2(<i>x</i> − 2<i>y</i>).', '= 5 − 2 × 3 = <b>−1</b>'] },
      ],
    },
    {
      title: 'Telescoping sums', idea: 'Split and cancel',
      master: {
        prompt: 'Work out ' + F(1, '1 × 2') + ' + ' + F(1, '2 × 3') + ' + ' + F(1, '3 × 4') + ' + … + ' + F(1, '99 × 100') + '.',
        steps: [
          { why: 'Spot the split.', text: F(1, '1 × 2') + ' = 1 − ' + F(1, 2) + ', ' + F(1, '2 × 3') + ' = ' + F(1, 2) + ' − ' + F(1, 3) + '. In general ' + F(1, '<i>n</i>(<i>n</i> + 1)') + ' = ' + F(1, '<i>n</i>') + ' − ' + F(1, '<i>n</i> + 1') + '.' },
          { why: 'Write every term this way.', text: '(1 − ' + F(1, 2) + ') + (' + F(1, 2) + ' − ' + F(1, 3) + ') + … + (' + F(1, 99) + ' − ' + F(1, 100) + ').' },
          { why: 'Neighbours cancel, like a folding telescope.', text: 'Only the first and last pieces are left: 1 − ' + F(1, 100) + ' = <b>' + F(99, 100) + '</b>.' },
        ],
        tip: 'Check the split by adding back: ' + F(1, '<i>n</i>') + ' − ' + F(1, '<i>n</i> + 1') + ' = ' + F(1, '<i>n</i>(<i>n</i> + 1)') + '. If the two factors differ by 2, you get ' + F(1, '<i>n</i>(<i>n</i> + 2)') + ' = ' + F(1, 2) + '(' + F(1, '<i>n</i>') + ' − ' + F(1, '<i>n</i> + 2') + ').',
      },
      practice: [
        { id: '4a', level: 2, type: 'blanks', prompt: 'Work out ' + F(1, '1 × 3') + ' + ' + F(1, '3 × 5') + ' + ' + F(1, '5 × 7') + ' + … + ' + F(1, '97 × 99') + '.', template: '{0}', blanks: [{ answer: 49 / 99 }],
          hint: F(1, '<i>n</i>(<i>n</i> + 2)') + ' = ' + F(1, 2) + '(' + F(1, '<i>n</i>') + ' − ' + F(1, '<i>n</i> + 2') + ').',
          solution: ['Each term splits: ' + F(1, '1 × 3') + ' = ' + F(1, 2) + '(1 − ' + F(1, 3) + '), and so on.', 'The sum is ' + F(1, 2) + '(1 − ' + F(1, 99) + ') = ' + F(1, 2) + ' × ' + F(98, 99) + ' = <b>' + F(49, 99) + '</b>'] },
        { id: '4b', level: 2, type: 'blanks', prompt: 'Work out ' + F(1, 2) + ' + ' + F(1, 6) + ' + ' + F(1, 12) + ' + ' + F(1, 20) + ' + … + ' + F(1, 90) + '.', template: '{0}', blanks: [{ answer: 0.9 }],
          hint: '2 = 1 × 2, 6 = 2 × 3, 12 = 3 × 4, … 90 = 9 × 10.',
          solution: ['The denominators are 1 × 2, 2 × 3, …, 9 × 10.', 'Sum = 1 − ' + F(1, 10) + ' = <b>' + F(9, 10) + '</b>'] },
        { id: '4c', level: 3, type: 'blanks', prompt: 'Work out ' + F(1, '1 + 2') + ' + ' + F(1, '1 + 2 + 3') + ' + … + ' + F(1, '1 + 2 + … + 10') + '.', template: '{0}', blanks: [{ answer: 9 / 11 }],
          hint: '1 + 2 + … + <i>n</i> = ' + F('<i>n</i>(<i>n</i> + 1)', 2) + ', so each term is ' + F(2, '<i>n</i>(<i>n</i> + 1)') + '.',
          solution: ['Each term is ' + F(2, '<i>n</i>(<i>n</i> + 1)') + ' = 2(' + F(1, '<i>n</i>') + ' − ' + F(1, '<i>n</i> + 1') + '), for <i>n</i> = 2 to 10.', 'Sum = 2(' + F(1, 2) + ' − ' + F(1, 11) + ') = 2 × ' + F(9, 22) + ' = <b>' + F(9, 11) + '</b>'] },
      ],
    },
    {
      title: 'Using the reciprocal', idea: 'Flip it',
      master: {
        prompt: 'Work out (−' + F(1, 30) + ') ÷ (' + F(2, 3) + ' − ' + F(1, 10) + ' + ' + F(1, 6) + ' − ' + F(2, 5) + ').',
        steps: [
          { why: 'Dividing by a sum is awkward. Its upside-down is easy.', text: 'First work out the reciprocal: (' + F(2, 3) + ' − ' + F(1, 10) + ' + ' + F(1, 6) + ' − ' + F(2, 5) + ') ÷ (−' + F(1, 30) + ').' },
          { why: 'Dividing by −' + F(1, 30) + ' means multiplying by −30.', text: '= ' + F(2, 3) + ' × (−30) − ' + F(1, 10) + ' × (−30) + ' + F(1, 6) + ' × (−30) − ' + F(2, 5) + ' × (−30) = −20 + 3 − 5 + 12 = −10.' },
          { why: 'Flip back.', text: 'The original is the reciprocal of −10: <b>−' + F(1, 10) + '</b>.' },
        ],
        tip: 'If <i>A</i> ÷ <i>B</i> is hard but <i>B</i> ÷ <i>A</i> is easy, work out <i>B</i> ÷ <i>A</i> and take its reciprocal.',
      },
      practice: [
        { id: '5a', level: 2, type: 'blanks', prompt: 'Work out (−' + F(1, 42) + ') ÷ (' + F(1, 6) + ' − ' + F(3, 14) + ' + ' + F(2, 3) + ' − ' + F(2, 7) + ').', template: '{0}', blanks: [{ answer: -1 / 14, signed: true }],
          hint: 'Work out (' + F(1, 6) + ' − ' + F(3, 14) + ' + ' + F(2, 3) + ' − ' + F(2, 7) + ') × (−42) first.',
          solution: ['Reciprocal: (' + F(1, 6) + ' − ' + F(3, 14) + ' + ' + F(2, 3) + ' − ' + F(2, 7) + ') × (−42) = −7 + 9 − 28 + 12 = −14.', 'So the original is <b>−' + F(1, 14) + '</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Work out 1 − 3 + 5 − 7 + … + 97 − 99.', template: '{0}', blanks: [{ answer: -50, signed: true }],
      hint: 'How many odd numbers from 1 to 99? Pair them.', solution: ['There are 50 odd numbers, so 25 pairs, each −2.', 'Answer: <b>−50</b>'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'Work out ' + M(99, 18, 19) + ' × (−19).', template: '{0}', blanks: [{ answer: -1899, signed: true }],
      hint: M(99, 18, 19) + ' = 100 − ' + F(1, 19) + '.', solution: ['(100 − ' + F(1, 19) + ') × (−19) = −1900 + 1 = <b>−1899</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Work out ' + F(1, '2 × 4') + ' + ' + F(1, '4 × 6') + ' + … + ' + F(1, '48 × 50') + '.', template: '{0}', blanks: [{ answer: 6 / 25 }],
      hint: F(1, '<i>n</i>(<i>n</i> + 2)') + ' = ' + F(1, 2) + '(' + F(1, '<i>n</i>') + ' − ' + F(1, '<i>n</i> + 2') + ').',
      solution: ['Sum = ' + F(1, 2) + '(' + F(1, 2) + ' − ' + F(1, 50) + ') = ' + F(1, 2) + ' × ' + F(24, 50) + ' = <b>' + F(6, 25) + '</b>'] },
    { id: 'd', level: 1, type: 'blanks', prompt: 'Work out 2 + 4 + 6 + … + 100.', template: '{0}', blanks: [{ answer: 2550 }],
      hint: 'Pair the first and last: 2 + 100, 4 + 98, …', solution: ['There are 50 numbers, making 25 pairs that each add to 102.', '25 × 102 = <b>2550</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Work out (1 − ' + F(1, '2²') + ')(1 − ' + F(1, '3²') + ')(1 − ' + F(1, '4²') + ') … (1 − ' + F(1, '10²') + ').', template: '{0}', blanks: [{ answer: 11 / 20 }],
      hint: '1 − ' + F(1, '<i>n</i>²') + ' = ' + F('(<i>n</i> − 1)(<i>n</i> + 1)', '<i>n</i> × <i>n</i>') + '.',
      solution: ['Each factor is ' + F('<i>n</i> − 1', '<i>n</i>') + ' × ' + F('<i>n</i> + 1', '<i>n</i>') + '.', 'Product of the first fractions: ' + F(1, 2) + ' × ' + F(2, 3) + ' × … × ' + F(9, 10) + ' = ' + F(1, 10) + '.', 'Product of the second fractions: ' + F(3, 2) + ' × ' + F(4, 3) + ' × … × ' + F(11, 10) + ' = ' + F(11, 2) + '.', 'Answer: ' + F(1, 10) + ' × ' + F(11, 2) + ' = <b>' + F(11, 20) + '</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Work out (' + F(1, 4) + ' − ' + F(5, 6) + ' + ' + F(7, 12) + ') × (−36).', template: '{0}', blanks: [{ answer: 0, signed: true }],
      hint: 'Use the distributive law: multiply each fraction by −36.', solution: ['−9 + 30 − 21 = <b>0</b>'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'If ' + F(1, '1 × 2') + ' + ' + F(1, '2 × 3') + ' + … + ' + F(1, '<i>n</i>(<i>n</i> + 1)') + ' = ' + F(2025, 2026) + ', find <i>n</i>.', template: '<i>n</i> = {0}', blanks: [{ answer: 2025 }],
      hint: 'The sum telescopes to 1 − ' + F(1, '<i>n</i> + 1') + '.', solution: ['1 − ' + F(1, '<i>n</i> + 1') + ' = ' + F('<i>n</i>', '<i>n</i> + 1') + ' = ' + F(2025, 2026) + '.', 'So <i>n</i> = <b>2025</b>.'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: 'Read: ' + F(1, '<i>n</i>(<i>n</i> + 2)') + ' = ' + F(1, 2) + '(' + F(1, '<i>n</i>') + ' − ' + F(1, '<i>n</i> + 2') + '). Use it to work out ' + F(1, '1 × 3') + ' + ' + F(1, '3 × 5') + ' + … + ' + F(1, '2025 × 2027') + '.', template: '{0}', blanks: [{ answer: 1013 / 2027 }],
      hint: 'The sum is ' + F(1, 2) + '(1 − ' + F(1, 2027) + ').', solution: [F(1, 2) + '(1 − ' + F(1, 2027) + ') = ' + F(1, 2) + ' × ' + F(2026, 2027) + ' = <b>' + F(1013, 2027) + '</b>'] },
  ],
  adult: '<b>Syllabus link.</b> MOE G3 Secondary 1: operations on rational numbers and the laws of arithmetic (commutative, associative, distributive). Telescoping sums and substituting a whole expression are enrichment; the second idea returns in Sec 2 algebra and in the method page "Substitute a Whole Expression".',
};

const s1t04 = {
  id: 's1t04',
  title: 'Using Absolute Value',
  intro: 'The absolute value |<i>x</i>| is the distance from <i>x</i> to 0. So |<i>x</i> − <i>a</i>| is the distance between <i>x</i> and <i>a</i>. That one idea removes signs, finds minimums and solves equations.',
  skills: ['Absolute value on the number line', 'Absolute value as distance', 'Simplifying with signs'],
  beyond: 'Beyond Sec 1',
  types: [
    {
      title: 'Absolute value and the number line', idea: 'Numbers and shapes together',
      master: {
        prompt: '<i>a</i> and <i>b</i> are marked on the number line. Simplify |<i>a</i>| − |<i>a</i> + <i>b</i>| + |<i>b</i> − <i>a</i>|.',
        art: () => nl([{ v: -2.5, label: 'a' }, { v: 1.2, label: 'b', color: '#7b61ff' }], 'a is between −3 and −2; b is between 1 and 2'),
        steps: [
          { why: 'Decide the sign of each expression inside | |.', text: '<i>a</i> &lt; 0. <i>a</i> is further from 0 than <i>b</i>, so <i>a</i> + <i>b</i> &lt; 0. <i>b</i> &gt; <i>a</i>, so <i>b</i> − <i>a</i> &gt; 0.' },
          { why: 'Positive: keep it. Negative: take its opposite.', text: '|<i>a</i>| = −<i>a</i>, |<i>a</i> + <i>b</i>| = −<i>a</i> − <i>b</i>, |<i>b</i> − <i>a</i>| = <i>b</i> − <i>a</i>.' },
          { why: 'Substitute and tidy up.', text: '−<i>a</i> − (−<i>a</i> − <i>b</i>) + (<i>b</i> − <i>a</i>) = −<i>a</i> + <i>a</i> + <i>b</i> + <i>b</i> − <i>a</i> = <b>2<i>b</i> − <i>a</i></b>.' },
        ],
        tip: 'For each |&nbsp;|, ask "is the inside positive or negative?" If it is negative, the bars turn it into its opposite: |<i>p</i>| = −<i>p</i> when <i>p</i> &lt; 0. Put brackets round the opposite before you remove anything.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: '<i>a</i>, <i>b</i> and <i>c</i> are marked on the number line. Simplify |<i>a</i> − <i>b</i>| + |<i>b</i> + <i>c</i>| − |<i>c</i> − <i>a</i>|.',
          art: nl([{ v: -3, label: 'c', color: '#3dbb6b' }, { v: -1, label: 'b', color: '#7b61ff' }, { v: 2, label: 'a' }], 'c at −3, b at −1, a at 2'),
          template: '{0}', blanks: [{ kind: 'expr', answer: '-2b', simplified: true }],
          hint: '<i>a</i> − <i>b</i> &gt; 0; <i>b</i> + <i>c</i> &lt; 0; <i>c</i> − <i>a</i> &lt; 0.',
          solution: ['|<i>a</i> − <i>b</i>| = <i>a</i> − <i>b</i>.', '|<i>b</i> + <i>c</i>| = −<i>b</i> − <i>c</i>.', '|<i>c</i> − <i>a</i>| = <i>a</i> − <i>c</i>.', '(<i>a</i> − <i>b</i>) + (−<i>b</i> − <i>c</i>) − (<i>a</i> − <i>c</i>) = <b>−2<i>b</i></b>'] },
        { id: '1b', level: 2, type: 'blanks', prompt: '|<i>x</i> − 2| = 2 − <i>x</i>. Which values can <i>x</i> take? Write an inequality.', template: '{0}', blanks: [{ kind: 'ineq', answer: 'x<=2' }],
          hint: '|<i>p</i>| = −<i>p</i> exactly when <i>p</i> ≤ 0.', solution: ['2 − <i>x</i> = −(<i>x</i> − 2), so we need <i>x</i> − 2 ≤ 0.', 'Answer: <b><i>x</i> ≤ 2</b>'] },
      ],
    },
    {
      title: 'Absolute value as distance', idea: 'Numbers and shapes together',
      master: {
        prompt: '(1) Find the smallest value of |<i>x</i> − 1| + |<i>x</i> + 3|, and the values of <i>x</i> that give it. (2) Solve |<i>x</i> − 1| + |<i>x</i> + 3| = 6.',
        steps: [
          { why: 'Read each part as a distance.', text: '|<i>x</i> − 1| is the distance from <i>x</i> to 1. |<i>x</i> + 3| = |<i>x</i> − (−3)| is the distance from <i>x</i> to −3.' },
          { why: 'Between the two points, the distances add up to the gap.', text: '(1) If <i>x</i> is anywhere from −3 to 1, the two distances add up to 1 − (−3) = 4. Outside, the total is more. Smallest value: <b>4</b>, when <b>−3 ≤ <i>x</i> ≤ 1</b>.',
            art: () => numberLine(-6, 4, { points: [{ v: -3, label: '−3', color: '#7b61ff' }, { v: 1, label: '1', color: '#7b61ff' }, { v: -0.5, label: 'x', below: true }], label: 'x between −3 and 1: distances add up to 4' }) },
          { why: '6 is 2 more than 4, so <i>x</i> is outside.', text: '(2) Outside the gap, the total is 4 plus twice the overhang. 2 × overhang = 2, so the overhang is 1: <i>x</i> = 1 + 1 = 2 or <i>x</i> = −3 − 1 = −4.' },
          { why: 'Answer.', text: '<i>x</i> = <b>2 or −4</b>. Check: |2 − 1| + |2 + 3| = 6 ✓, |−4 − 1| + |−4 + 3| = 6 ✓.' },
        ],
        tip: '|<i>x</i> − <i>a</i>| + |<i>x</i> − <i>b</i>| is smallest, and equals |<i>a</i> − <i>b</i>|, for every <i>x</i> between <i>a</i> and <i>b</i>.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Find the smallest value of |<i>x</i> + 2| + |<i>x</i> − 5|.', template: '{0}', blanks: [{ answer: 7 }],
          hint: 'It is the distance between −2 and 5.', solution: ['For −2 ≤ <i>x</i> ≤ 5 the sum is 5 − (−2) = <b>7</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Solve |<i>x</i> − 3| + |<i>x</i> + 1| = 8.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [-3, 5] }],
          hint: 'The gap between −1 and 3 is 4, so <i>x</i> sticks out by 2 on one side.',
          solution: ['The gap is 4, so the overhang is (8 − 4) ÷ 2 = 2.', '<i>x</i> = 3 + 2 = 5 or <i>x</i> = −1 − 2 = −3.', 'Answer: <b>5 or −3</b>'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'Find the smallest value of |<i>x</i> − 1| + |<i>x</i> − 2| + |<i>x</i> − 3|, and the value of <i>x</i> that gives it.', template: 'Smallest value {0}, when <i>x</i> = {1}', blanks: [{ answer: 2 }, { answer: 2 }],
          hint: 'Pair the outer two: |<i>x</i> − 1| + |<i>x</i> − 3| is at least 2. When is |<i>x</i> − 2| smallest?',
          solution: ['|<i>x</i> − 1| + |<i>x</i> − 3| ≥ 2, with equality for 1 ≤ <i>x</i> ≤ 3.', '|<i>x</i> − 2| ≥ 0, with equality at <i>x</i> = 2.', 'Both happen at <i>x</i> = 2, giving <b>2</b>.'] },
      ],
    },
    {
      title: 'Simplifying with signs', idea: 'Case by case',
      master: {
        prompt: '<i>a</i>, <i>b</i> and <i>c</i> are non-zero. What values can ' + F('<i>a</i>', '|<i>a</i>|') + ' + ' + F('<i>b</i>', '|<i>b</i>|') + ' + ' + F('<i>c</i>', '|<i>c</i>|') + ' take?',
        steps: [
          { why: 'Each piece is just a sign.', text: F('<i>a</i>', '|<i>a</i>|') + ' = 1 if <i>a</i> &gt; 0, and −1 if <i>a</i> &lt; 0. The same for <i>b</i> and <i>c</i>.' },
          { why: 'Count how many are negative.', text: '0 negative: 3. One negative: 1 + 1 − 1 = 1. Two negative: −1. Three negative: −3.' },
          { why: 'Answer.', text: 'The sum can be <b>3, 1, −1 or −3</b>.' },
        ],
        tip: F('<i>x</i>', '|<i>x</i>|') + ' is the sign of <i>x</i>: +1 or −1. Questions about such sums are really questions about how many of the letters are negative.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: '<i>abc</i> &gt; 0. What values can ' + F('<i>a</i>', '|<i>a</i>|') + ' + ' + F('<i>b</i>', '|<i>b</i>|') + ' + ' + F('<i>c</i>', '|<i>c</i>|') + ' take?', template: '{0}', blanks: [{ kind: 'set', answer: [3, -1] }],
          hint: 'For the product to be positive, how many of <i>a</i>, <i>b</i>, <i>c</i> can be negative?',
          solution: ['<i>abc</i> &gt; 0 means 0 or 2 of them are negative.', '0 negative: 3. Two negative: −1.', 'Answer: <b>3 or −1</b>'] },
        { id: '3b', level: 2, type: 'blanks', prompt: '|<i>a</i>| = 3, |<i>b</i>| = 5 and <i>a</i> &gt; <i>b</i>. Find every possible value of <i>a</i> − <i>b</i>.', template: '{0}', blanks: [{ kind: 'set', answer: [8, 2] }],
          hint: '<i>a</i> = ±3, <i>b</i> = ±5. Which pairs satisfy <i>a</i> &gt; <i>b</i>?',
          solution: ['If <i>b</i> = 5, no value of <i>a</i> (3 or −3) is bigger. So <i>b</i> = −5.', '<i>a</i> = 3: <i>a</i> − <i>b</i> = 8. <i>a</i> = −3: <i>a</i> − <i>b</i> = 2.', 'Answer: <b>8 or 2</b>'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Solve |<i>x</i> + 1| = 3.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [2, -4] }],
      hint: '<i>x</i> is 3 units from −1.', solution: ['<i>x</i> = −1 + 3 = 2 or <i>x</i> = −1 − 3 = −4.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '|<i>a</i> − 2| + |<i>b</i> + 3| = 0. Find <i>a</i> + <i>b</i>.', template: '{0}', blanks: [{ answer: -1, signed: true }],
      hint: 'Two numbers that are never negative add up to 0. What must each be?', solution: ['Both absolute values are 0: <i>a</i> = 2 and <i>b</i> = −3.', '<i>a</i> + <i>b</i> = <b>−1</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Solve |2<i>x</i> − 1| = 5.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [3, -2] }],
      hint: '2<i>x</i> − 1 = 5 or 2<i>x</i> − 1 = −5.', solution: ['2<i>x</i> − 1 = 5 gives <i>x</i> = 3; 2<i>x</i> − 1 = −5 gives <i>x</i> = −2.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find the smallest value of |<i>x</i> − 4| + |<i>x</i> + 6|.', template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Distance between 4 and −6.', solution: ['For −6 ≤ <i>x</i> ≤ 4 the sum is 10. Answer: <b>10</b>'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'If |<i>a</i>| = −<i>a</i>, which must be true?', options: ['<i>a</i> ≤ 0', '<i>a</i> &lt; 0', '<i>a</i> ≥ 0', '<i>a</i> = 0'], answer: 0,
      hint: 'Try <i>a</i> = 0 as well as a negative number.', solution: ['|<i>a</i>| = −<i>a</i> holds for every negative <i>a</i> and also for <i>a</i> = 0.', 'Answer: <b><i>a</i> ≤ 0</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<i>a</i> + <i>b</i> + <i>c</i> = 0 and <i>abc</i> &gt; 0. Find ' + F('<i>a</i>', '|<i>a</i>|') + ' + ' + F('<i>b</i>', '|<i>b</i>|') + ' + ' + F('<i>c</i>', '|<i>c</i>|') + '.', template: '{0}', blanks: [{ answer: -1, signed: true }],
      hint: 'If the product is positive, 0 or 2 are negative. Can all three be positive if they add up to 0?',
      solution: ['Three positive numbers cannot add up to 0, so exactly two are negative.', 'The sum is 1 − 1 − 1 = <b>−1</b>.'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: '<i>a</i> &lt; 0 &lt; <i>b</i> and |<i>a</i>| &gt; |<i>b</i>|. Simplify |<i>a</i> + <i>b</i>| − |<i>b</i> − <i>a</i>|.', template: '{0}', blanks: [{ kind: 'expr', answer: '-2b', simplified: true }],
      hint: '<i>a</i> + <i>b</i> &lt; 0 and <i>b</i> − <i>a</i> &gt; 0.', solution: ['|<i>a</i> + <i>b</i>| = −<i>a</i> − <i>b</i>; |<i>b</i> − <i>a</i>| = <i>b</i> − <i>a</i>.', '(−<i>a</i> − <i>b</i>) − (<i>b</i> − <i>a</i>) = <b>−2<i>b</i></b>'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: 'Find the smallest value of |<i>x</i> − 1| + |<i>x</i> − 3| + |<i>x</i> + 5|.', template: '{0}', blanks: [{ answer: 8 }],
      hint: 'The three points are −5, 1 and 3. Put <i>x</i> at the middle one.', solution: ['|<i>x</i> + 5| + |<i>x</i> − 3| ≥ 8, with equality for −5 ≤ <i>x</i> ≤ 3.', '|<i>x</i> − 1| ≥ 0, with equality at <i>x</i> = 1.', 'At <i>x</i> = 1 both are smallest: <b>8</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Absolute value is <b>not</b> in the MOE G3 Secondary Mathematics syllabus; the modulus appears later in Additional Mathematics. It is here because the source workbook teaches it at Grade 7, and the "distance" idea makes number-line reasoning very concrete. See also the method page "Zero Points for Absolute Values" and the investigation "The Best Spot for a Parcel Locker".',
};

export default { s1t03, s1t04 };
