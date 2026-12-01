// S1 Chapter 4 · Linear Inequalities — topics 17–18 and the bounding method page. Original content, Singapore context.
import { frac } from '../../format.js';
import { flow, rangeLine } from './draw.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>', Y = '<i>y</i>', M = '<i>m</i>', A = '<i>a</i>', K = '<i>k</i>';
const sysT = (a, b) => `<br>${a},<br>${b}<br>`;

const s1t17 = {
  id: 's1t17',
  title: 'Inequalities with Unknown Constants',
  beyond: 'Sec 2–3 topic',
  intro: 'An inequality, or a pair of inequalities, with a letter such as ' + M + ' in it. Solve it as if ' + M + ' were a number, draw the answer on a number line, then use what you are told to pin down ' + M + '.',
  skills: ['From a known solution set', 'Has a solution or not', 'Counting whole-number solutions', 'Linked to an equation'],
  types: [
    {
      title: 'From a known solution set', idea: 'Match the boundary',
      master: {
        prompt: 'The solution set of ' + sysT('2(' + X + ' − 1) + 3 &gt; ' + X + ' + ' + M + ' &nbsp;(1)', F(X + ' + 2', 3) + ' ≥ ' + F(X, 2) + ' &nbsp;(2)') + 'is 2 &lt; ' + X + ' ≤ 4. Find ' + M + '.',
        steps: [
          { why: 'Treat ' + M + ' as a number and solve each inequality.', text: '(1): 2' + X + ' + 1 &gt; ' + X + ' + ' + M + ', so ' + X + ' &gt; ' + M + ' − 1. &nbsp; (2): × 6: 2' + X + ' + 4 ≥ 3' + X + ', so ' + X + ' ≤ 4.' },
          { why: 'Together: ' + M + ' − 1 &lt; ' + X + ' ≤ 4. Compare with the given set 2 &lt; ' + X + ' ≤ 4.', text: 'The lower ends must match: ' + M + ' − 1 = 2.',
            art: () => rangeLine(-1, 6, { ranges: [{ from: 2, to: 4, lo: 'open', hi: 'closed' }], marks: [{ v: 2, label: 'm − 1' }, { v: 4, label: '4', color: '#4b4fc9' }], label: 'Number line from −1 to 6 with a bar from m − 1, drawn at 2 with an open circle, to 4 with a filled circle' }) },
          { why: 'Answer.', text: M + ' = <b>3</b>.' },
        ],
        tip: 'Each end of the given set comes from one of the inequalities. Find which one, and set that boundary equal to the given number.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'The solution set of 2' + X + ' − ' + A + ' &lt; 3 is ' + X + ' &lt; 2. Find ' + A + '.', template: A + ' = {0}', blanks: [{ answer: 1, signed: true }],
          hint: X + ' &lt; ' + F('3 + <i>a</i>', 2) + '.', solution: [F('3 + <i>a</i>', 2) + ' = 2, so ' + A + ' = <b>1</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'The solution set of ' + X + ' − 1 &gt; 2' + X + ' − 4 and ' + X + ' &lt; ' + A + ' together is ' + X + ' &lt; 3. Which values can ' + A + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'a>=3' }],
          hint: 'The first gives ' + X + ' &lt; 3. "Both" means the smaller upper bound wins.', solution: ['We need 3 to be the smaller bound: ' + A + ' ≥ 3.', 'If ' + A + ' = 3 the set is still ' + X + ' &lt; 3 ✓. Answer: <b>' + A + ' ≥ 3</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'Define <i>p</i> ⊗ <i>q</i> = <i>p</i> − 2<i>q</i>. Solve ' + X + ' ⊗ 2 &lt; 1.', template: '{0}', blanks: [{ kind: 'ineq', answer: 'x<5' }],
          hint: X + ' − 4 &lt; 1.', solution: ['<b>' + X + ' &lt; 5</b>'] },
      ],
    },
    {
      title: 'Has a solution or not', idea: 'Do the two pieces overlap?',
      master: {
        prompt: 'For ' + sysT(F('2' + X + ' + 1', 3) + ' − ' + F(X + ' − 1', 2) + ' &gt; 1', X + ' − ' + M + ' &lt; 2' + M + ' + 1,') + 'find the values of ' + M + ' for which (1) there is a solution, (2) there is none.',
        steps: [
          { why: 'Solve each.', text: '× 6: 4' + X + ' + 2 − 3' + X + ' + 3 &gt; 6, so ' + X + ' &gt; 1. The second gives ' + X + ' &lt; 3' + M + ' + 1.' },
          { why: 'There is a solution only if the right end is beyond the left end.', text: '(1) 3' + M + ' + 1 &gt; 1, so <b>' + M + ' &gt; 0</b>.',
            art: () => rangeLine(-1, 5, { ranges: [{ from: 1, to: Infinity, lo: 'open', hi: null, color: '#4b4fc9' }, { from: -Infinity, to: 3, lo: null, hi: 'open', color: '#d6453a', lift: 30 }], marks: [{ v: 1, label: '1', color: '#4b4fc9' }, { v: 3, label: '3m + 1', color: '#d6453a', lift: 30 }], label: 'Number line with a blue ray to the right of 1 (open circle) and a red ray to the left of 3m + 1 (open circle, drawn at 3); the two rays overlap between them' }) },
          { why: 'Otherwise none. Test the edge case.', text: '(2) <b>' + M + ' ≤ 0</b>. At ' + M + ' = 0: ' + X + ' &gt; 1 and ' + X + ' &lt; 1, no solution ✓' },
        ],
        tip: 'Not sure whether to include "="? Put the boundary value in and see what happens.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: X + ' − 2' + A + ' &gt; 1 and ' + X + ' &lt; 3 have no common solution. Which values can ' + A + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'a>=1' }],
          hint: X + ' &gt; 2' + A + ' + 1 and ' + X + ' &lt; 3. No overlap when 2' + A + ' + 1 ≥ 3.', solution: ['<b>' + A + ' ≥ 1</b> (at ' + A + ' = 1: ' + X + ' &gt; 3 and ' + X + ' &lt; 3, none ✓).'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'The pair ' + K + ' − 1 &lt; ' + X + ' &lt; ' + K + ' + 4 and 2 &lt; ' + X + ' &lt; 7 has solutions, and the solution set is 2 &lt; ' + X + ' &lt; ' + K + ' + 4. Which values can ' + K + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: '-2<k<=3' }],
          hint: 'Lower end 2 wins: ' + K + ' − 1 ≤ 2. Upper end ' + K + ' + 4 wins: ' + K + ' + 4 ≤ 7. Not empty: ' + K + ' + 4 &gt; 2.', solution: [K + ' ≤ 3 and ' + K + ' &gt; −2.', '<b>−2 &lt; ' + K + ' ≤ 3</b>'] },
      ],
    },
    {
      title: 'Counting whole-number solutions', idea: 'Draw it and count the dots',
      master: {
        prompt: 'The pair ' + sysT(F(X + ' + 3', 3) + ' ≥ ' + F('3' + X + ' + 5', 6), '3' + X + ' − ' + M + ' &gt; 0') + 'has exactly 3 integer solutions. Find the values of ' + M + '.',
        steps: [
          { why: 'Solve.', text: '× 6: 2' + X + ' + 6 ≥ 3' + X + ' + 5, so ' + X + ' ≤ 1. The second gives ' + X + ' &gt; ' + F(M, 3) + '.' },
          { why: 'Counting down from 1, the three integers are 1, 0 and −1.', text: 'So −2 must be left out and −1 kept: ' + F(M, 3) + ' lies in −2 ≤ ' + F(M, 3) + ' &lt; −1.',
            art: () => rangeLine(-4, 2, { ranges: [{ from: -1.6, to: 1, lo: 'open', hi: 'closed' }], dots: [{ v: -1 }, { v: 0 }, { v: 1 }], marks: [{ v: -1.6, label: 'm/3' }, { v: 1, label: '1', color: '#4b4fc9' }], label: 'Number line from −4 to 2 with a bar from m/3 (open circle, drawn between −2 and −1) to 1 (filled circle); green dots on the integers −1, 0 and 1' }) },
          { why: 'Check the ends. ' + F(M, 3) + ' = −2: ' + X + ' &gt; −2 keeps −1, 0, 1 ✓. ' + F(M, 3) + ' = −1: ' + X + ' &gt; −1 loses −1 ✗.', text: '<b>−6 ≤ ' + M + ' &lt; −3</b>.' },
        ],
        tip: 'Find the integers first, then ask where the moving end may sit. Test each end separately.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: X + ' ≥ −1 and ' + X + ' &lt; ' + A + ' together have exactly 4 integer solutions. Which values can ' + A + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: '2<a<=3' }],
          hint: 'The integers are −1, 0, 1, 2.', solution: ['2 must be in, 3 must be out: <b>2 &lt; ' + A + ' ≤ 3</b>.'] },
        { id: '3b', level: 1, type: 'blanks', prompt: 'List the positive integer solutions of 3' + X + ' − 2 &lt; 10.', template: X + ' = {0}', blanks: [{ kind: 'set', answer: [1, 2, 3] }],
          hint: X + ' &lt; 4.', solution: ['<b>1, 2, 3</b>'] },
      ],
    },
    {
      title: 'Linked to an equation', idea: 'Two conditions, one range',
      master: {
        prompt: 'The equation 3' + X + ' − ' + M + ' = 2(' + X + ' − 1) has a non-negative solution, and the pair ' + X + ' ≥ ' + M + ' − 3, ' + X + ' &lt; 4 has a solution. Find the sum of all possible integers ' + M + '.',
        steps: [
          { why: 'Solve the equation for ' + X + '.', text: X + ' = ' + M + ' − 2 ≥ 0, so ' + M + ' ≥ 2.' },
          { why: 'The pair overlaps when the lower end is below 4.', text: M + ' − 3 &lt; 4, so ' + M + ' &lt; 7.' },
          { why: 'Combine and add.', text: '2 ≤ ' + M + ' &lt; 7: ' + M + ' = 2, 3, 4, 5, 6. Sum = <b>20</b>.' },
        ],
        tip: 'Each condition gives its own range for ' + M + '. The answer is where the ranges overlap.',
      },
      practice: [
        { id: '4a', level: 2, type: 'blanks', prompt: 'The solution of ' + X + ' + ' + Y + ' = 2' + K + ', ' + X + ' − ' + Y + ' = 4 has ' + Y + ' &gt; 0. Which values can ' + K + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'k>2' }],
          hint: Y + ' = ' + K + ' − 2.', solution: ['<b>' + K + ' &gt; 2</b>'] },
        { id: '4b', level: 2, type: 'blanks', prompt: 'The solution of 2' + X + ' − ' + K + ' = 4 satisfies 1 ≤ ' + X + ' &lt; 3. Which values can ' + K + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: '-2<=k<2' }],
          hint: X + ' = ' + F('<i>k</i> + 4', 2) + '.', solution: ['1 ≤ ' + F('<i>k</i> + 4', 2) + ' &lt; 3, so 2 ≤ ' + K + ' + 4 &lt; 6.', '<b>−2 ≤ ' + K + ' &lt; 2</b>'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'The solution of (' + A + ' − 1)' + X + ' &gt; ' + A + ' − 1 is ' + X + ' &lt; 1. Which values can ' + A + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'a<1' }],
      hint: 'Dividing flips the sign only when the number is negative.', solution: [A + ' − 1 &lt; 0, so <b>' + A + ' &lt; 1</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: X + ' &gt; 2 and ' + X + ' &lt; ' + M + ' have no common solution. Which values can ' + M + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'm<=2' }],
      hint: 'Try ' + M + ' = 2.', solution: ['<b>' + M + ' ≤ 2</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many integers satisfy −1 &lt; ' + F('2' + X + ' + 1', 3) + ' ≤ 3?', template: '{0}', blanks: [{ answer: 6 }],
      hint: '−3 &lt; 2' + X + ' + 1 ≤ 9.', solution: ['−2 &lt; ' + X + ' ≤ 4: −1, 0, 1, 2, 3, 4. <b>6</b> integers.'] },
    { id: 'd', level: 1, type: 'blanks', prompt: 'Find the smallest integer that satisfies 3(' + X + ' − 1) &gt; 2' + X + ' + 4.', template: '{0}', blanks: [{ answer: 8, signed: true }],
      hint: X + ' &gt; 7.', solution: ['<b>8</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: X + ' − ' + A + ' ≥ 0 and 5 − 2' + X + ' &gt; 1 together have exactly 3 integer solutions. Which values can ' + A + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: '-2<a<=-1' }],
      hint: A + ' ≤ ' + X + ' &lt; 2. The integers are 1, 0, −1.', solution: ['−1 in, −2 out: <b>−2 &lt; ' + A + ' ≤ −1</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The solution of 3' + X + ' + ' + M + ' = 2' + X + ' − 4 is negative. Which values can ' + M + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'm>-4' }],
      hint: X + ' = −4 − ' + M + '.', solution: ['−4 − ' + M + ' &lt; 0, so <b>' + M + ' &gt; −4</b>.'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'The solution of 2' + X + ' + ' + Y + ' = 1 + 3' + M + ', ' + X + ' + 2' + Y + ' = 1 − ' + M + ' has ' + X + ' + ' + Y + ' &lt; 0. Which values can ' + M + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'm<-1' }],
      hint: 'Add the equations: 3(' + X + ' + ' + Y + ') = 2 + 2' + M + '.', solution: [X + ' + ' + Y + ' = ' + F('2 + 2<i>m</i>', 3) + ' &lt; 0, so <b>' + M + ' &lt; −1</b>.'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: 'The integer solutions of ' + X + ' &gt; ' + A + ', ' + X + ' ≤ 2 are exactly 1 and 2. Which values can ' + A + ' take?', template: '{0}', blanks: [{ kind: 'ineq', answer: '0<=a<1' }],
      hint: '1 in, 0 out.', solution: ['<b>0 ≤ ' + A + ' &lt; 1</b> (at ' + A + ' = 0, ' + X + ' &gt; 0 leaves out 0 ✓).'] },
  ],
  adult: '<b>Syllabus link.</b> Simple linear inequalities are MOE G3 <b>Secondary 2</b>; pairs of inequalities (simultaneous) are Secondary 3. Inequalities with parameters go beyond both and use number lines heavily. <b>Earlier levels:</b> P6 Topic 5, Simple Inequalities, previewed the idea using positive multipliers only.',
};

const s1t18 = {
  id: 's1t18',
  title: 'Inequalities in Real Life',
  beyond: 'Sec 2–3 topic',
  intro: '"At least", "at most", "not more than", "fewer than": these words turn a real situation into inequalities. Solve, then remember the answer must make sense, often a whole number.',
  skills: ['Counting the plans', 'Sharing with leftovers', 'Staying within limits'],
  types: [
    {
      title: 'Counting the plans', icon: '🪴', idea: 'Two limits, whole-number answers',
      master: {
        prompt: 'A school buys 40 plants for its garden: orchids at $12 each and ferns at $8 each. It wants at least 15 orchids and can spend at most $400. How many different plans are there, and which is cheapest?',
        steps: [
          { why: 'Let there be ' + A + ' orchids, so 40 − ' + A + ' ferns.', text: 'Cost: 12' + A + ' + 8(40 − ' + A + ') = 320 + 4' + A + '.' },
          { why: '"At most $400" and "at least 15".', text: '320 + 4' + A + ' ≤ 400 gives ' + A + ' ≤ 20. With ' + A + ' ≥ 15: 15 ≤ ' + A + ' ≤ 20.' },
          { why: A + ' is a whole number.', text: A + ' = 15, 16, 17, 18, 19, 20: <b>6 plans</b>. Cost rises with ' + A + ', so the cheapest is 15 orchids and 25 ferns, <b>$380</b>.' },
        ],
        tip: 'Key words: at least / not less than → ≥; at most / not more than / not exceeding → ≤; more than → &gt;; less than → &lt;.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'For a learning journey, 200 people need seats. A school hires 6 buses: big ones (45 seats, $300) and small ones (25 seats, $200). It can spend at most $1600. How many plans are there, and what does the cheapest cost?', template: '{0} plans, cheapest ${1}', blanks: [{ answer: 2, label: 'plans' }, { answer: 1500, label: 'cheapest' }],
          hint: 'Big buses <i>b</i>: 45<i>b</i> + 25(6 − <i>b</i>) ≥ 200 and 300<i>b</i> + 200(6 − <i>b</i>) ≤ 1600.', solution: ['20<i>b</i> ≥ 50 gives <i>b</i> ≥ 2.5; 100<i>b</i> ≤ 400 gives <i>b</i> ≤ 4.', '<i>b</i> = 3 or 4: <b>2</b> plans. Cheapest: 3 big, 3 small = <b>$1500</b>.'] },
      ],
    },
    {
      title: 'Sharing with leftovers', icon: '🛶', idea: 'The last one is partly full',
      master: {
        prompt: 'A class goes kayaking. With 3 pupils in each kayak, 2 pupils have no kayak. With 4 in each kayak (same number of kayaks), the last kayak has someone in it but is not full. How many kayaks could there be?',
        steps: [
          { why: 'Let there be ' + K + ' kayaks.', text: 'Pupils: 3' + K + ' + 2.' },
          { why: 'With 4 per kayak, the first ' + K + ' − 1 kayaks are full and the last holds 1, 2 or 3 pupils.', text: '4(' + K + ' − 1) &lt; 3' + K + ' + 2 &lt; 4' + K + '.' },
          { why: 'Solve both sides.', text: '3' + K + ' + 2 &lt; 4' + K + ' gives ' + K + ' &gt; 2. &nbsp; 4' + K + ' − 4 &lt; 3' + K + ' + 2 gives ' + K + ' &lt; 6.' },
          { why: 'Whole numbers.', text: K + ' = <b>3, 4 or 5</b> (with 11, 14 or 17 pupils).' },
        ],
        tip: '"The last one is not empty and not full" is a double inequality: more than the full ones before it, less than all full.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'If each child gets 3 sweets, 8 sweets are left. If each gets 5, the last child gets some sweets but fewer than 5. How many children could there be?', template: '{0}', blanks: [{ kind: 'set', answer: [5, 6] }],
          hint: '5(<i>n</i> − 1) &lt; 3<i>n</i> + 8 &lt; 5<i>n</i>.', solution: ['<i>n</i> &gt; 4 and <i>n</i> &lt; 6.5: <b>5 or 6</b>.'] },
      ],
    },
    {
      title: 'Staying within limits', icon: '🎧', idea: 'Every condition, then overlap',
      master: {
        prompt: 'Earbuds cost a shop $80 and usually sell for $120. In a sale, the price must be at most 90% of the usual price, and the shop wants a profit of at least 20% of cost. What is the greatest price cut it can give?',
        steps: [
          { why: 'Let the sale price be $<i>p</i>.', text: '<i>p</i> ≤ 0.9 × 120 = 108 and <i>p</i> − 80 ≥ 0.2 × 80, so <i>p</i> ≥ 96.' },
          { why: 'So 96 ≤ <i>p</i> ≤ 108. The biggest cut uses the lowest price.', text: '120 − 96 = <b>$24</b>.' },
        ],
        tip: 'Profit percentages are usually of the cost price; discounts are of the usual selling price. Read which one each sentence means.',
      },
      practice: [
        { id: '3a', level: 3, type: 'blanks', prompt: 'A positive whole number is put into this machine. It stops after exactly 3 rounds. How many starting numbers are possible?', art: () => flow([{ text: 'input n', kind: 'io' }, { text: '× 2' }, { text: '+ 1' }, { text: '> 100 ?', kind: 'test', yes: 'yes' }, { text: 'stop', kind: 'io' }], { loop: [3, 1, 'no: put the result back in'], label: 'Flowchart: input n, multiply by 2, add 1; if the result is more than 100 stop, otherwise go back and repeat with the result' }),
          template: '{0}', blanks: [{ answer: 13 }],
          hint: 'After 2 rounds: 4<i>n</i> + 3 ≤ 100. After 3 rounds: 8<i>n</i> + 7 &gt; 100.', solution: ['<i>n</i> ≤ 24.25 and <i>n</i> &gt; 11.625.', '<i>n</i> = 12 to 24: <b>13</b> numbers.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Chloe has $50. She buys a $14 book and some $3 pens. At most how many pens can she buy?', template: '{0}', blanks: [{ answer: 12 }],
      hint: '14 + 3<i>n</i> ≤ 50.', solution: ['<i>n</i> ≤ 12: <b>12</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A quiz has 20 questions: +5 for each correct answer, −2 for each wrong or blank one. At least how many must be correct to score 70 or more?', template: '{0}', blanks: [{ answer: 16 }],
      hint: '5<i>c</i> − 2(20 − <i>c</i>) ≥ 70.', solution: ['7<i>c</i> ≥ 110, <i>c</i> ≥ 15.7…: <b>16</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Plan A costs $20 + 10¢ a minute; plan B costs $35 + 4¢ a minute. For which numbers of minutes ' + X + ' is plan B cheaper?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'x>250' }],
      hint: '35 + 0.04' + X + ' &lt; 20 + 0.1' + X + '.', solution: ['15 &lt; 0.06' + X + ': <b>' + X + ' &gt; 250</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Arjun has $60 and saves $15 a week. Wei Ming has $150 and spends $10 a week. After how many whole weeks does Arjun first have more?', template: '{0} weeks', blanks: [{ answer: 4 }],
      hint: '60 + 15<i>w</i> &gt; 150 − 10<i>w</i>.', solution: ['25<i>w</i> &gt; 90, <i>w</i> &gt; 3.6: <b>4</b>.'] },
    { id: 'e', level: 2, exam: true, type: 'blanks', prompt: 'A class buys 10 notebooks: type A at $4 and type B at $6. It spends at most $50 and wants at least 3 of type B. How many plans are there?', template: '{0}', blanks: [{ answer: 3 }],
      hint: '4' + A + ' + 6(10 − ' + A + ') ≤ 50 and 10 − ' + A + ' ≥ 3.', solution: [A + ' ≥ 5 and ' + A + ' ≤ 7: ' + A + ' = 5, 6, 7. <b>3</b> plans.'] },
    { id: 'f', level: 3, exam: true, type: 'blanks', prompt: '30 pupils at a school camp sleep in chalets: rooms for 3 cost $300 a night, rooms for 2 cost $240 a night. Every room used is full. The total must be under $3420, and there must be no more 3-person rooms than 2-person rooms. How many arrangements are there?', template: '{0}', blanks: [{ answer: 2 }],
      hint: X + ' rooms for 3 leave ' + F('30 − 3<i>x</i>', 2) + ' rooms for 2, so ' + X + ' must be even.', solution: ['Cost: 300' + X + ' + 120(30 − 3' + X + ') = 3600 − 60' + X + ' &lt; 3420, so ' + X + ' &gt; 3.', X + ' ≤ ' + F('30 − 3<i>x</i>', 2) + ' gives ' + X + ' ≤ 6.', X + ' even: 4 or 6. <b>2</b> arrangements.'] },
  ],
  adult: '<b>Syllabus link.</b> Forming and solving linear inequalities from word problems is MOE G3 Sec 2; pairs of conditions (simultaneous inequalities) appear in Sec 3.',
};

const s1M5 = {
  id: 's1M5',
  title: 'Method: Bounding a Sum',
  intro: 'When an equation has too many unknowns to solve directly, but the unknowns must be whole numbers, you can trap them: replace every term by the biggest one (or the smallest one) to get an inequality, then check the few values left.',
  skills: ['Trapping an unknown', 'Unit fractions', 'Estimating a sum'],
  beyond: 'Beyond Sec 1',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>What is bounding?</b> If <i>a</i> &gt; <i>b</i> &gt; <i>c</i> &gt; 0, then 3<i>c</i> &lt; <i>a</i> + <i>b</i> + <i>c</i> &lt; 3<i>a</i>: a sum lies between "all smallest" and "all biggest". Making an expression a little bigger or a little smaller like this turns an equation into inequalities. When the unknowns are whole numbers, those inequalities leave only a few values to test.' },
  types: [
    {
      label: 'The method', title: 'Trapping an unknown', icon: '🔧', idea: 'All biggest, all smallest',
      master: {
        prompt: X + ' is a positive integer and ' + F(1, X) + ' + ' + F(1, X + ' + 1') + ' + ' + F(1, X + ' + 2') + ' = ' + F(13, 12) + '. Find ' + X + '.',
        steps: [
          { why: 'Step 1: order the terms.', text: F(1, X) + ' &gt; ' + F(1, X + ' + 1') + ' &gt; ' + F(1, X + ' + 2') + '.' },
          { why: 'Step 2: replace all by the biggest, then all by the smallest.', text: F(3, X + ' + 2') + ' &lt; ' + F(13, 12) + ' &lt; ' + F(3, X) + '.' },
          { why: 'Step 3: solve each.', text: X + ' &lt; ' + F(36, 13) + ' and ' + X + ' + 2 &gt; ' + F(36, 13) + ', so ' + F(10, 13) + ' &lt; ' + X + ' &lt; ' + F(36, 13) + ': ' + X + ' = 1 or 2.' },
          { why: 'Step 4: test the candidates.', text: X + ' = 1: 1 + ' + F(1, 2) + ' + ' + F(1, 3) + ' = ' + F(11, 6) + ' ✗. &nbsp; ' + X + ' = 2: ' + F(1, 2) + ' + ' + F(1, 3) + ' + ' + F(1, 4) + ' = ' + F(13, 12) + ' ✓. So ' + X + ' = <b>2</b>.' },
        ],
        tip: 'Bounding only narrows the field. Always test the candidates in the original equation.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: X + ' is a positive integer and ' + F(1, X) + ' + ' + F(1, X + ' + 1') + ' = ' + F(7, 12) + '. Find ' + X + '.', template: X + ' = {0}', blanks: [{ answer: 3 }],
          hint: F(2, X + ' + 1') + ' &lt; ' + F(7, 12) + ' &lt; ' + F(2, X) + '.', solution: [F(17, 7) + ' &lt; ' + X + ' &lt; ' + F(24, 7) + ', so ' + X + ' = 3.', F(1, 3) + ' + ' + F(1, 4) + ' = ' + F(7, 12) + ' ✓'] },
      ],
    },
    {
      label: 'Using it', title: 'Unit fractions', icon: '✔', idea: 'The smallest denominator is trapped',
      master: {
        prompt: A + ' &lt; <i>b</i> are positive integers and ' + F(1, A) + ' + ' + F(1, '<i>b</i>') + ' = ' + F(1, 2) + '. Find them.',
        steps: [
          { why: F(1, A) + ' is the bigger term, so it is more than half the sum.', text: F(2, A) + ' &gt; ' + F(1, 2) + ', so ' + A + ' &lt; 4.' },
          { why: 'Each term is less than the whole sum.', text: F(1, A) + ' &lt; ' + F(1, 2) + ', so ' + A + ' &gt; 2. So ' + A + ' = 3.' },
          { why: 'Then <i>b</i>.', text: F(1, '<i>b</i>') + ' = ' + F(1, 2) + ' − ' + F(1, 3) + ' = ' + F(1, 6) + ': <b>' + A + ' = 3, <i>b</i> = 6</b>.' },
        ],
        tip: 'With three unknowns, trap the smallest first, then repeat the trick for the remaining two.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: A + ' &lt; <i>b</i> are positive integers and ' + F(1, A) + ' + ' + F(1, '<i>b</i>') + ' = ' + F(1, 3) + '. Find them.', template: '(' + A + ', <i>b</i>) = {0}', blanks: [{ kind: 'pair', answer: [4, 12] }],
          hint: '3 &lt; ' + A + ' &lt; 6. Try 4 and 5.', solution: [A + ' = 4: ' + F(1, '<i>b</i>') + ' = ' + F(1, 12) + ' ✓. ' + A + ' = 5: ' + F(1, '<i>b</i>') + ' = ' + F(2, 15) + ', not a unit fraction.', '<b>(4, 12)</b>'] },
        { id: '2b', level: 3, type: 'blanks', prompt: A + ' &lt; <i>b</i> &lt; <i>c</i> are positive integers and ' + F(1, A) + ' + ' + F(1, '<i>b</i>') + ' + ' + F(1, '<i>c</i>') + ' = 1. Find <i>c</i>.', template: '<i>c</i> = {0}', blanks: [{ answer: 6 }],
          hint: F(3, A) + ' &gt; 1 gives ' + A + ' &lt; 3, and ' + A + ' ≠ 1. Then ' + F(1, '<i>b</i>') + ' + ' + F(1, '<i>c</i>') + ' = ' + F(1, 2) + '.', solution: [A + ' = 2. Then, as in the worked example, <i>b</i> = 3 and <i>c</i> = <b>6</b>.'] },
      ],
    },
    {
      label: 'Going further', title: 'Estimating a sum', icon: '📏', idea: 'Squeeze between two easy numbers',
      master: {
        prompt: '<i>S</i> = 1 ÷ (' + F(1, 11) + ' + ' + F(1, 12) + ' + … + ' + F(1, 20) + '). What is the whole-number part of <i>S</i>?',
        steps: [
          { why: 'There are 10 terms. Each lies between ' + F(1, 20) + ' and ' + F(1, 11) + '.', text: F(10, 20) + ' &lt; sum &lt; ' + F(10, 11) + '.' },
          { why: 'Dividing 1 by the sum turns the inequalities round.', text: F(11, 10) + ' &lt; <i>S</i> &lt; 2.' },
          { why: 'Answer.', text: 'The whole-number part is <b>1</b>.' },
        ],
        tip: 'If the bounds are not tight enough, split the sum into two groups and bound each group separately.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: '<i>S</i> = 1 ÷ (' + F(1, 2001) + ' + ' + F(1, 2002) + ' + … + ' + F(1, 2010) + '). Find the whole-number part of <i>S</i>.', template: '{0}', blanks: [{ answer: 200 }],
          hint: F(10, 2010) + ' &lt; sum &lt; ' + F(10, 2001) + '.', solution: ['200.1 &lt; <i>S</i> &lt; 201: <b>200</b>.'] },
        { id: '3b', level: 3, type: 'proof', prompt: 'Show that 1 + ' + F(1, 2) + ' + ' + F(1, 3) + ' + … + ' + F(1, 8) + ' &gt; ' + F(5, 2) + '.',
          hint: 'Group the terms as 1, ' + F(1, 2) + ', (' + F(1, 3) + ' + ' + F(1, 4) + '), (' + F(1, 5) + ' + … + ' + F(1, 8) + ') and bound each group by its smallest term.',
          solution: ['' + F(1, 3) + ' + ' + F(1, 4) + ' &gt; ' + F(1, 4) + ' + ' + F(1, 4) + ' = ' + F(1, 2) + ', because ' + F(1, 3) + ' &gt; ' + F(1, 4) + '.', F(1, 5) + ' + ' + F(1, 6) + ' + ' + F(1, 7) + ' + ' + F(1, 8) + ' &gt; 4 × ' + F(1, 8) + ' = ' + F(1, 2) + ', because the first three terms are bigger than ' + F(1, 8) + '.', 'So the whole sum &gt; 1 + ' + F(1, 2) + ' + ' + F(1, 2) + ' + ' + F(1, 2) + ' = ' + F(5, 2) + '.'],
          checklist: ['I grouped the terms so that each group\'s smallest term times its size is exactly ' + F(1, 2) + '.', 'I replaced every term in a group by the smallest one, and said why that makes the group smaller.', 'I explained why the inequality is strict (&gt;, not ≥).', 'I added the lower bounds correctly to reach ' + F(5, 2) + '.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which is true for ' + F(1, 3) + ' + ' + F(1, 4) + ' + ' + F(1, 5) + '?', options: ['It is between ' + F(3, 5) + ' and 1', 'It is less than ' + F(3, 5), 'It is more than 1', 'It equals ' + F(3, 4)], answer: 0,
      hint: 'All biggest: ' + F(3, 3) + '. All smallest: ' + F(3, 5) + '.', solution: [F(3, 5) + ' &lt; sum &lt; 1 (in fact ' + F(47, 60) + ').'] },
    { id: 'b', level: 2, type: 'blanks', prompt: X + ' is a positive integer and ' + F(1, X) + ' + ' + F(1, X + ' + 1') + ' + ' + F(1, X + ' + 2') + ' + ' + F(1, X + ' + 3') + ' = ' + F(319, 420) + '. Find ' + X + '.', template: X + ' = {0}', blanks: [{ answer: 4 }],
      hint: F(4, X + ' + 3') + ' &lt; ' + F(319, 420) + ' &lt; ' + F(4, X) + '.', solution: [X + ' &lt; ' + F(1680, 319) + ' ≈ 5.3 and ' + X + ' + 3 &gt; 5.3, so ' + X + ' = 3, 4 or 5.', X + ' = 3 gives ' + F(57, 60) + ' ✗; ' + X + ' = 5 gives ' + F(533, 840) + ' ✗; ' + X + ' = 4: ' + F(1, 4) + ' + ' + F(1, 5) + ' + ' + F(1, 6) + ' + ' + F(1, 7) + ' = ' + F(319, 420) + ' ✓. <b>' + X + ' = 4</b>.'] },
    { id: 'c', level: 2, exam: true, type: 'blanks', prompt: 'Find the whole-number part of 1 ÷ (' + F(1, 31) + ' + ' + F(1, 32) + ' + … + ' + F(1, 40) + ').', template: '{0}', blanks: [{ answer: 3 }],
      hint: F(10, 40) + ' &lt; sum &lt; ' + F(10, 31) + '.', solution: ['3.1 &lt; answer &lt; 4: <b>3</b>.'] },
  ],
  adult: '<b>Beyond Sec 1.</b> Bounding ("放缩") is an olympiad technique. It needs only fractions and inequalities, but the habit of trapping a whole number between bounds is valuable well beyond school.',
};

export default { s1t17, s1t18, s1M5 };
