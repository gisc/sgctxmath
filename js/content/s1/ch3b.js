// S1 Chapter 3 · Linear Equations — topic 13 (equations in real life). Original content, Singapore context.
import { frac, parseNum } from '../../format.js';
import { table } from './draw.js';
import { lineGraph, track, fillBar, money } from '../../explorer.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>';
// Nudges read a guess the same way the answer checker does (so 3/2 means 1.5); NaN when it is not a number.
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };

const s1t13 = {
  id: 's1t13',
  title: 'Linear Equations in Real Life',
  intro: 'Class T-shirts, carnival stalls, journeys, shared jobs, rental plans and classic puzzles. Each time: choose the unknown, write two expressions for the same quantity, set them equal, solve and check that the answer makes sense.',
  skills: ['Cost, profit and discount', 'Journeys', 'Shared work', 'Choosing a plan', 'Classic puzzles'],
  // Pilot: a real Singapore puzzle first, an attempt before any method, then an explorer and the algebra.
  hook: {
    kicker: 'Start here',
    title: 'Which shop prints the class T-shirts?',
    story: 'For Racial Harmony Day, Class 1-3 wants matching T-shirts that say "Hello" in all four of Singapore\'s official languages. Chloe is the class treasurer, so before anyone pays a cent she collects two quotes.',
    cards: [
      { name: 'PrintPal', where: 'online print shop', price: '$60 one-time set-up for the design, <b>plus $8 a shirt</b>', color: '#0f9d94' },
      { name: 'Uncle Ravi\'s shop', where: 'at the foot of Aisyah\'s HDB block', price: 'No set-up fee, <b>$11 a shirt</b>', color: '#ff6b5b' },
    ],
    talk: [
      { who: 'arjun', mood: 'happy', text: 'Easy. PrintPal is cheaper: $8 is less than $11.' },
      { who: 'weiming', mood: 'think', text: 'But you forgot the $60 set-up. For a few shirts, Uncle Ravi wins for sure.' },
      { who: 'chloe', mood: 'think', text: 'So you could both be right. It depends on how many shirts we order.' },
    ],
    try: {
      ask: 'For how many shirts would the two shops charge <b>exactly the same</b>? There is no method yet: guess a number, work out both prices, and adjust.',
      template: '{0} shirts', blanks: [{ answer: 20 }],
      nudge: v => {
        const n = num(v[0]);
        if (!isFinite(n) || n < 0) return 'Try a whole number of shirts, such as 10.';
        const a = 60 + 8 * n, b = 11 * n;
        return `With ${n} shirts, PrintPal charges ${money(a)} and Uncle Ravi ${money(b)}. ` + (a > b ? 'PrintPal still costs more, so try <b>more</b> shirts.' : 'PrintPal is already cheaper, so try <b>fewer</b> shirts.');
      },
    },
    explorer: {
      title: 'Drag along the graph, or use the slider',
      intro: 'Each line shows one shop\'s total cost. Watch the gap between the dots as the number of shirts changes. Where do the lines cross?',
      slider: { min: 0, max: 45, step: 1, value: 5, label: 'Number of shirts', unit: 'shirts' },
      view: n => {
        const a = 60 + 8 * n, b = 11 * n;
        return {
          svg: lineGraph({ x: n, xMax: 45, yMax: 500, xStep: 5, yStep: 100, xLabel: 'Number of shirts, n', yLabel: 'Total cost', label: 'Cost of n shirts at each shop',
            lines: [{ label: 'PrintPal: $60 + $8 a shirt', color: '#0f9d94', f: x => 60 + 8 * x }, { label: 'Uncle Ravi: $11 a shirt', color: '#ff6b5b', f: x => 11 * x }] }),
          readout: `PrintPal: 60 + 8 × ${n} = <b>${money(a)}</b><br>Uncle Ravi: 11 × ${n} = <b>${money(b)}</b><br>` +
            (a === b ? 'Both shops charge the same.' : `${a < b ? 'PrintPal' : 'Uncle Ravi'} is cheaper by <b>${money(Math.abs(a - b))}</b>.`),
          note: n === 20 ? 'The lines cross at 20 shirts: both cost $220. From here on, each extra shirt costs $3 less at PrintPal (11 − 8 = 3).'
            : n === 0 ? 'No shirts, and PrintPal still charges $60. That is where its line starts on the cost axis.' : '',
        };
      },
    },
    build: {
      intro: 'Guessing works, but it is slow with harder numbers. Let <i>n</i> be the number of shirts. Type each shop\'s total cost in dollars; a tick appears when your expression matches.',
      rows: [{ label: 'PrintPal: $', answer: '60+8n', show: '60 + 8n' }, { label: 'Uncle Ravi: $', answer: '11n', show: '11n' }],
      after: '<b>Same cost:</b> 60 + 8<i>n</i> = 11<i>n</i>. Take 8<i>n</i> from both sides: 60 = 3<i>n</i>, so <i>n</i> = <b>20</b>.<br>The 3<i>n</i> is the $3 PrintPal saves on every shirt; it takes 20 shirts to win back the $60 set-up. The graph and the equation tell the same story.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'Class 1-3 has 38 pupils. Aisyah suggests ordering 2 more shirts as a thank-you for their two form teachers, and everyone agrees. How much does the class save by choosing the cheaper shop for 40 shirts?', template: '${0}', blanks: [{ answer: 60 }],
      hint: 'Put <i>n</i> = 40 into both expressions.', solution: ['PrintPal: 60 + 8 × 40 = $380.', 'Uncle Ravi: 11 × 40 = $440.', 'PrintPal is cheaper by <b>$60</b>.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: 'I\'ll post both quotes and the receipt in the class chat, so everyone can see where their money went.' },
      { who: 'leo', mood: 'teach', text: 'Arjun looked only at the price per shirt and Wei Ming only at the fee. The equation weighs both at once. You will meet this again below as <b>Type 4: Choosing a plan</b>.' },
    ],
  },
  types: [
    {
      title: 'Cost, profit and discount', icon: '🏷️', idea: 'Selling price − cost = profit',
      master: {
        prompt: 'At the school carnival, the Entrepreneurship Club sells tote bags its members designed, and all the profit goes to a children\'s charity. The club marks each bag 40% above its cost. In the last hour it sells the remaining bags at 20% off the marked price and still makes $2.40 profit on each. Find the cost of one bag.',
        try: { template: '${0}', blanks: [{ answer: 20 }],
          nudge: v => { const c = num(v[0]); if (!(c > 0)) return 'Try a cost such as $10.'; const p = c * 1.4 * 0.8 - c; return `If a bag cost ${money(c)}, it is marked at ${money(c * 1.4)}, sold at ${money(c * 1.12)}, and the profit is ${money(p)}, not $2.40. ` + (p < 2.4 ? 'Try a <b>higher</b> cost.' : 'Try a <b>lower</b> cost.'); } },
        steps: [
          { why: 'Let the cost be $' + X + '.', text: 'Marked price = 1.4' + X + '. Selling price = 80% of 1.4' + X + ' = 1.12' + X + '.' },
          { why: 'Profit = selling price − cost.', text: '1.12' + X + ' − ' + X + ' = 2.4, so 0.12' + X + ' = 2.4.' },
          { why: 'Solve and check.', text: X + ' = <b>20</b>. Marked $28, sold at $22.40, profit $2.40 ✓' },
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
        prompt: 'Arjun leaves school on foot at 4 km/h, heading home along the park connector. Half an hour later, Aisyah spots his water bottle left in class and cycles after him along the same path at 12 km/h to return it. How long does she take to catch up, and how far from school are they then?',
        try: { template: '{0} minutes, {1} km', blanks: [{ answer: 15, label: 'minutes' }, { answer: 3, label: 'km' }], hint: 'Arjun is 2 km ahead when Aisyah sets off. Each hour she gains 12 − 4 = 8 km on him.' },
        steps: [
          { why: 'Let Aisyah ride for ' + X + ' hours. Arjun has then walked for ' + X + ' + 0.5 hours.', text: 'Aisyah\'s distance: 12' + X + '. Arjun\'s distance: 4(' + X + ' + 0.5).' },
          { why: 'When she catches him, the distances are equal.', text: '12' + X + ' = 4' + X + ' + 2, so 8' + X + ' = 2 and ' + X + ' = 0.25.' },
          { why: 'Answer in sensible units.', text: '<b>15 minutes</b>, at 12 × 0.25 = <b>3 km</b> from school. Check: Arjun 4 × 0.75 = 3 km ✓' },
        ],
        tip: 'Chasing: the distances are equal (same start). Meeting from opposite ends: the distances add up to the gap.',
      },
      explorer: {
        title: 'Run the clock',
        intro: 'Slide the time since Aisyah set off. Watch the gap between them shrink.',
        slider: { min: 0, max: 25, step: 1, value: 0, label: 'Minutes since Aisyah set off', unit: 'min' },
        view: m => {
          const ar = 4 * (m / 60 + 0.5), ai = Math.min(12 * m / 60, ar), gap = ar - ai;
          const km = v => (Math.round(v * 100) / 100) + ' km';
          return {
            svg: track({ length: 5, step: 1, unit: 'km', label: 'Distance from school along the park connector', marks: [{ at: ar, label: 'Arjun', color: '#f2a516' }, { at: ai, label: 'Aisyah', color: '#7b61ff' }] }),
            readout: `Arjun has walked ${m} + 30 minutes: 4 × ${km(m / 60 + 0.5).replace(' km', '')} h = <b>${km(ar)}</b><br>Aisyah has cycled ${m} minutes: ${m >= 15 ? 'she reached him' : '12 × ' + km(m / 60).replace(' km', '') + ' h = <b>' + km(ai) + '</b>'}<br>Gap: <b>${km(gap)}</b>` + (m < 15 ? ' (it shrinks by 12 − 4 = 8 km every hour)' : ''),
            note: m === 15 ? 'Caught! After 15 minutes both are 3 km from school, and Arjun gets his bottle back.' : m > 15 ? 'She caught him at 15 minutes, so from here they walk home together.' : '',
          };
        },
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
        prompt: 'The residents\' committee invites pupils to paint a mural at a void deck. Aisyah could paint it alone in 6 days; Arjun alone would take 12 days. Aisyah paints alone for 3 days, then Arjun joins her once his exams are over. How many more days do they need?',
        try: { template: '{0} more days', blanks: [{ answer: 2 }], hint: 'Split the mural into 12 equal parts. Aisyah paints 2 parts a day and Arjun 1 part a day.' },
        steps: [
          { why: 'Call the whole mural 1. Each day Aisyah does ' + F(1, 6) + ' of it, Arjun ' + F(1, 12) + '.', text: 'In 3 days Aisyah does ' + F(3, 6) + ' = ' + F(1, 2) + '.' },
          { why: 'Let them work together for ' + X + ' more days. All the parts add up to 1.', text: F(1, 2) + ' + ' + X + '(' + F(1, 6) + ' + ' + F(1, 12) + ') = 1, so ' + F(X, 4) + ' = ' + F(1, 2) + '.' },
          { why: 'Solve.', text: X + ' = <b>2</b> more days.' },
        ],
        tip: 'Rate = 1 ÷ time for the whole job. Rates add when people work together; a drain or leak has a negative rate.',
      },
      explorer: {
        title: 'Paint day by day',
        intro: 'The mural is split into 12 equal parts, so Aisyah paints 2 parts a day and Arjun 1 part a day. Slide the days.',
        slider: { min: 0, max: 5, step: 0.5, value: 0, label: 'Days since Aisyah started', unit: 'days' },
        view: d => {
          const ai = Math.min(2 * d, 12 - Math.max(0, d - 3)), ar = Math.max(0, d - 3), left = Math.max(0, 12 - ai - ar);
          return {
            svg: fillBar({ total: 12, label: 'The mural in 12 equal parts', parts: [{ n: Math.min(ai, 12), color: '#7b61ff', label: 'Aisyah' }, { n: Math.min(ar, 12 - ai), color: '#f2a516', label: 'Arjun' }] }),
            readout: `Aisyah: <b>${ai}</b> ${ai === 1 ? 'part' : 'parts'}. Arjun: <b>${ar}</b> ${ar === 1 ? 'part' : 'parts'}. Still to paint: <b>${left}</b> of 12 parts.` + (d > 3 && left > 0 ? ' Together they paint 3 parts a day.' : ''),
            note: d === 3 ? 'After 3 days half the mural (6 of 12 parts) is done, and Arjun joins in.' : d === 5 ? 'Finished after 5 days in all: 3 days alone, then <b>2 more days</b> together.' : '',
          };
        },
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
        prompt: 'Wei Ming and his friends will rent bicycles at East Coast Park and split the cost equally, so he compares two kiosks. Kiosk A charges $8 an hour. Kiosk B charges a $6 booking fee plus $5 an hour. For how many hours do they cost the same, and which kiosk is cheaper for a longer ride?',
        try: { template: '{0} hours', blanks: [{ answer: 2 }],
          nudge: v => { const h = num(v[0]); if (!(h >= 0)) return 'Try a number of hours, such as 1.'; const a = 8 * h, b = 6 + 5 * h; return `For ${h} hours, A costs ${money(a)} and B costs ${money(b)}. ` + (a < b ? 'A is still cheaper, so try <b>more</b> hours.' : 'B is already cheaper, so try <b>fewer</b> hours.'); } },
        steps: [
          { why: 'Let ' + X + ' be the hours of cycling.', text: 'A: 8' + X + '. &nbsp; B: 6 + 5' + X + '.' },
          { why: 'Same cost.', text: '8' + X + ' = 6 + 5' + X + ', so 3' + X + ' = 6 and ' + X + ' = <b>2</b> hours.' },
          { why: 'Compare on either side of 2 hours.', text: table(['Hours', 'Kiosk A', 'Kiosk B'], [['1', '$8', '$11'], ['2', '$16', '$16'], ['4', '$32', '$26']]) + 'For less than 2 hours A is cheaper; for a longer ride, <b>B</b> is cheaper.' },
        ],
        tip: 'Solving "cost A = cost B" finds the break-even point. Then test one value on each side to see which plan wins.',
      },
      explorer: {
        title: 'Drag along the graph, or use the slider',
        intro: 'Find where the lines cross. Then look at which line is lower on each side of the crossing.',
        slider: { min: 0, max: 6, step: 0.5, value: 1, label: 'Hours of cycling', unit: 'h' },
        view: h => {
          const a = 8 * h, b = 6 + 5 * h;
          return {
            svg: lineGraph({ x: h, xMax: 6, yMax: 50, xStep: 1, yStep: 10, xLabel: 'Hours of cycling', yLabel: 'Total cost', label: 'Rental cost at each kiosk',
              lines: [{ label: 'Kiosk A: $8 an hour', color: '#4aa8ff', f: x => 8 * x }, { label: 'Kiosk B: $6 + $5 an hour', color: '#ff6b5b', f: x => 6 + 5 * x }] }),
            readout: `Kiosk A: 8 × ${h} = <b>${money(a)}</b><br>Kiosk B: 6 + 5 × ${h} = <b>${money(b)}</b><br>` + (a === b ? 'Same cost.' : `Kiosk ${a < b ? 'A' : 'B'} is cheaper by <b>${money(Math.abs(a - b))}</b>.`),
            note: h === 2 ? 'Break-even at 2 hours: $16 at both kiosks. Each extra hour costs $3 less at B.' : '',
          };
        },
      },
      practice: [
        { id: '4a', level: 1, type: 'blanks', prompt: 'The climbing wall at a community club charges students $6 a session. Or a student can buy a $20 term pass and then pay $2 a session. For how many sessions in a term do the two options cost the same?', template: '{0} sessions', blanks: [{ answer: 5 }],
          hint: '6' + X + ' = 20 + 2' + X + '.', solution: ['4' + X + ' = 20, so ' + X + ' = <b>5</b>.'] },
        { id: '4b', level: 1, type: 'mcq', prompt: 'With the same climbing wall, Arjun plans to climb 8 times this term. Which option is cheaper for him?', options: ['Pay $6 a session', 'The term pass', 'They cost the same'], answer: 1,
          hint: 'Work out both: 6 × 8 and 20 + 2 × 8.', solution: ['Pay per session: $48. Term pass: $36. <b>The term pass</b>.'] },
      ],
    },
    {
      title: 'Puzzles from long ago', icon: '📜', idea: 'Old puzzles, same method',
      master: {
        prompt: 'A classic puzzle: chickens and rabbits share a cage. There are 35 heads and 94 legs. How many of each?',
        try: { template: '{0} chickens, {1} rabbits', blanks: [{ answer: 23, label: 'chickens' }, { answer: 12, label: 'rabbits' }],
          nudge: v => { const c = num(v[0]), r = num(v[1]); if (!(c >= 0 && r >= 0)) return 'Fill in both boxes, even as a guess.'; if (c + r !== 35) return `That is ${c + r} heads, not 35.`; const l = 2 * c + 4 * r; return `35 heads ✓, but ${l} legs, not 94. ` + (l > 94 ? 'Too many legs: swap some rabbits for chickens.' : 'Too few legs: swap some chickens for rabbits.'); } },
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
    { id: 'd', level: 1, type: 'blanks', prompt: 'Siti puts her ang bao money into a savings account that pays 2% simple interest a year. After 3 years she has $530 in total. How much did she put in?', template: '${0}', blanks: [{ answer: 500 }],
      hint: 'Total = ' + X + ' + 3 × 0.02' + X + '.', solution: ['1.06' + X + ' = 530, so ' + X + ' = <b>500</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A train 200 m long takes 60 seconds to cross a 1000 m bridge completely, from its front reaching the bridge to its back leaving it. Find its speed.', template: '{0} m/s', blanks: [{ answer: 20 }],
      hint: 'The front travels 1000 + 200 m.', solution: ['60' + X + ' = 1200, so ' + X + ' = <b>20</b> m/s.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Walking at 5 km/h, Chloe reaches school 6 minutes late. Walking at 6 km/h, she is 4 minutes early. How far is school?', template: '{0} km', blanks: [{ answer: 5 }],
      hint: 'The two times differ by 10 minutes = ' + F(1, 6) + ' h.', solution: [F(X, 5) + ' − ' + F(X, 6) + ' = ' + F(1, 6) + ', so ' + F(X, 30) + ' = ' + F(1, 6) + '.', X + ' = <b>5</b> km.'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'Two cleaners together clean a hall in 12 days. The first alone would take 20 days. How long would the second take alone?', template: '{0} days', blanks: [{ answer: 30 }],
      hint: F(1, 20) + ' + ' + F(1, X) + ' = ' + F(1, 12) + '.', solution: [F(1, X) + ' = ' + F(1, 12) + ' − ' + F(1, 20) + ' = ' + F(1, 30) + '.', '<b>30</b> days.'] },
    { id: 'h', level: 2, exam: true, type: 'blanks', prompt: 'A school concert sells 50 tickets for $480. Adult tickets cost $12 and student tickets $8. How many adult tickets were sold?', template: '{0}', blanks: [{ answer: 20 }],
      hint: '12' + X + ' + 8(50 − ' + X + ') = 480.', solution: ['4' + X + ' + 400 = 480, so ' + X + ' = <b>20</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> MOE G3 Secondary 1: formulating and solving linear equations in real-world contexts, including percentage and rate problems. <b>Earlier levels:</b> chickens-and-rabbits puzzles were solved by supposition in P4 (Topic 21) and with a simple equation in P5 (Topic 21); journeys and shared work appeared in P3–P6 too. Here one method, the linear equation, handles them all.<br><b>How this page works (pilot).</b> It opens with a real decision a Sec 1 class might face (class T-shirt quotes) and asks pupils to try before any method is shown: guess, test and adjust, with feedback that says which way to go. An explorer then lets them drag along a graph to see where the costs meet, and they write the expressions themselves, with a tick when each one is right, before the equation is revealed. Each question type below also asks for an attempt before the worked steps open, and three types have an explorer. First attempts are not scored; stars still come only from the "Your turn" and Topic Practice questions.',
};

export default { s1t13 };
