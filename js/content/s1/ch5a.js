// S1 Chapter 5 · Geometry Basics — topics 19–21. Original content, Singapore context.
import { frac } from '../../format.js';
import { segLine, cubeNet, netChoices, fan } from './draw.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>', AN = '∠';
const net = (cells, label, o = {}) => () => cubeNet(cells.map(([c, r, t, fill]) => ({ c, r, t, fill })), { label, ...o });

const s1t19 = {
  id: 's1t19',
  title: 'Cube Nets',
  intro: 'Cut along some edges of a cardboard cube and lay it flat: you get a <b>net</b> of six squares. Which flat shapes fold back into a cube, and which squares end up opposite each other?',
  skills: ['Will it fold into a cube?', 'Finding opposite faces'],
  types: [
    {
      title: 'Will it fold into a cube?', idea: 'Fold it in your head',
      master: {
        prompt: 'Which of these shapes folds into a cube?',
        art: () => netChoices([[[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 0]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]]], { label: 'Four shapes of six squares. A: a 2 by 2 block with two more squares in a row to its right. B: a row of four with two squares above its first two. C: a row of four with one square above the second and one below the third. D: a row of five with one square below the middle.' }),
        steps: [
          { why: 'A has four squares in a 2 × 2 block.', text: 'A 2 × 2 block folds into a ring of four faces around nothing; two of the other faces overlap. <b>A fails.</b>' },
          { why: 'B has two squares on the same side of the row of four, next to each other.', text: 'Both fold up onto the same face of the cube. <b>B fails.</b>' },
          { why: 'D has a row of five.', text: 'A row of four already wraps all the way round; the fifth lands on the first. <b>D fails.</b>' },
          { why: 'C: a row of four makes the ring, one square above and one below make the lid and base.', text: '<b>C</b> folds into a cube.' },
        ],
        tip: 'Danger signs: a row of 5 or more; a 2 × 2 block; two squares on the same side of a row of four. There are exactly 11 different cube nets.',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'Which of these shapes can <b>not</b> fold into a cube?', art: () => netChoices([[[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [4, 1]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]], { label: 'Four shapes of six squares. A: a staircase of three pairs. B: two squares on top, then a row of four starting under the second square. C: a row of four with one square above the left end and one below the right end. D: two rows of three, the second starting under the end of the first.' }),
          options: ['A', 'B', 'C', 'D'], answer: 1,
          hint: 'Look at B: the row of four has two squares hanging on the same side.', solution: ['In B, both top squares fold onto the same face. A (2-2-2), C (1-4-1) and D (3-3) are all cube nets.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'This shape has seven squares. Remove one numbered square so that the rest folds into a cube. Which one?', art: net([[1, 0, '①'], [0, 1, ''], [1, 1, '④'], [2, 1, '②'], [3, 1, ''], [2, 2, '③'], [3, 2, '']], 'Seven squares: a row of four in the middle row; above it, square 1 over the second square; below it, square 3 under the third square and another square under the fourth. Square 4 is the second square of the row and square 2 the third.'),
          options: ['①', '②', '③', '④'], answer: 2,
          hint: 'The two squares below the row are side by side: that is a danger sign.', solution: ['Removing ③ leaves a row of four with one square above and one below: a cube net.', 'Removing ① leaves two squares side by side below the row; removing ② or ④ splits or breaks the ring.'] },
      ],
    },
    {
      title: 'Finding opposite faces', idea: 'Skip one, or the ends of a Z',
      master: {
        prompt: 'This net folds into a cube. Which letter is on the face opposite C?',
        art: net([[0, 0, 'A'], [0, 1, 'B'], [1, 1, 'C'], [2, 1, 'D'], [3, 1, 'E'], [3, 2, 'F']], 'A net: square A on top of square B; B, C, D, E in a row; F under E'),
        steps: [
          { why: 'In a straight row, faces one apart are opposite (the face between them goes round the corner).', text: 'In the row B C D E: B is opposite D, and <b>C is opposite E</b>.' },
          { why: 'The two leftover faces must be opposite each other.', text: 'A and F, at the two ends of the Z shape, are opposite.' },
        ],
        tip: 'Two rules: (1) in a row or column, squares with exactly one square between them are opposite; (2) the two end squares of a Z shape are opposite. Neighbouring squares are never opposite.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'A dice has 1 to 6 on its faces, and opposite faces add up to 7. Find ' + X + ' + <i>y</i> + <i>z</i>.', art: net([[1, 0, '1'], [0, 1, 'x'], [1, 1, '2'], [2, 1, '3'], [3, 1, 'y'], [2, 2, 'z']], 'A net: 1 on top; x, 2, 3, y in a row; z under 3'),
          template: '{0}', blanks: [{ answer: 15 }],
          hint: X + ' is opposite 3, <i>y</i> is opposite 2, <i>z</i> is opposite 1.', solution: [X + ' = 4, <i>y</i> = 5, <i>z</i> = 6: sum <b>15</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'On this cube, the numbers on opposite faces add up to 0. Find ' + X + ' + <i>y</i> + <i>z</i>.', art: net([[0, 0, 'x'], [1, 0, '3'], [1, 1, 'y'], [2, 1, '−1'], [2, 2, 'z'], [3, 2, '2']], 'A staircase net: x and 3 on top; y and −1 in the middle; z and 2 at the bottom'),
          template: '{0}', blanks: [{ answer: -4, signed: true }],
          hint: 'Follow the staircase ' + X + ' → 3 → <i>y</i> → −1 → <i>z</i> → 2. Faces three steps apart are opposite.', solution: [X + ' is opposite −1, so ' + X + ' = 1. 3 is opposite <i>z</i>, so <i>z</i> = −3. <i>y</i> is opposite 2, so <i>y</i> = −2.', 'Sum: <b>−4</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'How many different nets does a cube have (turning or flipping a net does not make it different)?', options: ['6', '8', '11', '12'], answer: 2,
      hint: '1-4-1 shapes: 6. 2-3-1 shapes: 3. 2-2-2: 1. 3-3: 1.', solution: ['6 + 3 + 1 + 1 = <b>11</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'The word DURIAN is written on this net. After folding, which letter is opposite U?', art: net([[0, 0, 'D'], [1, 0, 'U'], [2, 0, 'R'], [2, 1, 'I'], [3, 1, 'A'], [4, 1, 'N']], 'A net in two rows of three: D, U, R on top; I, A, N below, with I under R'),
      options: ['D', 'R', 'A', 'N'], answer: 2,
      hint: 'U and A are the ends of a Z: U, R, I, A.', solution: ['D–R are one apart, I–N are one apart, so U is opposite <b>A</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Opposite faces of this dice add up to 7. Which number goes on the face marked ?', art: net([[0, 0, '1'], [1, 0, '2'], [1, 1, '3'], [2, 1, ''], [2, 2, ''], [3, 2, '?']], 'A staircase net: 1 and 2 on top; 3 and a blank in the middle; a blank and ? at the bottom'),
      template: '{0}', blanks: [{ answer: 4 }],
      hint: 'Follow the staircase 1 → 2 → 3 → blank → blank → ?. Faces three steps apart are opposite.', solution: ['3 and ? are opposite, so ? = <b>4</b>.'] },
    { id: 'd', level: 2, exam: true, type: 'mcq', prompt: 'A row of four squares has one more square above it. Where can the sixth square go so that the shape is a cube net?', options: ['Anywhere below the row', 'Only directly below the square that has a square above it', 'Anywhere above the row', 'At the end of the row'], answer: 0,
      hint: 'Above-and-below on the same side fails; a row of five fails.', solution: ['Any square below the row gives a 1-4-1 net (6 of the 11 nets). Above: two on the same side fail. At the end: a row of 5 fails.'] },
  ],
  adult: '<b>Syllabus link.</b> Nets of solids are met in primary school (P4 in the 2021 syllabus). The book returns to them with harder reasoning: spotting non-nets and opposite faces without cutting paper. An answer key was checked by folding every net in software.',
};

const L = (pts, label, o = {}) => () => segLine(pts, { label, ...o });

const s1t20 = {
  id: 's1t20',
  title: 'Working with Line Segments',
  intro: 'Points on a line, midpoints, ratios. Three ways in: let one length be ' + X + ' and write an equation; work with whole segments; and when no diagram is given, draw every possible case.',
  skills: ['Using an equation', 'Whole-segment thinking', 'Drawing every case'],
  types: [
    {
      title: 'Using an equation', idea: 'Let one part be <i>a</i>',
      master: {
        prompt: 'C and D lie on segment AB with AC : CD : DB = 2 : 4 : 3. E is the midpoint of CD, and F is on DB with DF = ' + F(1, 3) + ' DB. If EF = 15 cm, find AB.',
        art: L([{ x: 0, label: 'A' }, { x: 2 / 9, label: 'C' }, { x: 4 / 9, label: 'E' }, { x: 6 / 9, label: 'D' }, { x: 7 / 9, label: 'F' }, { x: 1, label: 'B' }], 'Segment AB with points C, E, D, F in order; AC : CD : DB = 2 : 4 : 3'),
        steps: [
          { why: 'Ratios: let the parts be 2<i>a</i>, 4<i>a</i>, 3<i>a</i>.', text: 'AC = 2<i>a</i>, CD = 4<i>a</i>, DB = 3<i>a</i>.' },
          { why: 'Write ED and DF in terms of <i>a</i>.', text: 'ED = ' + F(1, 2) + ' × 4<i>a</i> = 2<i>a</i>. DF = ' + F(1, 3) + ' × 3<i>a</i> = <i>a</i>.' },
          { why: 'EF = ED + DF gives an equation.', text: '3<i>a</i> = 15, so <i>a</i> = 5 and AB = 9<i>a</i> = <b>45 cm</b>.' },
        ],
        tip: 'When lengths are given as a ratio or as fractions of each other, call one small part <i>a</i> and write every length in terms of it.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'C and D lie on AB with AC : CD : DB = 1 : 2 : 3. E is the midpoint of AB and CE = 4 cm. Find AB.', template: '{0} cm', blanks: [{ answer: 12 }],
          hint: 'AB = 6<i>a</i>, so AE = 3<i>a</i> and AC = <i>a</i>.', solution: ['CE = 3<i>a</i> − <i>a</i> = 2<i>a</i> = 4, <i>a</i> = 2.', 'AB = <b>12 cm</b>.'] },
      ],
    },
    {
      title: 'Whole-segment thinking', idea: 'Halves of parts make half of the whole',
      master: {
        prompt: 'C is any point on segment AB, which is 16 cm long. M is the midpoint of AC and N is the midpoint of CB. Find MN.',
        art: L([{ x: 0, label: 'A' }, { x: 0.18, label: 'M' }, { x: 0.36, label: 'C' }, { x: 0.68, label: 'N' }, { x: 1, label: 'B' }], 'Segment AB with C somewhere inside; M is the midpoint of AC, N the midpoint of CB'),
        steps: [
          { why: 'We do not know where C is, so do not try to find AC.', text: 'MC = ' + F(1, 2) + 'AC and CN = ' + F(1, 2) + 'CB.' },
          { why: 'Add them as whole segments.', text: 'MN = ' + F(1, 2) + '(AC + CB) = ' + F(1, 2) + 'AB = <b>8 cm</b>, wherever C is.' },
        ],
        tip: 'If a length does not depend on where a point sits, look for a sum or difference of whole segments.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'C is on AB. M and N are the midpoints of AC and CB, and MN = 7 cm. Find AB.', template: '{0} cm', blanks: [{ answer: 14 }],
          hint: 'MN = ' + F(1, 2) + 'AB.', solution: ['AB = <b>14 cm</b>'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'A, B, C, D lie on a line in that order. AC = 10 cm and BD = 14 cm. M is the midpoint of AB and N is the midpoint of CD. Find MN.', template: '{0} cm', blanks: [{ answer: 12 }],
          art: L([{ x: 0, label: 'A' }, { x: 0.12, label: 'M' }, { x: 0.24, label: 'B' }, { x: 0.45, label: 'C' }, { x: 0.72, label: 'N' }, { x: 1, label: 'D' }], 'Points A, M, B, C, N, D on a line; M is the midpoint of AB and N the midpoint of CD'),
          hint: 'MN = MB + BC + CN = ' + F(1, 2) + 'AB + BC + ' + F(1, 2) + 'CD.', solution: ['MN = ' + F(1, 2) + '(AB + BC) + ' + F(1, 2) + '(BC + CD) = ' + F(1, 2) + 'AC + ' + F(1, 2) + 'BD.', '= 5 + 7 = <b>12 cm</b>.'] },
      ],
    },
    {
      title: 'Drawing every case', idea: 'Which side is the point on?',
      master: {
        prompt: 'AB = 10 cm. C is a point on the <b>line</b> AB with BC = 4 cm. M is the midpoint of AC. Find AM.',
        steps: [
          { why: 'C could be between A and B, or beyond B.', text: 'Case 1: C between A and B. AC = 10 − 4 = 6, so AM = <b>3 cm</b>.',
            art: L([{ x: 0, label: 'A' }, { x: 0.3, label: 'M' }, { x: 0.6, label: 'C' }, { x: 1, label: 'B' }], 'Case 1: A, M, C, B in order on a line, with C between A and B', { width: 300 }) },
          { why: '', text: 'Case 2: C beyond B. AC = 10 + 4 = 14, so AM = <b>7 cm</b>.',
            art: L([{ x: 0, label: 'A' }, { x: 0.5, label: 'M' }, { x: 10 / 14, label: 'B' }, { x: 1, label: 'C' }], 'Case 2: A, M, B, C in order on a line, with C beyond B', { width: 300 }) },
          { why: 'C cannot be beyond A: then BC would be more than 10.', text: 'Answer: AM = <b>3 cm or 7 cm</b>.' },
        ],
        tip: 'The word "line" (not "segment") and the lack of a diagram both warn you: there may be more than one picture.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'A, B and C lie on a line, AB = 8 cm and BC = 3 cm. Find AC.', template: '{0} cm', blanks: [{ kind: 'set', answer: [5, 11] }],
          hint: 'C is on either side of B.', solution: ['<b>5 cm or 11 cm</b>'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'AB = 12 cm and D is its midpoint. E is on the line AB with AE = 4 cm. Find DE.', template: '{0} cm', blanks: [{ kind: 'set', answer: [2, 10] }],
          hint: 'E is 4 cm from A, on either side of A.', solution: ['E inside AB: DE = 6 − 4 = 2. E beyond A: DE = 6 + 4 = 10.', '<b>2 cm or 10 cm</b>'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'M is the midpoint of AB, AB = 14 cm, and C is on AB with MC = 2 cm. Find AC.', template: '{0} cm', blanks: [{ kind: 'set', answer: [5, 9] }],
      hint: 'C can be on either side of M.', solution: ['AM = 7, so AC = 7 − 2 or 7 + 2: <b>5 or 9 cm</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'C and D divide AB so that AC : CD : DB = 2 : 3 : 5, and CD = 6 cm. Find AB.', template: '{0} cm', blanks: [{ answer: 20 }],
      hint: '3<i>a</i> = 6.', solution: ['<i>a</i> = 2, AB = 10<i>a</i> = <b>20 cm</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'C is on AB with AC = 2BC, AB = 18 cm, and D is the midpoint of AC. Find DB.', template: '{0} cm', blanks: [{ answer: 12 }],
      hint: 'AC = 12, BC = 6.', solution: ['AD = 6, so DB = 18 − 6 = <b>12 cm</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A, B, C, D lie on a line in that order. AD = 20 cm and BC = 6 cm. M and N are the midpoints of AB and CD. Find MN.', template: '{0} cm', blanks: [{ answer: 13 }],
      hint: 'AB + CD = 14.', solution: ['MN = BC + ' + F(1, 2) + '(AB + CD) = 6 + 7 = <b>13 cm</b>.'] },
    { id: 'e', level: 2, exam: true, type: 'blanks', prompt: 'AB = 12 cm. C is on the line AB with AC : BC = 1 : 3. Find AC.', template: '{0} cm', blanks: [{ kind: 'set', answer: [3, 6] }],
      hint: 'C is between A and B, or beyond A. (Beyond B, BC would be shorter than AC.)', solution: ['Between: AC = ' + F(1, 4) + ' × 12 = 3.', 'Beyond A: BC = AC + 12 = 3AC, so AC = 6.', '<b>3 cm or 6 cm</b>'] },
    { id: 'f', level: 2, exam: true, type: 'blanks', prompt: 'There are 10 points on a straight line. How many line segments have two of these points as their ends?', template: '{0}', blanks: [{ answer: 45 }],
      hint: 'Each point pairs with 9 others; each segment is counted twice.', solution: ['10 × 9 ÷ 2 = <b>45</b>'] },
  ],
  adult: '<b>Syllabus link.</b> Lines, segments and midpoints come with MOE G3 Sec 1 geometry; this topic uses them as a setting for equations and case analysis.',
};

const s1t21 = {
  id: 's1t21',
  title: 'Working with Angles',
  intro: 'Angles at a point, vertically opposite angles, bisectors, complements and supplements. The same three tools as for segments: an equation, whole-angle thinking, and drawing every case.',
  skills: ['Using an equation', 'Whole-angle thinking', 'Drawing every case'],
  types: [
    {
      title: 'Using an equation', idea: 'Let one part be <i>x</i>',
      master: {
        prompt: 'Lines AB and CD cross at O. OE ⟂ AB, with E on the same side of AB as C. ' + AN + 'AOC : ' + AN + 'COE = 1 : 2, and OF bisects ' + AN + 'BOD. Find ' + AN + 'EOF.',
        art: () => fan({ rays: [{ deg: 180, label: 'A' }, { deg: 0, label: 'B' }, { deg: 90, label: 'E' }, { deg: 150, label: 'C' }, { deg: 330, label: 'D' }, { deg: 345, label: 'F', color: '#4b4fc9', len: 130 }], right: [[90, 180]], label: 'Line AB with O in the middle; OE straight up; OC up and to the left, close to OA; OD continues CO down to the right; OF lies between OB and OD' }),
        steps: [
          { why: 'Let ' + AN + 'AOC = ' + X + ' and ' + AN + 'COE = 2' + X + '. Together they make the right angle AOE.', text: '3' + X + ' = 90°, so ' + X + ' = 30° and ' + AN + 'AOC = 30°.' },
          { why: 'Vertically opposite angles are equal.', text: AN + 'BOD = ' + AN + 'AOC = 30°, so ' + AN + 'BOF = 15°.' },
          { why: AN + 'EOF = ' + AN + 'EOB + ' + AN + 'BOF.', text: '90° + 15° = <b>105°</b>.' },
        ],
        tip: 'Write every angle in terms of one unknown, then use a fact that adds to 90°, 180° or 360°.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'OC bisects ' + AN + 'AOB. ' + AN + 'AOC = (2' + X + ' + 10)° and ' + AN + 'BOC = (3' + X + ' − 5)°. Find ' + AN + 'AOB.', template: '{0}°', blanks: [{ answer: 80 }],
          hint: '2' + X + ' + 10 = 3' + X + ' − 5.', solution: [X + ' = 15, each half is 40°, so ' + AN + 'AOB = <b>80°</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'The supplement of an angle is 4 times its complement. Find the angle.', template: '{0}°', blanks: [{ answer: 60 }],
          hint: '180 − ' + X + ' = 4(90 − ' + X + ').', solution: ['180 − ' + X + ' = 360 − 4' + X + ', so 3' + X + ' = 180 and ' + X + ' = <b>60°</b>.'] },
      ],
    },
    {
      title: 'Whole-angle thinking', idea: 'Halves of parts make half of the whole',
      master: {
        prompt: AN + 'AOB = 120° and OC is any ray inside it. OM bisects ' + AN + 'AOC and ON bisects ' + AN + 'COB. Find ' + AN + 'MON.',
        art: () => fan({ rays: [{ deg: 0, label: 'A' }, { deg: 120, label: 'B' }, { deg: 70, label: 'C' }, { deg: 35, label: 'M', color: '#4b4fc9', len: 95 }, { deg: 95, label: 'N', color: '#4b4fc9', len: 95 }], label: 'Angle AOB with ray OC inside; OM halfway between OA and OC; ON halfway between OC and OB' }),
        steps: [
          { why: 'We do not know where OC is.', text: AN + 'MOC = ' + F(1, 2) + AN + 'AOC and ' + AN + 'CON = ' + F(1, 2) + AN + 'COB.' },
          { why: 'Add as whole angles.', text: AN + 'MON = ' + F(1, 2) + '(' + AN + 'AOC + ' + AN + 'COB) = ' + F(1, 2) + AN + 'AOB = <b>60°</b>.' },
        ],
        tip: 'This is the angle version of "midpoints of two parts are half the whole apart".',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'OC is inside ' + AN + 'AOB. OM and ON bisect ' + AN + 'AOC and ' + AN + 'COB, and ' + AN + 'MON = 35°. Find ' + AN + 'AOB.', template: '{0}°', blanks: [{ answer: 70 }],
          hint: AN + 'MON = ' + F(1, 2) + AN + 'AOB.', solution: ['<b>70°</b>'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Rays OA, OB, OC, OD go round in that order, with ' + AN + 'AOD = 150° and ' + AN + 'BOC = 30°. OM bisects ' + AN + 'AOB and ON bisects ' + AN + 'COD. Find ' + AN + 'MON.', template: '{0}°', blanks: [{ answer: 90 }],
          hint: AN + 'AOB + ' + AN + 'COD = 150 − 30.', solution: [AN + 'MON = ' + AN + 'BOC + ' + F(1, 2) + '(' + AN + 'AOB + ' + AN + 'COD) = 30 + 60 = <b>90°</b>.'] },
      ],
    },
    {
      title: 'Drawing every case', idea: 'Same side or opposite side?',
      master: {
        prompt: AN + 'AOB = 30° and ' + AN + 'AOC = 80°. OD bisects ' + AN + 'AOB and OM bisects ' + AN + 'AOC. Find ' + AN + 'MOD.',
        steps: [
          { why: 'Halves first.', text: AN + 'AOD = 15°, ' + AN + 'AOM = 40°.' },
          { why: 'Case 1: OB and OC on the same side of OA.', text: AN + 'MOD = 40° − 15° = <b>25°</b>.',
            art: () => fan({ rays: [{ deg: 0, label: 'A' }, { deg: 30, label: 'B' }, { deg: 80, label: 'C' }, { deg: 15, label: 'D', color: '#4b4fc9', len: 95 }, { deg: 40, label: 'M', color: '#4b4fc9', len: 95 }], label: 'Case 1: OB and OC both above OA, with OD halfway to OB and OM halfway to OC', maxw: 240 }) },
          { why: 'Case 2: OB and OC on opposite sides of OA.', text: AN + 'MOD = 40° + 15° = <b>55°</b>.',
            art: () => fan({ rays: [{ deg: 0, label: 'A' }, { deg: 30, label: 'B' }, { deg: -80, label: 'C' }, { deg: 15, label: 'D', color: '#4b4fc9', len: 95 }, { deg: -40, label: 'M', color: '#4b4fc9', len: 95 }], label: 'Case 2: OB above OA and OC below it, with OD halfway to OB and OM halfway to OC', maxw: 240 }) },
        ],
        tip: 'With no diagram, ask: which side of the first ray is each other ray? Draw one picture for each possibility.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: AN + 'AOB = 70° and ' + AN + 'BOC = 30°. Find ' + AN + 'AOC.', template: '{0}°', blanks: [{ kind: 'set', answer: [40, 100] }],
          hint: 'OC inside ' + AN + 'AOB, or outside it.', solution: ['<b>40° or 100°</b>'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'OC ⟂ OA and ' + AN + 'AOB = 50°. Find ' + AN + 'BOC.', template: '{0}°', blanks: [{ kind: 'set', answer: [40, 140] }],
          hint: 'OB is on the same side of OA as OC, or the other side.', solution: ['Same side: 90 − 50 = 40. Other side: 90 + 50 = 140.', '<b>40° or 140°</b>'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the supplement of the complement of 50°.', template: '{0}°', blanks: [{ answer: 140 }],
      hint: 'Complement: 40°.', solution: ['180 − 40 = <b>140°</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What is the smaller angle between the hands of a clock at 3:30?', template: '{0}°', blanks: [{ answer: 75 }],
      hint: 'The minute hand is at 180°; the hour hand has moved halfway from 3 to 4: 105°.', solution: ['180 − 105 = <b>75°</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: AN + 'AOB = 90°, OC is inside it, and ' + AN + 'AOC is 20° more than ' + AN + 'BOC. Find ' + AN + 'BOC.', template: '{0}°', blanks: [{ answer: 35 }],
      hint: X + ' + (' + X + ' + 20) = 90.', solution: ['<b>35°</b>'] },
    { id: 'd', level: 1, type: 'blanks', prompt: 'Two straight lines cross. One angle is 4 times the angle next to it. Find the smaller angle.', template: '{0}°', blanks: [{ answer: 36 }],
      hint: 'Angles next to each other on a line add to 180°.', solution: ['5' + X + ' = 180, ' + X + ' = <b>36°</b>.'] },
    { id: 'e', level: 2, exam: true, type: 'blanks', prompt: 'OB is inside ' + AN + 'AOC with ' + AN + 'AOB : ' + AN + 'BOC = 2 : 3. OD bisects ' + AN + 'AOC and ' + AN + 'BOD = 12°. Find ' + AN + 'AOC.', template: '{0}°', blanks: [{ answer: 120 }],
      hint: 'Let the parts be 2<i>k</i> and 3<i>k</i>. OD is at 2.5<i>k</i> from OA.', solution: [AN + 'BOD = 2.5<i>k</i> − 2<i>k</i> = 0.5<i>k</i> = 12, so <i>k</i> = 24.', AN + 'AOC = 5<i>k</i> = <b>120°</b>.'] },
    { id: 'f', level: 3, exam: true, type: 'blanks', prompt: AN + 'AOB = 60°. Ray OC is drawn so that ' + AN + 'BOC = 2' + AN + 'AOC (all angles less than 180°). Find ' + AN + 'AOC.', template: '{0}°', blanks: [{ kind: 'set', answer: [20, 60] }],
      hint: 'OC inside ' + AN + 'AOB; or outside, on the far side of OA.', solution: ['Inside: ' + X + ' + 2' + X + ' = 60, ' + X + ' = 20.', 'Beyond OA: 2' + X + ' = ' + X + ' + 60, ' + X + ' = 60 (then ' + AN + 'BOC = 120°).', 'Beyond OB would need ' + AN + 'BOC &lt; ' + AN + 'AOC: impossible. <b>20° or 60°</b>'] },
  ],
  adult: '<b>Syllabus link.</b> Angles at a point, on a line, vertically opposite angles and bisectors are MOE G3 Sec 1 (angles and parallel lines).',
};

export default { s1t19, s1t20, s1t21 };
