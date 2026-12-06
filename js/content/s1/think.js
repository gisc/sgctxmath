// S1 · 21st Century Competencies (MOE 21CC) tasks, two per topic (ids w1, w2), added to each topic's practice.
// Each task carries `think` (a small label on the question card, see THINK in engine.js) and each topic a `cc`
// sentence for the parents' and teachers' notes. Values show through what the cast does, never as a moral.
// Answers are checked in tools/verify/s1/chN.py like every other question.
import { frac } from '../../format.js';

const X = '<i>x</i>', Y = '<i>y</i>', N = '<i>n</i>';
const F = (a, b) => frac(a, b);

export const THINK = {
  s1t01: {
    cc: 'Global awareness (comparing temperatures with a partner school abroad) and critical thinking (finding the flaw in a counting shortcut).',
    qs: [
      { id: 'w1', level: 1, think: 'world', type: 'blanks', prompt: 'One January morning, Class 1-2 has a video call with its partner school in Seoul. The Seoul pupils say it is −6 °C outside; in Singapore it is 27 °C. How many degrees warmer is Singapore, and which temperature is exactly halfway between the two?', template: '{0} °C warmer; halfway: {1} °C', blanks: [{ answer: 33, label: 'degrees warmer' }, { answer: 10.5, signed: true, label: 'halfway temperature' }],
        hint: 'Warmer by 27 − (−6). The halfway point of two numbers on a number line is their average.', solution: ['27 − (−6) = 27 + 6 = <b>33</b> °C warmer.', 'Halfway: (27 + (−6)) ÷ 2 = 21 ÷ 2 = <b>10.5</b> °C.'] },
      { id: 'w2', level: 2, think: 'error', type: 'mcq', prompt: 'Arjun counts the integers strictly between −3 and 3 by working out 3 − (−3) = 6, and answers 6. Aisyah lists them and gets a different answer. What went wrong?', options: ['Nothing: there are 6 integers', 'The difference counts the gaps between integers, not the integers; there are 5', 'He should add 1: there are 7', 'Negative numbers should not be counted: there are 2'], answer: 1,
        hint: 'List them: −2, −1, …', solution: ['The integers are −2, −1, 0, 1, 2: <b>5</b> of them.', '3 − (−3) = 6 counts the unit gaps from −3 to 3. With both ends left out there is one integer fewer than gaps.'] },
    ],
  },
  s1t02: {
    cc: 'Information skills (reading signed data in a table) and communication (explaining why a claim fails with a counterexample).',
    qs: [
      { id: 'w1', level: 1, think: 'data', type: 'mcq', prompt: 'Four Sec 1 classes tried a two-week "less screen time" challenge. Each class recorded the change in its average weekly screen time, in hours (a negative number means less time).<br><table class="tbl"><tr><th>Class</th><th>Change (hours)</th></tr><tr><td>1-1</td><td>−2.5</td></tr><tr><td>1-2</td><td>−[[f:7/3]]</td></tr><tr><td>1-3</td><td>+0.4</td></tr><tr><td>1-4</td><td>−2.45</td></tr></table>Which class cut its screen time the most?', options: ['1-1', '1-2', '1-3', '1-4'], answer: 0,
        hint: 'The biggest cut is the most negative number. Write [[f:7/3]] as a decimal.', solution: ['−[[f:7/3]] = −2.33…, so the order is −2.5 &lt; −2.45 &lt; −2.33… &lt; +0.4.', 'The most negative is <b>1-1</b> (−2.5 h). Class 1-3\'s screen time went up a little, which is worth asking about before drawing conclusions.'] },
      { id: 'w2', level: 2, think: 'explain', type: 'proof', prompt: 'Wei Ming says: "If <i>a</i> &gt; <i>b</i>, then ' + F(1, '<i>a</i>') + ' &lt; ' + F(1, '<i>b</i>') + ', always." Chloe thinks he is not quite right. Who is right? Explain, and say when the statement is true.',
        hint: 'Try one positive and one negative number.', solution: ['Chloe is right. Counterexample: <i>a</i> = 2, <i>b</i> = −1. Then <i>a</i> &gt; <i>b</i>, but [[f:1/2]] &gt; −1.', 'The statement is true when <i>a</i> and <i>b</i> are both positive or both negative (neither is 0).', 'Reason: when <i>ab</i> &gt; 0, ' + F(1, '<i>b</i>') + ' − ' + F(1, '<i>a</i>') + ' = (<i>a</i> − <i>b</i>) ÷ (<i>ab</i>) is positive.'],
        checklist: ['I gave a specific counterexample with numbers.', 'I said when the statement is true (same signs, not zero).', 'I gave a reason, not just examples, for the case where it is true.'] },
    ],
  },
  s1t03: {
    cc: 'Adaptive thinking (comparing a direct calculation with a structural one, and telling an estimate from an exact method) and critical thinking (checking how many pairs a pairing really makes).',
    qs: [
      { id: 'w1', level: 1, think: 'compare', type: 'mcq', prompt: 'Aisyah works out 99 × 37 + 37 the long way and gets 3700. Arjun gets 3700 in his head. Which idea makes Arjun\'s way exact and quick?', options: ['The distributive law: 99 × 37 + 1 × 37 = (99 + 1) × 37', 'Estimating: 99 is about 100, so the answer is about 3700', 'The commutative law: 99 × 37 = 37 × 99', 'The associative law: (99 × 37) × 1 = 99 × (37 × 1)'], answer: 0,
        hint: 'The second 37 is 1 × 37.', solution: ['99 × 37 + 1 × 37 = (99 + 1) × 37 = 100 × 37 = 3700.', 'This is the <b>distributive law</b>. Estimating would only say "about 3700"; this way is exact.'] },
      { id: 'w2', level: 2, think: 'error', type: 'blanks', prompt: 'Chloe works out 1 − 2 + 3 − 4 + … + 99 − 100 by pairing: (1 − 2) + (3 − 4) + … Each pair is −1. She says there are 100 pairs, so the answer is −100. Find the correct value.', template: '{0}', blanks: [{ answer: -50, signed: true }],
        hint: 'How many numbers are there, and how many are in each pair?', solution: ['100 numbers make 100 ÷ 2 = 50 pairs.', '50 × (−1) = <b>−50</b>.'] },
    ],
  },
  s1t04: {
    cc: 'Information skills (signed differences versus distances in fitness data) and communication (a counterexample, then the condition for equality).',
    qs: [
      { id: 'w1', level: 1, think: 'data', type: 'blanks', prompt: 'Five friends run the NAPFA 2.4 km and compare their times with their 12-minute target. In seconds, they are +15, −20, +5, −30 and +10 from the target (negative = faster). Arjun adds the differences as they are. Chloe adds how far each time is from the target. What does each get?', template: 'Arjun: {0} s; Chloe: {1} s', blanks: [{ answer: -20, signed: true, label: 'Arjun' }, { answer: 80, label: 'Chloe' }],
        hint: 'Chloe uses absolute values: |+15| + |−20| + …', solution: ['Arjun: 15 − 20 + 5 − 30 + 10 = <b>−20</b> s (the group is 20 s faster in total, but the fast and slow times cancel out).', 'Chloe: 15 + 20 + 5 + 30 + 10 = <b>80</b> s, the total distance from the target. Each sum answers a different question.'] },
      { id: 'w2', level: 2, think: 'explain', type: 'proof', prompt: 'Aisyah says |<i>a</i> + <i>b</i>| = |<i>a</i>| + |<i>b</i>| for all numbers <i>a</i> and <i>b</i>. Show that she is not always right, and say exactly when it is true.',
        hint: 'Try <i>a</i> = 3, <i>b</i> = −5.', solution: ['<i>a</i> = 3, <i>b</i> = −5: |3 + (−5)| = 2, but |3| + |−5| = 8.', 'It is true when <i>a</i> and <i>b</i> have the same sign, or one of them is 0 (that is, <i>ab</i> ≥ 0).', 'If the signs differ, part of one number cancels part of the other, so |<i>a</i> + <i>b</i>| &lt; |<i>a</i>| + |<i>b</i>|.'],
        checklist: ['I gave a counterexample with numbers.', 'I stated the condition: same sign or one of them is 0.', 'I explained why opposite signs make the left side smaller.'] },
    ],
  },
  s1t05: {
    cc: 'Collaboration (testing a classmate\'s invented operation together) and inventive thinking (designing operations with chosen properties).',
    qs: [
      { id: 'w1', level: 2, think: 'team', type: 'mcq', prompt: 'For her group\'s quiz, Chloe invents a ◇ b = 2a − b. Wei Ming works out 3 ◇ 5 = 1 and Aisyah works out 5 ◇ 3 = 7, so the order matters. For which pairs does a ◇ b = b ◇ a?', options: ['For every pair', 'For no pair', 'Only when a = b', 'Only when a = −b'], answer: 2,
        hint: 'Solve 2a − b = 2b − a.', solution: ['2a − b = 2b − a gives 3a = 3b, so <b>only when a = b</b>.'] },
      { id: 'w2', level: 2, think: 'create', type: 'proof', prompt: 'Invent two operations of your own: one where a ◆ b = b ◆ a for every pair of numbers, and one where it is not. Test each with at least two pairs of numbers, then swap with a classmate and check each other\'s.',
        hint: 'Expressions that treat a and b the same way, such as a + b + ab, do not change when you swap a and b.', solution: ['Order does not matter: for example a ◆ b = a + b + ab, or a ◆ b = (a + b) ÷ 2. Swapping a and b gives the same expression.', 'Order matters: for example a ◆ b = a + 2b. Test: 1 ◆ 3 = 7 but 3 ◆ 1 = 5.', 'To prove "every pair", show the expression is unchanged when a and b swap; one numerical example is not enough. To show "not always", one counterexample is enough.'],
        checklist: ['My first operation gives the same answer when I swap the numbers, and I explained why, not just tested it.', 'My second operation has a counterexample with numbers.', 'A classmate checked my operations (or I checked theirs).'] },
    ],
  },
  s1t06: {
    cc: 'Information skills (how computers store numbers in binary) and critical thinking (spotting a program that never stops).',
    qs: [
      { id: 'w1', level: 1, think: 'data', type: 'blanks', prompt: 'In Wei Ming\'s Infocomm Club, the group\'s game stores each player\'s level in 6 binary digits (bits), from 000000 upwards. What is the highest level it can store, in base 10?', template: 'Level {0}', blanks: [{ answer: 63 }],
        hint: 'The largest 6-bit number is 111111 in base 2.', solution: ['111111 in base 2 = 32 + 16 + 8 + 4 + 2 + 1 = <b>63</b>.', 'That is 2<sup>6</sup> − 1: with level 0 there are 64 possible levels.'] },
      { id: 'w2', level: 2, think: 'check', type: 'mcq', prompt: 'A program takes an input ' + X + ', works out 3' + X + ' − 4, and asks "Is it 10 or more?" If yes, it outputs the result. If no, it feeds the result back in and repeats. Arjun tests input 1 and his trace (−1, −7, −25, …) never ends. For which inputs does the program never give an output?', options: [X + ' &lt; 2', X + ' ≤ 2', X + ' &lt; 10', 'Only negative inputs'], answer: 1,
        hint: 'Which input gives itself back? Try 2. Then try a number a little above 2, such as 2.1.', solution: ['Input 2 gives 3 × 2 − 4 = 2 again and again: it loops forever.', 'If ' + X + ' &lt; 2, then 3' + X + ' − 4 &lt; ' + X + ', so the numbers keep falling and never reach 10.', 'If ' + X + ' &gt; 2, the numbers keep rising (2.1 → 2.3 → 2.9 → 4.7 → 10.1) and the program stops. So: <b>' + X + ' ≤ 2</b>.'] },
    ],
  },
  s1t07: {
    cc: 'Critical thinking about whether an answer makes sense in a real task (rounding up when buying material), and spotting a common false rule.',
    qs: [
      { id: 'w1', level: 2, think: 'check', type: 'blanks', prompt: 'The residents\' committee gives Aisyah\'s class a square plot of 200 m² in the estate\'s community garden. The class will put a low fence all round it. Fencing is sold by the whole metre. What is the least length they must buy?', template: '{0} m', blanks: [{ answer: 57 }],
        hint: 'Side = √200. Is it between 14.1 and 14.2? Then multiply by 4.', solution: ['14.1² = 198.81 and 14.2² = 201.64, so the side √200 ≈ 14.14 m.', 'Perimeter = 4√200 ≈ 56.57 m.', 'Buying 56 m would leave a gap, so round <b>up</b>: <b>57</b> m.'] },
      { id: 'w2', level: 2, think: 'error', type: 'mcq', prompt: 'Arjun writes √(16 + 9) = √16 + √9 = 7. Chloe works out √25 = 5. For which non-negative numbers <i>a</i> and <i>b</i> is √(<i>a</i> + <i>b</i>) = √<i>a</i> + √<i>b</i> actually true?', options: ['For all of them', 'Only when <i>a</i> and <i>b</i> are perfect squares', 'Only when <i>a</i> = 0 or <i>b</i> = 0', 'Never'], answer: 2,
        hint: 'Square both sides: (√<i>a</i> + √<i>b</i>)² = <i>a</i> + <i>b</i> + 2√<i>a</i>√<i>b</i>.', solution: ['Squaring, the rule needs 2√<i>a</i>√<i>b</i> = 0.', 'So it holds <b>only when <i>a</i> = 0 or <i>b</i> = 0</b>. Arjun\'s 16 and 9 are perfect squares, and it still fails.'] },
    ],
  },
  s1t08: {
    cc: 'Critical thinking (finding the exact line of an error) and collaboration (combining four people\'s contributions into one expression).',
    qs: [
      { id: 'w1', level: 1, think: 'error', type: 'mcq', prompt: 'Wei Ming simplifies 4(' + X + ' − 2' + Y + ') − 3(2' + X + ' − ' + Y + '):<br>Line 1: 4' + X + ' − 8' + Y + ' − 6' + X + ' − 3' + Y + '<br>Line 2: −2' + X + ' − 11' + Y + '<br>Where is his mistake?', options: ['Line 1: −3 × (−' + Y + ') should be +3' + Y, 'Line 1: 4 × (−2' + Y + ') should be −6' + Y, 'Line 2: 4' + X + ' − 6' + X + ' should be 2' + X, 'There is no mistake'], answer: 0,
        hint: 'Multiply every term in the second bracket by −3, signs included.', solution: ['−3 × 2' + X + ' = −6' + X + ' and −3 × (−' + Y + ') = <b>+3' + Y + '</b>.', 'Correct answer: 4' + X + ' − 8' + Y + ' − 6' + X + ' + 3' + Y + ' = <b>−2' + X + ' − 5' + Y + '</b>.'] },
      { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'For Teachers\' Day, four friends pool money for a gift for their form teacher. Wei Ming brings $(3<i>m</i> + 2). Aisyah brings $2 less than Wei Ming. Arjun brings twice what Aisyah brings. Chloe brings $(<i>m</i> + 5). Write the total in simplest form.', template: '$ {0}', blanks: [{ kind: 'expr', simplified: true, answer: '13m+7' }],
        hint: 'Aisyah: 3<i>m</i>. Arjun: 2 × 3<i>m</i>.', solution: ['Aisyah: (3<i>m</i> + 2) − 2 = 3<i>m</i>. Arjun: 6<i>m</i>.', 'Total: (3<i>m</i> + 2) + 3<i>m</i> + 6<i>m</i> + (<i>m</i> + 5) = <b>13<i>m</i> + 7</b>.'] },
    ],
  },
  s1t09: {
    cc: 'Adaptive thinking (seeing that different-looking formulas describe the same pattern) and critical thinking (a pattern from a few terms is a guess until it is checked).',
    qs: [
      { id: 'w1', level: 2, think: 'compare', type: 'mcq', prompt: 'Wei Ming\'s group makes a row of ' + N + ' squares from matchsticks. Each person counts the matchsticks a different way. Which formulas are correct? Choose all that apply.', options: ['4 + 3(' + N + ' − 1): the first square, then 3 more for each new square', '3' + N + ' + 1: 3 for each square, plus 1 to close the left end', '2' + N + ' + (' + N + ' + 1): the top and bottom rows, then the uprights', '4' + N + ' − (' + N + ' − 1): 4 for each square, minus the shared sides', '4' + N + ': 4 for each square'], answer: [0, 1, 2, 3],
        hint: 'Test each formula with 1, 2 and 3 squares (4, 7 and 10 matchsticks).', solution: ['The first four all simplify to <b>3' + N + ' + 1</b>.', '4' + N + ' counts every shared side twice: for 2 squares it gives 8, but there are 7.'] },
      { id: 'w2', level: 2, think: 'check', type: 'blanks', prompt: 'Mark points on a circle and join every pair with a straight line. With 1, 2, 3, 4, 5 points the circle is cut into at most 1, 2, 4, 8, 16 regions. Chloe predicts 32 for 6 points. Aisyah draws it carefully. What is the largest number of regions with 6 points?', template: '{0} regions', blanks: [{ answer: 31 }],
        hint: 'Draw a large circle and choose the 6 points unevenly so that no three lines meet at one point. Count carefully.', solution: ['The answer is <b>31</b>, not 32.', 'A pattern from a few terms is a guess until it is proved. (For ' + N + ' points the count is 1 + C(' + N + ', 2) + C(' + N + ', 4), which you can meet later.)'] },
    ],
  },
  s1t10: {
    cc: 'Critical thinking (finding a sign slip in someone else\'s working) and adaptive thinking (choosing a first step that suits the equation).',
    qs: [
      { id: 'w1', level: 2, think: 'error', type: 'blanks', prompt: 'Aisyah solves ' + F(X, 3) + ' − ' + F(X + ' − 1', 2) + ' = 1 like this:<br>Multiply by 6: 2' + X + ' − 3' + X + ' − 3 = 6<br>So −' + X + ' = 9 and ' + X + ' = −9.<br>Her check does not work. Find the correct solution.', template: X + ' = {0}', blanks: [{ answer: -3, signed: true }],
        hint: '−3(' + X + ' − 1) = −3' + X + ' + 3.', solution: ['2' + X + ' − 3(' + X + ' − 1) = 6, so 2' + X + ' − 3' + X + ' + 3 = 6.', '−' + X + ' = 3, so ' + X + ' = <b>−3</b>. Check: −1 − (−2) = 1 ✓'] },
      { id: 'w2', level: 1, think: 'compare', type: 'mcq', prompt: 'Wei Ming always expands brackets first. Chloe sometimes starts by dividing both sides by the number in front of the bracket. For which equation does Chloe\'s first step leave a fraction?', options: ['4(' + X + ' + 1) = 20', '5(2' + X + ' − 1) = 35', '3(' + X + ' − 2) = 10', '6(' + X + ' + 3) = 18'], answer: 2,
        hint: 'Is the right side a multiple of the number in front?', solution: ['10 ÷ 3 is not a whole number, so <b>3(' + X + ' − 2) = 10</b> gives ' + X + ' − 2 = [[f:10/3]]. Here expanding first is just as good.'] },
    ],
  },
  s1t11: {
    cc: 'Critical thinking (working back from a copying mistake, which Arjun owns up to) and collaboration (combining two partial answers into the full set).',
    qs: [
      { id: 'w1', level: 2, think: 'error', type: 'blanks', prompt: 'The equation is 2' + X + ' + <i>a</i> = 3' + X + ' − 5. Arjun copied it as 2' + X + ' + <i>a</i> = 3' + X + ' + 5 and got ' + X + ' = 4. He tells his study group straight away so that nobody uses his answer. Find <i>a</i> and the correct solution.', template: '<i>a</i> = {0}, ' + X + ' = {1}', blanks: [{ answer: 9, label: 'a' }, { answer: 14, label: 'x' }],
        hint: 'Put ' + X + ' = 4 into the equation Arjun actually solved.', solution: ['8 + <i>a</i> = 12 + 5, so <i>a</i> = <b>9</b>.', '2' + X + ' + 9 = 3' + X + ' − 5, so ' + X + ' = <b>14</b>.'] },
      { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: '<i>k</i> is an integer and (<i>k</i> − 2)' + X + ' = 6 has a positive integer solution. Wei Ming finds <i>k</i> = 3 and Aisyah finds <i>k</i> = 5. Together, find every possible value of <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ kind: 'set', answer: [3, 4, 5, 8] }],
        hint: X + ' = 6 ÷ (<i>k</i> − 2), so <i>k</i> − 2 must be a positive factor of 6.', solution: ['<i>k</i> − 2 = 1, 2, 3 or 6.', '<i>k</i> = <b>3, 4, 5 or 8</b>. Each found part of the answer; listing all the factors finds the rest.'] },
    ],
  },
  s1t12: {
    cc: 'Inventive thinking (testing whether a new kind of equation can exist) and collaboration (extending a classmate\'s chain).',
    qs: [
      { id: 'w1', level: 2, think: 'create', type: 'mcq', prompt: 'A sum-solution equation <i>a</i>' + X + ' = <i>b</i> has solution <i>a</i> + <i>b</i>. Chloe tries to invent one with <i>a</i> = 1. What happens?', options: ['<i>b</i> = 0 works', '<i>b</i> = −1 works', 'No value of <i>b</i> works', 'Every value of <i>b</i> works'], answer: 2,
        hint: 'With <i>a</i> = 1 the solution is ' + X + ' = <i>b</i>. Can <i>b</i> = 1 + <i>b</i>?', solution: ['We need <i>b</i> = 1 + <i>b</i>, that is 0 = 1: impossible. <b>No value of <i>b</i> works</b>.', 'For any other <i>a</i> it does work, e.g. <i>a</i> = 2 needs <i>b</i> = −4.'] },
      { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'Two equations are neighbours if their solutions differ by exactly 1. Arjun starts a chain: 2' + X + ' − 4 = 0, then 3' + X + ' − 9 = 0. Aisyah adds 4' + X + ' + <i>k</i> = 0, a neighbour of 3' + X + ' − 9 = 0 whose solution is 1 more. Find <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ answer: -16, signed: true }],
        hint: 'The solutions so far are 2 and 3.', solution: ['Aisyah\'s equation must have solution 4.', '4 × 4 + <i>k</i> = 0, so <i>k</i> = <b>−16</b>.'] },
    ],
  },
  s1t13: {
    cc: 'Critical thinking (does a decimal answer make sense for buses?) and global awareness (exchange rates on a trip across the Causeway). The opening puzzle also models collaboration and transparency with class funds.',
    qs: [
      { id: 'w1', level: 1, think: 'check', type: 'blanks', prompt: 'For a learning journey, 230 pupils and teachers travel by bus, 40 seats per bus. Arjun writes 40' + N + ' = 230 and gets ' + N + ' = 5.75. How many buses must the school book?', template: '{0} buses', blanks: [{ answer: 6 }],
        hint: 'Can you book 0.75 of a bus? Would 5 buses be enough?', solution: ['5 buses seat only 200, so everyone needs <b>6</b> buses.', 'The equation gives a number; the situation decides how to round it.'] },
      { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'On a family day trip to Johor Bahru, Wei Ming changes some Singapore dollars into Malaysian ringgit at S$1 = RM3.40. He spends RM51 at a bookshop and has RM34 left. How many Singapore dollars did he change?', template: 'S$ {0}', blanks: [{ answer: 25 }],
        hint: 'Let him change S$' + X + '. Then 3.4' + X + ' = 51 + 34.', solution: ['3.4' + X + ' = 85.', X + ' = <b>25</b>.'] },
    ],
  },
  s1t14: {
    cc: 'Adaptive thinking (choosing the method that suits the equations) and critical thinking (spotting why adding did not eliminate).',
    qs: [
      { id: 'w1', level: 1, think: 'compare', type: 'mcq', prompt: 'Chloe wants to solve 3' + X + ' + 2' + Y + ' = 16 and ' + X + ' − ' + Y + ' = 2 by substitution. Which first step makes it quickest?', options: ['From ' + X + ' − ' + Y + ' = 2: ' + X + ' = ' + Y + ' + 2', 'From 3' + X + ' + 2' + Y + ' = 16: ' + Y + ' = ' + F('16 − 3' + X, 2) + '', 'Add the two equations', 'Multiply 3' + X + ' + 2' + Y + ' = 16 by 2'], answer: 0,
        hint: 'Which letter already has coefficient 1?', solution: [X + ' = ' + Y + ' + 2 has no fractions. Then 3(' + Y + ' + 2) + 2' + Y + ' = 16, so ' + Y + ' = 2 and ' + X + ' = 4.', 'Adding the equations is a start for elimination, not substitution, and does not remove a letter here.'] },
      { id: 'w2', level: 2, think: 'error', type: 'blanks', prompt: 'To solve 5' + X + ' + 2' + Y + ' = 11 and 3' + X + ' + 2' + Y + ' = 7, Wei Ming adds the equations and gets 8' + X + ' + 4' + Y + ' = 18, which still has two letters. Solve the pair correctly.', template: X + ' = {0}, ' + Y + ' = {1}', blanks: [{ answer: 2, label: 'x' }, { answer: 0.5, label: 'y' }],
        hint: 'The ' + Y + '-terms are the same, so subtract.', solution: ['Subtract: 2' + X + ' = 4, so ' + X + ' = <b>2</b>.', '10 + 2' + Y + ' = 11, so ' + Y + ' = <b>' + F(1, 2) + '</b>.'] },
    ],
  },
  s1t15: {
    cc: 'Collaboration (two pupils\' different mistakes together reveal both constants) and communication (explaining why a system cannot have exactly one solution).',
    qs: [
      { id: 'w1', level: 3, think: 'team', type: 'blanks', prompt: 'The pair is <i>a</i>' + X + ' + 5' + Y + ' = 15 and 4' + X + ' − <i>b</i>' + Y + ' = −2. Wei Ming misread <i>a</i> and got ' + X + ' = −3, ' + Y + ' = −1. Chloe misread <i>b</i> and got ' + X + ' = 5, ' + Y + ' = 4. They compare notes. Find <i>a</i> and <i>b</i>.', template: '<i>a</i> = {0}, <i>b</i> = {1}', blanks: [{ answer: -1, signed: true, label: 'a' }, { answer: 10, signed: true, label: 'b' }],
        hint: 'Wei Ming\'s answer still fits the equation without <i>a</i>; Chloe\'s fits the one without <i>b</i>.', solution: ['Wei Ming: 4(−3) − <i>b</i>(−1) = −2, so <i>b</i> = <b>10</b>.', 'Chloe: 5<i>a</i> + 5 × 4 = 15, so <i>a</i> = <b>−1</b>.'] },
      { id: 'w2', level: 2, think: 'explain', type: 'proof', prompt: 'Explain why the pair ' + X + ' + ' + Y + ' = 3 and 2' + X + ' + 2' + Y + ' = <i>k</i> can never have exactly one solution, whatever <i>k</i> is.',
        hint: 'Halve the second equation.', solution: ['The second equation says ' + X + ' + ' + Y + ' = ' + F('<i>k</i>', 2) + '.', 'If <i>k</i> = 6, both equations say ' + X + ' + ' + Y + ' = 3: every point on that line works (infinitely many solutions).', 'If <i>k</i> ≠ 6, ' + X + ' + ' + Y + ' cannot equal 3 and another number at once: no solution. On a graph, the lines are parallel or the same.'],
        checklist: ['I rewrote the second equation as ' + X + ' + ' + Y + ' = ' + F('<i>k</i>', 2) + '.', 'I covered both cases, <i>k</i> = 6 and <i>k</i> ≠ 6.', 'I linked it to the graphs: the same line or parallel lines.'] },
    ],
  },
  s1t16: {
    cc: 'Information skills (finding prices from sales records) and critical thinking with integrity (a non-whole answer means the record should be checked, not the answer rounded).',
    qs: [
      { id: 'w1', level: 2, think: 'data', type: 'blanks', prompt: 'The Enterprise Club runs a drinks stall on two days of the school carnival and keeps this record. Find the price of each drink.<br><table class="tbl"><tr><th></th><th>Lemon tea</th><th>Bandung</th><th>Takings</th></tr><tr><td style="white-space:nowrap">Day 1</td><td>40</td><td>30</td><td>$93.00</td></tr><tr><td style="white-space:nowrap">Day 2</td><td>35</td><td>50</td><td>$117.00</td></tr></table>', template: 'Lemon tea ${0}, bandung ${1}', blanks: [{ answer: 1.2, label: 'lemon tea' }, { answer: 1.5, label: 'bandung' }],
        hint: '40' + X + ' + 30' + Y + ' = 93 and 35' + X + ' + 50' + Y + ' = 117.', solution: ['Multiply the first by 5 and the second by 3: 200' + X + ' + 150' + Y + ' = 465 and 105' + X + ' + 150' + Y + ' = 351.', 'Subtract: 95' + X + ' = 114, so ' + X + ' = 1.2. Then 30' + Y + ' = 45, so ' + Y + ' = 1.5.', 'Lemon tea <b>$1.20</b>, bandung <b>$1.50</b>.'] },
      { id: 'w2', level: 2, think: 'check', type: 'mcq', prompt: 'The class bought 30 museum tickets: adults at $12 and students at $7. The receipt total in the class record says $283. Arjun solves the equations and gets 14.6 adult tickets. What should the class do?', options: ['Round up and record 15 adult tickets', 'Check the receipt again: no whole numbers of tickets can cost exactly $283', 'Record 14.6 adult tickets', 'Decide that students must pay more than $7'], answer: 1,
        hint: 'With ' + X + ' adult tickets the total is 12' + X + ' + 7(30 − ' + X + ') = 210 + 5' + X + '. What do these totals end in?', solution: ['210 + 5' + X + ' always ends in 0 or 5, so $283 is impossible.', 'The numbers in the record cannot all be right. <b>Check the receipt again</b> before anyone changes the answer to fit.'] },
    ],
  },
  s1t17: {
    cc: 'Critical thinking (a classic sign error) and communication (explaining why the inequality sign flips).',
    qs: [
      { id: 'w1', level: 1, think: 'error', type: 'blanks', prompt: 'Aisyah solves −3' + X + ' &gt; 12 and writes ' + X + ' &gt; −4. Chloe tests ' + X + ' = 0, which fits Aisyah\'s answer, and finds −3 × 0 &gt; 12 is false. Write the correct solution.', template: '{0}', blanks: [{ kind: 'ineq', answer: 'x<-4' }],
        hint: 'Dividing both sides by a negative number reverses the sign.', solution: ['Divide by −3 and reverse: <b>' + X + ' &lt; −4</b>. Check: ' + X + ' = −5 gives 15 &gt; 12 ✓'] },
      { id: 'w2', level: 2, think: 'explain', type: 'proof', prompt: 'Explain to a classmate why dividing both sides of an inequality by a negative number reverses the sign. Use a number example and a picture of the number line.',
        hint: 'Start from 2 &lt; 5 and multiply both sides by −1.', solution: ['Example: 2 &lt; 5, but −2 &gt; −5.', 'Multiplying by −1 reflects every number in 0 on the number line, so the order of any two numbers flips.', 'Dividing by a negative number is multiplying by a negative number, so it flips the order too.'],
        checklist: ['I gave a number example where the sign flips.', 'I used the number line: multiplying by −1 reflects numbers in 0.', 'I linked dividing by a negative to multiplying by a negative.'] },
    ],
  },
  s1t18: {
    cc: 'Information skills (planning within a phone data limit) and collaboration with civic responsibility (budgeting a class beach clean-up).',
    qs: [
      { id: 'w1', level: 2, think: 'data', type: 'blanks', prompt: 'Chloe\'s phone plan has 20 GB of data a month. Streaming video uses about 1.5 GB an hour and music about 0.1 GB an hour. She expects 40 hours of music this month. At most how many whole hours of video can she stream without going over?', template: '{0} hours', blanks: [{ answer: 10 }],
        hint: '0.1 × 40 + 1.5' + X + ' ≤ 20.', solution: ['4 + 1.5' + X + ' ≤ 20, so ' + X + ' ≤ 10.67.', 'At most <b>10</b> whole hours.'] },
      { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'Class 1-4 plans a beach clean-up at East Coast Park with a $100 class fund. Each of the 25 pupils needs a pair of gloves at $3. Rubbish bags come in packs at $4 each. At most how many packs can they buy?', template: '{0} packs', blanks: [{ answer: 6 }],
        hint: '25 × 3 + 4' + X + ' ≤ 100.', solution: ['75 + 4' + X + ' ≤ 100, so ' + X + ' ≤ 6.25.', 'At most <b>6</b> packs.'] },
    ],
  },
  s1t19: {
    cc: 'Collaboration (sharing out the folding and taping) and communication (explaining why a shape cannot be a net).',
    qs: [
      { id: 'w1', level: 2, think: 'team', type: 'blanks', prompt: 'For an Art Club stall, Aisyah folds cube-shaped gift boxes from nets cut out of used cereal boxes, and Chloe tapes each box shut. A cube has 12 edges. In a net, 5 of the edges are already joined by folds. How many edges must Chloe tape on each box?', template: '{0} edges', blanks: [{ answer: 7 }],
        hint: 'Each fold joins one edge of the cube. The rest need tape.', solution: ['12 − 5 = <b>7</b> edges.'] },
      { id: 'w2', level: 2, think: 'explain', type: 'proof', prompt: 'Wei Ming says that any 6 squares joined edge to edge will fold into a cube. Explain why a 2 × 3 rectangle of squares cannot.',
        hint: 'Look at any 2 × 2 block inside it. How many faces of a cube meet at a corner?', solution: ['A 2 × 2 block puts four squares around one point.', 'At a corner of a cube only three faces meet, so four squares around a point cannot fold up without overlapping.', 'A 2 × 3 rectangle contains a 2 × 2 block, so it is not a net. (None of the 11 cube nets contains a 2 × 2 block.)'],
        checklist: ['I found a 2 × 2 block in the rectangle.', 'I used the fact that three faces meet at each corner of a cube.', 'I concluded that the shape would overlap, so it is not a net.'] },
    ],
  },
  s1t20: {
    cc: 'Critical thinking (drawing every case in a real setting) and communication (a general argument that works wherever the point is).',
    qs: [
      { id: 'w1', level: 2, think: 'check', type: 'blanks', prompt: 'Wei Ming and Chloe stand 600 m apart on a straight park connector and agree to meet halfway. Arjun is on the same path, 150 m from Wei Ming. How far is Arjun from the meeting point? Give every possible answer.', template: '{0} m', blanks: [{ kind: 'set', answer: [150, 450] }],
        hint: 'Arjun could be between Wei Ming and Chloe, or on the far side of Wei Ming.', solution: ['The meeting point is 300 m from Wei Ming.', 'Between them: 300 − 150 = 150 m. Beyond Wei Ming: 300 + 150 = 450 m.', '<b>150 m or 450 m</b>.'] },
      { id: 'w2', level: 3, think: 'explain', type: 'proof', prompt: 'C is any point on the line through A and B. M is the midpoint of AC and N is the midpoint of BC. Explain why MN = [[f:1/2]]AB wherever C is.',
        hint: 'Put the points on a number line: A at <i>a</i>, B at <i>b</i>, C at <i>c</i>.', solution: ['M is at ' + F('<i>a</i> + <i>c</i>', 2) + ' and N at ' + F('<i>b</i> + <i>c</i>', 2) + '.', 'MN = |' + F('<i>b</i> + <i>c</i>', 2) + ' − ' + F('<i>a</i> + <i>c</i>', 2) + '| = ' + F('|<i>b</i> − <i>a</i>|', 2) + ' = [[f:1/2]]AB.', 'The <i>c</i> cancels, so the position of C does not matter (between A and B, or outside).'],
        checklist: ['I used one method that covers every position of C (coordinates or "whole segment" reasoning).', 'I showed where C cancels out.', 'I mentioned that C can be between A and B or outside them.'] },
    ],
  },
  s1t21: {
    cc: 'Global awareness (time zones on a call with family abroad) and reasoning (a property that holds for every angle).',
    qs: [
      { id: 'w1', level: 2, think: 'world', type: 'blanks', prompt: 'In December, London is 8 hours behind Singapore. At 3:30 p.m. Singapore time, Chloe video-calls her cousin in London. What time is it in London, and what is the smaller angle between the hands of a London clock?', template: '{0}:30 a.m., angle {1}°', blanks: [{ answer: 7, label: 'hour in London' }, { answer: 45, label: 'angle' }],
        hint: 'At 7:30 the minute hand points at 6 and the hour hand is halfway between 7 and 8.', solution: ['15:30 − 8 hours = <b>7</b>:30 a.m.', 'Minute hand: 180°. Hour hand: 7.5 × 30° = 225°.', 'Angle = 225° − 180° = <b>45°</b>.'] },
      { id: 'w2', level: 2, think: 'explain', type: 'mcq', prompt: 'Arjun claims: "For any angle that has a complement, its supplement is bigger than its complement." Is he right?', options: ['Yes: the supplement is always exactly 90° bigger', 'No: for 45° they are equal', 'Only for angles under 45°', 'No: it depends on the angle'], answer: 0,
        hint: 'Write both for an angle ' + X + '°.', solution: ['Supplement − complement = (180 − ' + X + ') − (90 − ' + X + ') = 90.', '<b>Yes, always exactly 90° bigger</b>. For 45°: 135° and 45°.'] },
    ],
  },
  s1t22: {
    cc: 'Collaboration in a Robotics CCA task (one codes, one predicts) and critical thinking (checking a pattern-based prediction).',
    qs: [
      { id: 'w1', level: 2, think: 'team', type: 'blanks', prompt: 'In Robotics CCA, Wei Ming programs a robot that starts at (0, 0) and moves 1 unit right, 2 up, 3 left, 4 down, 5 right, 6 up, and so on. Before they run it, Aisyah predicts where it will be after 8 moves. Where is it?', template: '{0}', blanks: [{ kind: 'pair', answer: [-4, -4] }],
        hint: 'Track ' + X + ' and ' + Y + ' separately: ' + X + ' = 1 − 3 + 5 − 7.', solution: [X + ': 1 − 3 + 5 − 7 = −4.', Y + ': 2 − 4 + 6 − 8 = −4.', 'The robot is at <b>(−4, −4)</b>.'] },
      { id: 'w2', level: 2, think: 'check', type: 'blanks', prompt: 'Same robot. Aisyah notices that every 4 moves shift it by (−2, −2). Where is it after 100 moves?', template: '{0}', blanks: [{ kind: 'pair', answer: [-50, -50] }],
        hint: 'Check her claim for the first two groups of 4, then count the groups.', solution: ['Each group: right <i>k</i>, up <i>k</i> + 1, left <i>k</i> + 2, down <i>k</i> + 3 gives (−2, −2).', '100 moves = 25 groups, so the robot is at <b>(−50, −50)</b>.'] },
    ],
  },
  s1t23: {
    cc: 'Global awareness (grid-plan cities elsewhere) and reasoning (comparing two ways to measure distance for every point).',
    qs: [
      { id: 'w1', level: 1, think: 'world', type: 'blanks', prompt: 'Unlike Singapore, parts of New York have streets laid out in a square grid. On a map of Chloe\'s cousin\'s neighbourhood, 1 unit = 100 m along a street. Her cousin walks along the streets from (−2, 1) to (3, −3). What is the shortest walking distance?', template: '{0} m', blanks: [{ answer: 900 }],
        hint: 'Taxi distance: across |3 − (−2)| blocks and down |−3 − 1| blocks.', solution: ['5 + 4 = 9 units.', '9 × 100 = <b>900</b> m.'] },
      { id: 'w2', level: 2, think: 'explain', type: 'mcq', prompt: 'For a grid point P, let T be its taxi distance from O and B its big distance (the larger of |' + X + '| and |' + Y + '|). Which is true for every point?', options: ['T ≥ B, with T = B only when P is on an axis', 'T &gt; B always', 'Sometimes B &gt; T', 'T = 2B always'], answer: 0,
        hint: 'T = |' + X + '| + |' + Y + '| adds the smaller one onto the bigger one.', solution: ['T = B + (the smaller of |' + X + '| and |' + Y + '|), so T ≥ B.', 'They are equal only when the smaller one is 0, that is, when P is on an axis. <b>T ≥ B</b>.'] },
    ],
  },
  s1t24: {
    cc: 'Adaptive thinking (box-and-subtract against other methods) and civic participation (planning a community garden plot).',
    qs: [
      { id: 'w1', level: 2, think: 'compare', type: 'blanks', prompt: 'A triangle has corners (0, 0), (6, 2) and (2, 5). No side is horizontal or vertical, so Arjun boxes it in a 6 × 5 rectangle and takes away the three right-angled triangles round it. Find its area.', template: '{0} square units', blanks: [{ answer: 13 }],
        hint: 'The three corner triangles have areas [[f:1/2]] × 6 × 2, [[f:1/2]] × 2 × 5 and [[f:1/2]] × 4 × 3.', solution: ['Rectangle: 30.', 'Corners: 6 + 5 + 6 = 17.', 'Area = 30 − 17 = <b>13</b>.'] },
      { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'The residents\' committee asks Class 1-1 to plan a community garden bed. On their grid plan (1 unit = 1 m), the bed has corners (0, 0), (8, 0), (8, 3) and (2, 6). What is its area?', template: '{0} m²', blanks: [{ answer: 33 }],
        hint: 'Box it in an 8 × 6 rectangle and take away the pieces outside the bed.', solution: ['Rectangle: 8 × 6 = 48.', 'Outside: left triangle [[f:1/2]] × 2 × 6 = 6; top-right triangle [[f:1/2]] × 6 × 3 = 9.', 'Area = 48 − 6 − 9 = <b>33</b> m².'] },
    ],
  },
};
