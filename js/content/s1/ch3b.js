// S1 Chapter 3 · Linear Equations — topic 13 (equations in real life). Original content, Singapore context.
import { frac } from '../../format.js';
import { table } from './draw.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>';

const s1t13 = {
  id: 's1t13',
  title: 'Linear Equations in Real Life',
  intro: 'Shops, journeys, shared jobs, phone plans and classic puzzles. Each time: choose the unknown, write two expressions for the same quantity, set them equal, solve and check that the answer makes sense.',
  skills: ['Cost, profit and discount', 'Journeys', 'Shared work', 'Choosing a plan', 'Classic puzzles'],
  types: [
    {
      title: 'Cost, profit and discount', icon: '🏷️', idea: 'Selling price − cost = profit',
      master: {
        prompt: 'A shop in Bugis marks a bag 40% above its cost price. During a sale it sells the bag at 20% off the marked price and still makes a profit of $24. Find the cost price.',
        steps: [
          { why: 'Let the cost price be $' + X + '.', text: 'Marked price = 1.4' + X + '. Selling price = 80% of 1.4' + X + ' = 1.12' + X + '.' },
          { why: 'Profit = selling price − cost.', text: '1.12' + X + ' − ' + X + ' = 24, so 0.12' + X + ' = 24.' },
          { why: 'Solve and check.', text: X + ' = <b>200</b>. Marked $280, sold at $224, profit $24 ✓' },
        ],
        tip: '"20% off" means you pay 80%. "40% above cost" means 140% of cost. Percentages of different things cannot be added: 40% − 20% is not 20%.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'A shirt is marked at $90 and sold at 30% off. The shop still makes a 5% profit. Find the cost price.', template: '${0}', blanks: [{ answer: 60 }],
          hint: 'Selling price = 0.7 × 90 = 63 = 1.05 × cost.', solution: ['1.05' + X + ' = 63, so ' + X + ' = <b>60</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'A cap costs the shop $50. After a 10% discount on its marked price, the shop still makes an 8% profit. Find the marked price.', template: '${0}', blanks: [{ answer: 60 }],
          hint: '0.9 × marked price = 1.08 × 50.', solution: ['0.9' + X + ' = 54, so ' + X + ' = <b>60</b>.'] },
      ],
    },
    {
      title: 'Journeys', icon: '🚲', idea: 'Distance = speed × time',
      master: {
        prompt: 'Arjun leaves school on foot at 4 km/h. Half an hour later, Aisyah cycles after him along the same path at 12 km/h. How long does she take to catch up, and how far from school are they then?',
        steps: [
          { why: 'Let Aisyah ride for ' + X + ' hours. Arjun has then walked for ' + X + ' + 0.5 hours.', text: 'Aisyah\'s distance: 12' + X + '. Arjun\'s distance: 4(' + X + ' + 0.5).' },
          { why: 'When she catches him, the distances are equal.', text: '12' + X + ' = 4' + X + ' + 2, so 8' + X + ' = 2 and ' + X + ' = 0.25.' },
          { why: 'Answer in sensible units.', text: '<b>15 minutes</b>, at 12 × 0.25 = <b>3 km</b> from school. Check: Arjun 4 × 0.75 = 3 km ✓' },
        ],
        tip: 'Chasing: the distances are equal (same start). Meeting from opposite ends: the distances add up to the gap.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Wei Ming and Chloe are 18 km apart on a cycling track and ride towards each other at 10 km/h and 8 km/h. After how many hours do they meet?', template: '{0} h', blanks: [{ answer: 1 }],
          hint: '10' + X + ' + 8' + X + ' = 18.', solution: ['18' + X + ' = 18, so ' + X + ' = <b>1</b> hour.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'A ferry travels at 15 km/h in still water. The current flows at 3 km/h. Going with the current from one jetty to another takes 2 hours. How long does the return trip against the current take?', template: '{0} h', blanks: [{ answer: 3 }],
          hint: 'With the current: 18 km/h. Against: 12 km/h.', solution: ['Distance = 18 × 2 = 36 km.', 'Back: 36 ÷ 12 = <b>3</b> hours.'] },
      ],
    },
    {
      title: 'Shared work', icon: '🖌️', idea: 'Call the whole job 1',
      master: {
        prompt: 'Aisyah can paint a mural alone in 6 days; Arjun alone takes 12 days. Aisyah paints alone for 3 days, then Arjun joins her. How many more days do they need?',
        steps: [
          { why: 'Call the whole mural 1. Each day Aisyah does ' + F(1, 6) + ' of it, Arjun ' + F(1, 12) + '.', text: 'In 3 days Aisyah does ' + F(3, 6) + ' = ' + F(1, 2) + '.' },
          { why: 'Let them work together for ' + X + ' more days. All the parts add up to 1.', text: F(1, 2) + ' + ' + X + '(' + F(1, 6) + ' + ' + F(1, 12) + ') = 1, so ' + F(X, 4) + ' = ' + F(1, 2) + '.' },
          { why: 'Solve.', text: X + ' = <b>2</b> more days.' },
        ],
        tip: 'Rate = 1 ÷ time for the whole job. Rates add when people work together; a drain or leak has a negative rate.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'Tap A fills a tank in 4 hours. Drain B empties the full tank in 6 hours. Both are opened when the tank is empty. How long until it is full?', template: '{0} h', blanks: [{ answer: 12 }],
          hint: 'Each hour the tank gains ' + F(1, 4) + ' − ' + F(1, 6) + '.', solution: [F(1, 4) + ' − ' + F(1, 6) + ' = ' + F(1, 12) + ' per hour, so <b>12</b> hours.'] },
        { id: '3b', level: 1, type: 'blanks', prompt: 'Chloe takes 20 days to sew a quilt alone; Wei Ming takes 30 days. How many days working together?', template: '{0} days', blanks: [{ answer: 12 }],
          hint: X + '(' + F(1, 20) + ' + ' + F(1, 30) + ') = 1.', solution: [F(1, 20) + ' + ' + F(1, 30) + ' = ' + F(1, 12) + ', so <b>12</b> days.'] },
      ],
    },
    {
      title: 'Choosing a plan', icon: '📱', idea: 'Find where the plans cost the same',
      master: {
        prompt: 'Mobile plan A costs $20 a month plus 10¢ a minute. Plan B costs $35 a month plus 4¢ a minute. For how many minutes do they cost the same, and which plan is cheaper for heavy users?',
        steps: [
          { why: 'Let ' + X + ' be the minutes used.', text: 'A: 20 + 0.1' + X + '. &nbsp; B: 35 + 0.04' + X + '.' },
          { why: 'Same cost.', text: '20 + 0.1' + X + ' = 35 + 0.04' + X + ', so 0.06' + X + ' = 15 and ' + X + ' = <b>250</b> minutes.' },
          { why: 'Compare on either side of 250.', text: table(['Minutes', 'Plan A', 'Plan B'], [['100', '$30', '$39'], ['250', '$45', '$45'], ['400', '$60', '$51']]) + 'Below 250 minutes A is cheaper; above 250, <b>B</b> is cheaper.' },
        ],
        tip: 'Solving "cost A = cost B" finds the break-even point. Then test one value on each side to see which plan wins.',
      },
      practice: [
        { id: '4a', level: 1, type: 'blanks', prompt: 'Gym A charges $5 a visit. Gym B charges $40 a month plus $1 a visit. For how many visits a month do they cost the same?', template: '{0} visits', blanks: [{ answer: 10 }],
          hint: '5' + X + ' = 40 + ' + X + '.', solution: ['4' + X + ' = 40, so ' + X + ' = <b>10</b>.'] },
        { id: '4b', level: 1, type: 'mcq', prompt: 'With the same two gyms, which is cheaper for 15 visits a month?', options: ['Gym A', 'Gym B', 'They cost the same'], answer: 1,
          hint: 'Work out both: 5 × 15 and 40 + 15.', solution: ['A: $75. B: $55. <b>Gym B</b>.'] },
      ],
    },
    {
      title: 'Puzzles from long ago', icon: '📜', idea: 'Old puzzles, same method',
      master: {
        prompt: 'A classic puzzle: chickens and rabbits share a cage. There are 35 heads and 94 legs. How many of each?',
        steps: [
          { why: 'Let there be ' + X + ' chickens. Every animal has one head.', text: 'Rabbits: 35 − ' + X + '.' },
          { why: 'Count legs.', text: '2' + X + ' + 4(35 − ' + X + ') = 94, so 140 − 2' + X + ' = 94.' },
          { why: 'Solve and check.', text: X + ' = 23: <b>23 chickens and 12 rabbits</b>. Legs: 46 + 48 = 94 ✓' },
        ],
        tip: 'Choose one unknown and write the other amount in terms of it, using the simpler fact (here, heads).',
      },
      practice: [
        { id: '5a', level: 2, type: 'blanks', prompt: 'Another old puzzle: some people buy a goat together. If each pays 8 coins, there are 3 coins too many. If each pays 7, they are 4 coins short. How many people, and what is the price?', template: '{0} people, {1} coins', blanks: [{ answer: 7, label: 'people' }, { answer: 53, label: 'price' }],
          hint: 'The price is 8' + X + ' − 3 and also 7' + X + ' + 4.', solution: ['8' + X + ' − 3 = 7' + X + ' + 4, so ' + X + ' = <b>7</b>.', 'Price = 56 − 3 = <b>53</b>.'] },
        { id: '5b', level: 3, type: 'blanks', prompt: '100 monks share 100 buns. Each senior monk eats 3 buns; every 3 junior monks share 1 bun. How many senior monks are there?', template: '{0}', blanks: [{ answer: 25 }],
          hint: '3' + X + ' + ' + F('100 − ' + X, 3) + ' = 100.', solution: ['× 3: 9' + X + ' + 100 − ' + X + ' = 300, so 8' + X + ' = 200.', X + ' = <b>25</b> senior monks (and 75 junior monks eat 25 buns).'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'After a 25% discount, a pair of shoes costs $60. What was the original price?', template: '${0}', blanks: [{ answer: 80 }],
      hint: '0.75' + X + ' = 60.', solution: [X + ' = <b>80</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Three consecutive even numbers add up to 78. What is the smallest?', template: '{0}', blanks: [{ answer: 24 }],
      hint: X + ' + (' + X + ' + 2) + (' + X + ' + 4) = 78.', solution: ['3' + X + ' + 6 = 78, so ' + X + ' = <b>24</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'In a two-digit number, the tens digit is 2 more than the ones digit. The number is 7 times the sum of its digits. Find the number.', template: '{0}', blanks: [{ answer: 42 }],
      hint: 'Ones digit ' + X + ': the number is 10(' + X + ' + 2) + ' + X + '.', solution: ['11' + X + ' + 20 = 7(2' + X + ' + 2) = 14' + X + ' + 14.', X + ' = 2, number = <b>42</b>. Check 42 = 7 × 6 ✓'] },
    { id: 'd', level: 1, type: 'blanks', prompt: 'Money in a savings plan earns 2% simple interest a year. After 3 years the total is $1060. How much was put in?', template: '${0}', blanks: [{ answer: 1000 }],
      hint: 'Total = ' + X + ' + 3 × 0.02' + X + '.', solution: ['1.06' + X + ' = 1060, so ' + X + ' = <b>1000</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A train 200 m long takes 60 seconds to cross a 1000 m bridge completely, from its front reaching the bridge to its back leaving it. Find its speed.', template: '{0} m/s', blanks: [{ answer: 20 }],
      hint: 'The front travels 1000 + 200 m.', solution: ['60' + X + ' = 1200, so ' + X + ' = <b>20</b> m/s.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Walking at 5 km/h, Chloe reaches school 6 minutes late. Walking at 6 km/h, she is 4 minutes early. How far is school?', template: '{0} km', blanks: [{ answer: 5 }],
      hint: 'The two times differ by 10 minutes = ' + F(1, 6) + ' h.', solution: [F(X, 5) + ' − ' + F(X, 6) + ' = ' + F(1, 6) + ', so ' + F(X, 30) + ' = ' + F(1, 6) + '.', X + ' = <b>5</b> km.'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'Two cleaners together clean a hall in 12 days. The first alone would take 20 days. How long would the second take alone?', template: '{0} days', blanks: [{ answer: 30 }],
      hint: F(1, 20) + ' + ' + F(1, X) + ' = ' + F(1, 12) + '.', solution: [F(1, X) + ' = ' + F(1, 12) + ' − ' + F(1, 20) + ' = ' + F(1, 30) + '.', '<b>30</b> days.'] },
    { id: 'h', level: 2, exam: true, type: 'blanks', prompt: 'A school concert sells 50 tickets for $480. Adult tickets cost $12 and student tickets $8. How many adult tickets were sold?', template: '{0}', blanks: [{ answer: 20 }],
      hint: '12' + X + ' + 8(50 − ' + X + ') = 480.', solution: ['4' + X + ' + 400 = 480, so ' + X + ' = <b>20</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> MOE G3 Secondary 1: formulating and solving linear equations in real-world contexts, including percentage and rate problems. <b>Earlier levels:</b> chickens-and-rabbits puzzles were solved by supposition in P4 (Topic 21) and with a simple equation in P5 (Topic 21); journeys and shared work appeared in P3–P6 too. Here one method, the linear equation, handles them all.',
};

export default { s1t13 };
