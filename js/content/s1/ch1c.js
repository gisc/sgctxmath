// S1 Chapter 1 · Real Numbers — topics 5 and 6. Original content, Singapore context.
import { frac } from '../../format.js';
import { flow, table } from './draw.js';

const F = (a, b) => frac(a, b);
// A 2-by-2 "box" | a b ; c d |
export const box2 = (a, b, c, d) => `<span class="box2"><span>${a}</span><span>${b}</span><span>${c}</span><span>${d}</span></span>`;

const s1t05 = {
  id: 's1t05',
  title: 'New Definitions',
  intro: 'Some questions invent a new kind of number, a new operation or a new picture, then ask you to use it. Read the rule slowly, test it on an easy example, and then follow it exactly.',
  skills: ['A new kind of number', 'A new operation', 'A new figure'],
  types: [
    {
      title: 'A new kind of number', idea: 'Read, then follow the rule',
      master: {
        prompt: 'Call two numbers <i>a</i> and <i>b</i> a <b>friendly pair</b> if <i>a</i> + <i>b</i> = <i>ab</i>. For example, 2 and 2 are a friendly pair, because 2 + 2 = 2 × 2.<br>(1) Are 3 and ' + F(3, 2) + ' a friendly pair?<br>(2) If <i>m</i> and 5 are a friendly pair, find <i>m</i>.',
        steps: [
          { why: 'Test the rule on the numbers given.', text: '(1) 3 + ' + F(3, 2) + ' = ' + F(9, 2) + ' and 3 × ' + F(3, 2) + ' = ' + F(9, 2) + '. They are equal, so <b>yes</b>.' },
          { why: 'Turn the rule into an equation.', text: '(2) <i>m</i> + 5 = 5<i>m</i>.' },
          { why: 'Solve it.', text: '5 = 4<i>m</i>, so <i>m</i> = <b>' + F(5, 4) + '</b>. Check: ' + F(5, 4) + ' + 5 = ' + F(25, 4) + ' = ' + F(5, 4) + ' × 5 ✓' },
        ],
        tip: 'A definition is a rule you must follow word for word. Write it out with the actual numbers before you calculate.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: '<i>x</i> and −3 are a friendly pair (<i>a</i> + <i>b</i> = <i>ab</i>). Find <i>x</i>.', template: '<i>x</i> = {0}', blanks: [{ answer: 0.75, signed: true }],
          hint: '<i>x</i> + (−3) = −3<i>x</i>.', solution: ['<i>x</i> − 3 = −3<i>x</i>, so 4<i>x</i> = 3 and <i>x</i> = <b>' + F(3, 4) + '</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'A list of numbers starts with <i>a</i><sub>1</sub> = −' + F(1, 2) + '. Each next number is made by the rule <i>a</i><sub>next</sub> = ' + F(1, '1 − <i>a</i>') + '. Find <i>a</i><sub>2026</sub>.', template: '{0}', blanks: [{ answer: -0.5, signed: true }],
          hint: 'Work out <i>a</i><sub>2</sub>, <i>a</i><sub>3</sub>, <i>a</i><sub>4</sub>. Does the list repeat?',
          solution: ['<i>a</i><sub>2</sub> = ' + F(1, '1 + ' + F(1, 2)) + ' = ' + F(2, 3) + '; <i>a</i><sub>3</sub> = ' + F(1, '1 − ' + F(2, 3)) + ' = 3; <i>a</i><sub>4</sub> = ' + F(1, '1 − 3') + ' = −' + F(1, 2) + '.', 'The list repeats every 3 terms.', '2026 = 3 × 675 + 1, so <i>a</i><sub>2026</sub> = <i>a</i><sub>1</sub> = <b>−' + F(1, 2) + '</b>.'] },
        { id: '1c', level: 2, type: 'mcq', prompt: 'Call a whole number a <b>step number</b> if its digits, read left to right, each go up by exactly 1 (for example 345 or 6789). How many <b>three-digit</b> step numbers are there?', options: ['7', '8', '9', '10'], answer: 0,
          hint: 'The first digit decides the number. It can start at 1, but how high?', solution: ['The number is <i>d</i>, <i>d</i> + 1, <i>d</i> + 2 with <i>d</i> + 2 ≤ 9 and <i>d</i> ≥ 1.', '<i>d</i> = 1, 2, …, 7: <b>7</b> numbers (123 to 789).'] },
      ],
    },
    {
      title: 'A new operation', idea: 'Read, then follow the rule',
      master: {
        prompt: 'For any numbers <i>a</i> and <i>b</i>, define <i>a</i> ⊗ <i>b</i> = 2<i>a</i> − <i>b</i>².<br>(1) Work out (−3) ⊗ 2.<br>(2) Work out 4 ⊗ [(−3) ⊗ 2].<br>(3) Solve <i>x</i> ⊗ 3 = 7.',
        steps: [
          { why: '<i>a</i> is the number in front, <i>b</i> the one behind.', text: '(1) (−3) ⊗ 2 = 2 × (−3) − 2² = −6 − 4 = <b>−10</b>.' },
          { why: 'Work out the inside bracket first.', text: '(2) 4 ⊗ (−10) = 2 × 4 − (−10)² = 8 − 100 = <b>−92</b>.' },
          { why: 'The rule turns into an ordinary equation.', text: '(3) 2<i>x</i> − 9 = 7, so 2<i>x</i> = 16 and <i>x</i> = <b>8</b>.' },
        ],
        tip: 'Put brackets round negative numbers when you substitute: (−10)² = 100, but −10² = −100.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Define <i>a</i> △ <i>b</i> = <i>ab</i> + <i>a</i> − <i>b</i>. Work out 3 △ (−2).', template: '{0}', blanks: [{ answer: -1, signed: true }],
          hint: '<i>a</i> = 3, <i>b</i> = −2.', solution: ['3 × (−2) + 3 − (−2) = −6 + 3 + 2 = <b>−1</b>'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'With <i>a</i> △ <i>b</i> = <i>ab</i> + <i>a</i> − <i>b</i>, is 2 △ 5 equal to 5 △ 2?', options: ['No: 2 △ 5 = 7 but 5 △ 2 = 13', 'Yes: both are 7', 'Yes: both are 13', 'No: 2 △ 5 = 13 but 5 △ 2 = 7'], answer: 0,
          hint: 'Work out both.', solution: ['2 △ 5 = 10 + 2 − 5 = 7.', '5 △ 2 = 10 + 5 − 2 = 13.', 'So the order matters: <b>no</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'With <i>a</i> △ <i>b</i> = <i>ab</i> + <i>a</i> − <i>b</i>, solve <i>x</i> △ 2 = 10.', template: '<i>x</i> = {0}', blanks: [{ answer: 4, signed: true }],
          hint: '2<i>x</i> + <i>x</i> − 2 = 10.', solution: ['3<i>x</i> − 2 = 10, so <i>x</i> = <b>4</b>.'] },
      ],
    },
    {
      title: 'A new figure', idea: 'Read, then follow the rule',
      master: {
        prompt: 'A box of four numbers ' + box2('<i>a</i>', '<i>b</i>', '<i>c</i>', '<i>d</i>') + ' stands for <i>ad</i> − <i>bc</i> (multiply along each diagonal and subtract).<br>(1) Work out ' + box2(3, '−2', 4, 5) + '.<br>(2) Solve ' + box2('<i>x</i>', 2, 3, 4) + ' = 10.',
        steps: [
          { why: 'Main diagonal minus the other diagonal.', text: '(1) 3 × 5 − (−2) × 4 = 15 + 8 = <b>23</b>.' },
          { why: 'Write the rule with <i>x</i>.', text: '(2) 4<i>x</i> − 2 × 3 = 10.' },
          { why: 'Solve.', text: '4<i>x</i> = 16, so <i>x</i> = <b>4</b>.' },
        ],
        tip: 'Check which diagonal comes first. Here it is top-left × bottom-right, minus top-right × bottom-left. This box is called a <b>determinant</b>; you will meet it again when solving simultaneous equations.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'Solve ' + box2(2, '−1', '<i>x</i>', 3) + ' = 8.', template: '<i>x</i> = {0}', blanks: [{ answer: 2, signed: true }],
          hint: '2 × 3 − (−1) × <i>x</i> = 8.', solution: ['6 + <i>x</i> = 8, so <i>x</i> = <b>2</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'Solve ' + box2('<i>x</i> + 1', 2, '<i>x</i>', 3) + ' = 7.', template: '<i>x</i> = {0}', blanks: [{ answer: 4, signed: true }],
          hint: '3(<i>x</i> + 1) − 2<i>x</i> = 7.', solution: ['3<i>x</i> + 3 − 2<i>x</i> = 7, so <i>x</i> + 3 = 7 and <i>x</i> = <b>4</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Define <i>a</i> ★ <i>b</i> = <i>a</i>² − <i>ab</i>. Work out (−2) ★ 3.', template: '{0}', blanks: [{ answer: 10, signed: true }],
      hint: '(−2)² − (−2)(3).', solution: ['4 + 6 = <b>10</b>'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'Define <i>a</i> ★ <i>b</i> = <i>a</i>² − <i>ab</i>. Work out [1 ★ (−1)] ★ 4.', template: '{0}', blanks: [{ answer: -4, signed: true }],
      hint: 'Inside first: 1 ★ (−1) = 1 + 1.', solution: ['1 ★ (−1) = 1 − (−1) = 2.', '2 ★ 4 = 4 − 8 = <b>−4</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Define <i>a</i> ⊕ <i>b</i> = 3<i>a</i> + 2<i>b</i>. If (2<i>x</i>) ⊕ 1 = 14, find <i>x</i>.', template: '<i>x</i> = {0}', blanks: [{ answer: 2, signed: true }],
      hint: '3(2<i>x</i>) + 2(1) = 14.', solution: ['6<i>x</i> + 2 = 14, so <i>x</i> = <b>2</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find ' + box2('−3', 4, 5, '−6') + '.', template: '{0}', blanks: [{ answer: -2, signed: true }],
      hint: '(−3)(−6) − 4 × 5.', solution: ['18 − 20 = <b>−2</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A rule turns a three-digit number <i>abc</i> into <i>a</i> + <i>b</i> × <i>c</i> (for example 425 → 4 + 2 × 5 = 14). A three-digit number has <i>b</i> = 3, <i>c</i> = 6 and turns into 25. What is the number?', template: '{0}', blanks: [{ answer: 736 }],
      hint: '<i>a</i> + 18 = 25.', solution: ['<i>a</i> = 25 − 18 = 7, so the number is <b>736</b>.'] },
    { id: 'f', level: 3, type: 'blanks', prompt: 'A list starts 2, 3. Each next number is the <b>last digit</b> of the product of the two before it: 2, 3, 6, 8, 8, 4, … What is the 2026th number?', template: '{0}', blanks: [{ answer: 8 }],
      hint: 'Keep going: 2, 3, 6, 8, 8, 4, 2, 8, 6, 8, 8, … When does a pair repeat?',
      solution: ['2, 3, 6, 8, 8, 4, 2, 8, 6, 8, 8, 4, 2, 8, 6, …', 'From the 3rd number on, the block 6, 8, 8, 4, 2, 8 repeats every 6 numbers.', 'The 2026th number is number 2024 in the repeating part. 2024 = 6 × 337 + 2, so it is the 2nd in the block: <b>8</b>.'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'Define <i>a</i> ◇ <i>b</i> = ' + F('<i>a</i> + <i>b</i>', 2) + ' − <i>ab</i>. Solve <i>x</i> ◇ 3 = ' + F(1, 2) + '.', template: '<i>x</i> = {0}', blanks: [{ answer: 0.4, signed: true }],
      hint: F('<i>x</i> + 3', 2) + ' − 3<i>x</i> = ' + F(1, 2) + '. Multiply both sides by 2.', solution: ['<i>x</i> + 3 − 6<i>x</i> = 1, so −5<i>x</i> = −2 and <i>x</i> = <b>' + F(2, 5) + '</b>.'] },
    { id: 'h', level: 3, exam: true, type: 'mcq', prompt: 'Define <i>a</i> ⊙ <i>b</i> = <i>a</i> + <i>b</i> + <i>ab</i>. Which statement is true for every <i>a</i>, <i>b</i> and <i>c</i>?', options: ['<i>a</i> ⊙ <i>b</i> = <i>b</i> ⊙ <i>a</i>', '<i>a</i> ⊙ 0 = 0', '<i>a</i> ⊙ 1 = <i>a</i>', '<i>a</i> ⊙ (−1) = <i>a</i>'], answer: 0,
      hint: 'Swap <i>a</i> and <i>b</i> in the rule. Test the others with <i>a</i> = 2.', solution: ['<i>b</i> + <i>a</i> + <i>ba</i> = <i>a</i> + <i>b</i> + <i>ab</i>: A is always true.', '2 ⊙ 0 = 2, not 0; 2 ⊙ 1 = 5, not 2; 2 ⊙ (−1) = −1, not 2.', 'Answer: <b>A</b>'] },
  ],
  adult: '<b>Syllabus link.</b> "New definition" questions are a reading-and-reasoning format rather than a syllabus topic. They practise substitution with negative numbers (MOE G3 Secondary 1, algebra: evaluating expressions) and careful use of brackets. The 2-by-2 box is a determinant; it returns in the investigation "Solving with Determinants".',
};

const s1t06 = {
  id: 's1t06',
  title: 'Maths in Information',
  intro: 'Computers follow flowcharts and count in base 2. Follow a flowchart step by step, run it backwards, and switch between bases.',
  skills: ['Flowcharts', 'Number bases'],
  beyond: 'Beyond Sec 1',
  types: [
    {
      title: 'Flowcharts', idea: 'Follow every step',
      master: {
        prompt: 'Arjun codes this program on his school laptop. What is the output when the input is <b>−2</b>?',
        art: () => flow([{ text: 'input x', kind: 'io' }, { text: '× (−3)' }, { text: '+ 1' }, { text: '> 50 ?', kind: 'test', yes: 'yes' }, { text: 'output', kind: 'io' }], { loop: [3, 1, 'no: use the result as the new x'], label: 'Flowchart: input x, multiply by −3, add 1; if the result is more than 50 output it, otherwise go back and repeat with the result' }),
        steps: [
          { why: 'Run the steps in order.', text: 'Round 1: −2 × (−3) + 1 = 7. Is 7 &gt; 50? No, so go round again with 7.' },
          { why: 'Keep looping until the test says yes.', text: 'Round 2: 7 × (−3) + 1 = −20. Not more than 50: go again.' },
          { why: 'A negative times −3 becomes positive.', text: 'Round 3: −20 × (−3) + 1 = 61. 61 &gt; 50: output <b>61</b>.' },
        ],
        tip: 'Write a little table: round, value in, value out, test result. Loops are where mistakes happen.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'With the same flowchart, what is the output when the input is <b>3</b>?', template: '{0}', blanks: [{ answer: 223, signed: true }],
          hint: 'Round 1: 3 × (−3) + 1 = −8. Keep going until the result is more than 50.', solution: ['Round 1: 3 × (−3) + 1 = −8. Not more than 50.', 'Round 2: −8 × (−3) + 1 = 25. Not more than 50.', 'Round 3: 25 × (−3) + 1 = −74. Not more than 50.', 'Round 4: −74 × (−3) + 1 = 223. Output <b>223</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'A program takes <i>x</i>, subtracts 3, multiplies by −2, then outputs the result. The output is 10. What was the input?', template: '<i>x</i> = {0}', blanks: [{ answer: -2, signed: true }],
          hint: 'Run it backwards: undo × (−2) first, then undo − 3.', solution: ['Undo × (−2): 10 ÷ (−2) = −5.', 'Undo − 3: −5 + 3 = <b>−2</b>.'] },
      ],
    },
    {
      title: 'Number bases', idea: 'Place value',
      master: {
        prompt: 'Computers store numbers in <b>binary</b> (base 2), using only 0 and 1. Each place is worth twice the place to its right: …, 16, 8, 4, 2, 1.<br>(1) Change 10110<sub>2</sub> into an ordinary (base 10) number.<br>(2) Write 45 in binary.',
        steps: [
          { why: 'Write each digit under its place value.', text: '(1) ' + table(['16', '8', '4', '2', '1'], [['1', '0', '1', '1', '0']]) },
          { why: 'Add the place values that have a 1.', text: '16 + 4 + 2 = <b>22</b>.' },
          { why: 'Divide by 2 again and again; the remainders give the digits from right to left.', text: '(2) 45 ÷ 2 = 22 r 1; 22 ÷ 2 = 11 r 0; 11 ÷ 2 = 5 r 1; 5 ÷ 2 = 2 r 1; 2 ÷ 2 = 1 r 0; 1 ÷ 2 = 0 r 1.' },
          { why: 'Read the remainders from the bottom up.', text: '45 = <b>101101<sub>2</sub></b>. Check: 32 + 8 + 4 + 1 = 45 ✓' },
        ],
        tip: 'In base <i>b</i>, the place values are 1, <i>b</i>, <i>b</i>², <i>b</i>³, … and the digits go from 0 to <i>b</i> − 1.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Change 1101<sub>2</sub> into base 10.', template: '{0}', blanks: [{ answer: 13 }],
          hint: '8 + 4 + 0 + 1.', solution: ['1 × 8 + 1 × 4 + 0 × 2 + 1 × 1 = <b>13</b>'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Write 25 in binary.', template: '{0}<sub>2</sub>', blanks: [{ kind: 'text', answer: ['11001'] }],
          hint: '25 = 16 + 8 + 1.', solution: ['25 = 16 + 8 + 1, so the 16, 8 and 1 places have a 1.', 'Answer: <b>11001<sub>2</sub></b>'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'Aisyah\'s grandmother keeps count with knots on three strings. A knot on the right string is worth 1, on the middle string 7, and on the left string 49 (base 7). She has 1 knot on the left string, 3 in the middle and 2 on the right. What number is that?', template: '{0}', blanks: [{ answer: 72 }],
          hint: '1 × 49 + 3 × 7 + 2 × 1.', solution: ['49 + 21 + 2 = <b>72</b>'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A program squares the input, then subtracts 5. What is the output for input −4?', template: '{0}', blanks: [{ answer: 11, signed: true }],
      hint: '(−4)² − 5.', solution: ['16 − 5 = <b>11</b>'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'A program halves the input, then adds 7. The output is 3. What was the input?', template: '{0}', blanks: [{ answer: -8, signed: true }],
      hint: 'Undo + 7, then undo halving.', solution: ['3 − 7 = −4; −4 × 2 = <b>−8</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Change 111111<sub>2</sub> into base 10.', template: '{0}', blanks: [{ answer: 63 }],
      hint: '32 + 16 + 8 + 4 + 2 + 1.', solution: ['32 + 16 + 8 + 4 + 2 + 1 = <b>63</b> (one less than 64).'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Write 100 in binary.', template: '{0}<sub>2</sub>', blanks: [{ kind: 'text', answer: ['1100100'] }],
      hint: '100 = 64 + 32 + 4.', solution: ['64 + 32 + 4 = 100, so: <b>1100100<sub>2</sub></b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In base 5 the digits are 0 to 4 and the place values are 1, 5, 25, 125, … Change 234<sub>5</sub> into base 10.', template: '{0}', blanks: [{ answer: 69 }],
      hint: '2 × 25 + 3 × 5 + 4.', solution: ['50 + 15 + 4 = <b>69</b>'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Which of these is the largest?', options: ['1000<sub>2</sub>', '12<sub>3</sub>', '7<sub>10</sub>', '13<sub>4</sub>'], answer: 0,
      hint: 'Change each one into base 10.', solution: ['1000<sub>2</sub> = 8; 12<sub>3</sub> = 5; 7; 13<sub>4</sub> = 7.', 'Largest: <b>1000<sub>2</sub> = 8</b>'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'Chloe uses her fingers as a binary counter: each finger up is a 1, each finger down is a 0. With the 5 fingers of one hand, what is the largest number she can show?', template: '{0}', blanks: [{ answer: 31 }],
      hint: '11111<sub>2</sub>.', solution: ['All five up: 11111<sub>2</sub> = 16 + 8 + 4 + 2 + 1 = <b>31</b>.'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: 'A number is written as 21<sub><i>b</i></sub> in base <i>b</i> and equals 15 in base 10. Find <i>b</i>.', template: '<i>b</i> = {0}', blanks: [{ answer: 7 }],
      hint: '21<sub><i>b</i></sub> = 2<i>b</i> + 1.', solution: ['2<i>b</i> + 1 = 15, so <i>b</i> = <b>7</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Flowcharts link to Computing; number bases are <b>not</b> in the MOE G3 Mathematics syllabus but are part of O-Level Computing. They show that place value is an idea, not just a feature of base 10. <b>Earlier levels:</b> binary (base 2) was introduced in the P3 page Counting with Only 0 and 1.',
};

export default { s1t05, s1t06 };
