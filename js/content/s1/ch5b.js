// S1 Chapter 5 · method pages (Euler's formula, bent lines between parallels) and the light-beam investigation. Original content.
import { frac } from '../../format.js';
import { parallels, table, svg, T, INK } from './draw.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>', AN = '∠';

const s1M6 = {
  id: 's1M6',
  title: 'Method: Euler\'s Formula',
  intro: 'Count the corners, edges and faces of any solid with flat faces and no holes, and V − E + F always comes to 2. That one fact, plus a little counting, answers surprisingly hard questions.',
  skills: ['V − E + F = 2', 'Counting edges from faces', 'Mixed faces'],
  beyond: 'Beyond Sec 1',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>What is Euler\'s formula?</b> A <b>polyhedron</b> is a solid whose faces are all flat polygons. For one without holes, the numbers of vertices <i>V</i>, edges <i>E</i> and faces <i>F</i> satisfy <i>V</i> − <i>E</i> + <i>F</i> = 2. Two counting facts help: every edge is shared by exactly 2 faces, so if every face has <i>n</i> sides, <i>E</i> = ' + F('<i>nF</i>', 2) + '; and every edge has 2 ends, so if <i>m</i> edges meet at every vertex, <i>E</i> = ' + F('<i>mV</i>', 2) + '.' },
  types: [
    {
      label: 'The method', title: 'V − E + F = 2', icon: '🔧', idea: 'Count and check',
      master: {
        prompt: 'Check Euler\'s formula for a cube, a triangular prism and a square-based pyramid.',
        steps: [
          { why: 'Count carefully, one kind at a time.', text: table(['Solid', '<i>V</i>', '<i>E</i>', '<i>F</i>', '<i>V</i> − <i>E</i> + <i>F</i>'], [['Cube', '8', '12', '6', '2'], ['Triangular prism', '6', '9', '5', '2'], ['Square pyramid', '5', '8', '5', '2']]) },
          { why: 'For a prism with an <i>n</i>-sided base.', text: '<i>V</i> = 2<i>n</i>, <i>E</i> = 3<i>n</i>, <i>F</i> = <i>n</i> + 2, and 2<i>n</i> − 3<i>n</i> + <i>n</i> + 2 = 2 ✓' },
        ],
        tip: 'Count edges in a system: the edges of the top, the bottom, then the ones joining them.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'A polyhedron has 12 vertices and 30 edges. How many faces does it have?', template: '{0}', blanks: [{ answer: 20 }],
          hint: '12 − 30 + <i>F</i> = 2.', solution: ['<i>F</i> = <b>20</b>'] },
        { id: '1b', level: 1, type: 'blanks', prompt: 'How many edges does a prism with a 7-sided base have?', template: '{0}', blanks: [{ answer: 21 }],
          hint: '<i>E</i> = 3<i>n</i>.', solution: ['3 × 7 = <b>21</b>'] },
      ],
    },
    {
      label: 'Using it', title: 'Counting edges from faces', icon: '✔', idea: 'Every edge is counted twice',
      master: {
        prompt: 'A polyhedron has only triangle faces, and exactly 5 faces meet at every vertex. How many faces does it have?',
        steps: [
          { why: 'Each face has 3 edges, and each edge is shared by 2 faces.', text: '<i>E</i> = ' + F('3<i>F</i>', 2) + '.' },
          { why: 'Each face has 3 corners, and each vertex is shared by 5 faces.', text: '<i>V</i> = ' + F('3<i>F</i>', 5) + '.' },
          { why: 'Put both into Euler\'s formula.', text: F('3<i>F</i>', 5) + ' − ' + F('3<i>F</i>', 2) + ' + <i>F</i> = 2. × 10: 6<i>F</i> − 15<i>F</i> + 10<i>F</i> = 20, so <i>F</i> = <b>20</b>.' },
        ],
        tip: 'This solid is the <b>icosahedron</b>, the shape of a 20-sided dice.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'A polyhedron has only pentagon faces, and exactly 3 faces meet at every vertex. How many faces?', template: '{0}', blanks: [{ answer: 12 }],
          hint: '<i>E</i> = ' + F('5<i>F</i>', 2) + ', <i>V</i> = ' + F('5<i>F</i>', 3) + '.', solution: [F('5<i>F</i>', 3) + ' − ' + F('5<i>F</i>', 2) + ' + <i>F</i> = 2 gives ' + F('<i>F</i>', 6) + ' = 2.', '<i>F</i> = <b>12</b> (a dodecahedron).'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'A football is stitched from ' + X + ' pentagons and <i>y</i> hexagons, with 3 patches meeting at every corner. Each pentagon touches 5 hexagons and each hexagon touches 3 pentagons. Find ' + X + ' and <i>y</i>.', template: X + ' = {0}, <i>y</i> = {1}', blanks: [{ answer: 12, label: 'pentagons' }, { answer: 20, label: 'hexagons' }],
          hint: '<i>E</i> = ' + F('5<i>x</i> + 6<i>y</i>', 2) + ', <i>V</i> = ' + F('5<i>x</i> + 6<i>y</i>', 3) + ', <i>F</i> = ' + X + ' + <i>y</i>.', solution: ['Euler: ' + F('5<i>x</i> + 6<i>y</i>', 3) + ' − ' + F('5<i>x</i> + 6<i>y</i>', 2) + ' + ' + X + ' + <i>y</i> = 2. × 6: ' + X + ' = 12. The <i>y</i> terms cancel!', 'Count pentagon–hexagon contacts two ways: 5' + X + ' = 3<i>y</i>, so <i>y</i> = <b>20</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many edges does a square-based pyramid have?', template: '{0}', blanks: [{ answer: 8 }],
      hint: '4 round the base, 4 up to the top.', solution: ['<b>8</b>'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'A polyhedron has 8 faces, all triangles. How many vertices does it have?', template: '{0}', blanks: [{ answer: 6 }],
      hint: '<i>E</i> = ' + F('3 × 8', 2) + ' = 12.', solution: ['<i>V</i> = 2 + 12 − 8 = <b>6</b> (an octahedron).'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A prism has 15 edges. How many faces does it have?', template: '{0}', blanks: [{ answer: 7 }],
      hint: '3<i>n</i> = 15.', solution: ['<i>n</i> = 5, <i>F</i> = <i>n</i> + 2 = <b>7</b>.'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'One corner of a cube is sliced off with a flat cut, making a small triangle face. How many edges does the new solid have?', template: '{0}', blanks: [{ answer: 15 }],
      hint: 'One vertex is replaced by 3 new ones; one new face appears.', solution: ['<i>V</i> = 8 − 1 + 3 = 10, <i>F</i> = 7.', '<i>E</i> = <i>V</i> + <i>F</i> − 2 = <b>15</b> (the 12 old edges plus the 3 sides of the triangle).'] },
  ],
  adult: '<b>Beyond Sec 1.</b> Euler\'s polyhedron formula is not in the O-level syllabus. It needs only counting and linear equations, and it is a classic first taste of topology.',
};

// Parallel-line figures (px coordinates inside the strip: top line y = 0, bottom y = 150).
const pencil1 = () => parallels({ path: [[100, 0, 'A', -6, -14], [10, 75, 'P', -12, 0], [100, 150, 'B', -6, 18]], marks: [{ at: [124, 22], text: '∠1' }, { at: [38, 75], text: '∠2' }, { at: [124, 130], text: '∠3' }], label: 'Parallel lines AM (top) and BN (bottom). A path goes from A down-left to P, then down-right to B. Angle 1 is at A between AM and AP, angle 2 is at P, angle 3 is at B between BP and BN.' });
const arrow1 = () => parallels({ path: [[60, 0, 'A', -6, -14], [230, 75, 'P', 14, 0], [60, 150, 'B', -6, 18]], marks: [{ at: [112, 15], text: '∠A' }, { at: [200, 75], text: '∠P' }, { at: [112, 142], text: '∠B' }], label: 'Parallel lines AM (top) and BN (bottom). A path goes from A down-right to P, then down-left to B, making an arrowhead pointing right. Angle A is at A between AM and AP, angle P at P, angle B at B between BN and BP.' });

const s1M7 = {
  id: 's1M7',
  title: 'Method: Bent Lines Between Parallel Lines',
  intro: 'A path that zigzags between two parallel lines makes angles that obey neat rules. Two shapes come up again and again: the <b>pencil</b> and the <b>arrowhead</b>.',
  skills: ['The pencil model', 'The arrowhead model', 'More bends'],
  beyond: 'Sec 1 enrichment',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>What is the trick?</b> At each bend, draw a new line through the bend <b>parallel</b> to the two given lines. That splits the angle at the bend into two parts, and each part matches an angle at A or B: alternate angles are equal, and co-interior (same-side) angles add up to 180°.' },
  types: [
    {
      label: 'Model 1', title: 'The pencil', icon: '✏️', idea: 'The three angles add to 360°',
      master: {
        prompt: 'AM ∥ BN. A path goes A → P → B, with P to the left of A and B. ∠1 = 130° and ∠3 = 120°. Find ∠2.',
        art: pencil1,
        steps: [
          { why: 'Through P, draw PQ parallel to AM (and so to BN). It splits ∠2 into an upper and a lower part.', text: 'Upper part + ∠1 = 180° (co-interior angles, AM ∥ PQ). Lower part + ∠3 = 180° (PQ ∥ BN).' },
          { why: 'Add.', text: '∠1 + ∠2 + ∠3 = 360°.' },
          { why: 'Answer.', text: '∠2 = 360° − 130° − 120° = <b>110°</b>.' },
        ],
        tip: 'With more bends pointing the same way, add 180° for each extra bend: with <i>n</i> bends the angles add to (<i>n</i> + 1) × 180°.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'A path between two parallel lines has two bends, all pointing the same way (pencil shape with two bends). Three of its four angles are 120°, 140° and 150°. Find the fourth.', template: '{0}°', blanks: [{ answer: 130 }],
          hint: 'Two bends: the four angles add to 3 × 180°.', solution: ['540 − 120 − 140 − 150 = <b>130°</b>'] },
      ],
    },
    {
      label: 'Model 2', title: 'The arrowhead', icon: '➤', idea: 'Angle at P = ∠A + ∠B',
      master: {
        prompt: 'AM ∥ BN. A path A → P → B points to the right, towards M and N. ∠A = 40° and ∠B = 35°. Find ∠APB.',
        art: arrow1,
        steps: [
          { why: 'Through P, draw PQ parallel to AM. It splits ∠APB into two parts.', text: 'Upper part = ∠A = 40° (alternate angles). Lower part = ∠B = 35°.' },
          { why: 'Add.', text: '∠APB = ∠A + ∠B = <b>75°</b>.' },
        ],
        tip: 'Arrowhead: the angle at the point equals the sum of the two angles at the parallel lines.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'In an arrowhead between two parallel lines, ∠APB = 70° and ∠A = 25°. Find ∠B.', template: '{0}°', blanks: [{ answer: 45 }],
          hint: '∠APB = ∠A + ∠B.', solution: ['<b>45°</b>'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'AB ∥ CD and P is between them, with ∠APC = 80° (the path A → P → C points towards B and D). AE bisects ∠BAP and CE bisects ∠DCP, meeting at E. Find ∠AEC.',
          art: () => parallels({ top: ['A', 'B'], bottom: ['C', 'D'], path: [[40, 0, 'A', -6, -14], [250, 75, 'P', 14, 0], [40, 150, 'C', -6, 18]], path2: [[40, 0], [150, 75, 'E', -14, 0], [40, 150]], label: 'Parallel lines AB (top) and CD (bottom). Solid path A to P to C pointing right; dashed path A to E to C, with E between A–C and P.' }),
          template: '{0}°', blanks: [{ answer: 40 }],
          hint: 'Both A–P–C and A–E–C are arrowheads.', solution: ['∠APC = ∠BAP + ∠DCP = 80°.', '∠AEC = ' + F(1, 2) + '∠BAP + ' + F(1, 2) + '∠DCP = <b>40°</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Pencil shape: ∠1 = 110° and ∠3 = 140°. Find ∠2.', template: '{0}°', blanks: [{ answer: 110 }],
      hint: 'The three add to 360°.', solution: ['360 − 110 − 140 = <b>110°</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Arrowhead: ∠APB = 90° and ∠A = 35°. Find ∠B.', template: '{0}°', blanks: [{ answer: 55 }],
      hint: '∠APB = ∠A + ∠B.', solution: ['<b>55°</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'A pencil-shaped path has 3 bends, and all 5 of its angles are equal. Find each angle.', template: '{0}°', blanks: [{ answer: 144 }],
      hint: '(3 + 1) × 180°.', solution: ['720 ÷ 5 = <b>144°</b>'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'A pipe runs between two parallel walls in a pencil shape. It meets the top wall at 125° (∠1) and bends at 95° (∠2). Find the angle where it meets the bottom wall (∠3).', template: '{0}°', blanks: [{ answer: 140 }],
      hint: '∠1 + ∠2 + ∠3 = 360°.', solution: ['360 − 125 − 95 = <b>140°</b>'] },
  ],
  adult: '<b>Syllabus link.</b> Uses MOE G3 Sec 1 facts about parallel lines (corresponding, alternate and co-interior angles). The named "models" are a handy way to organise these problems.',
};

// Light-beam figure: banks PQ (top) and MN (bottom); lamp B on PQ, lamp A on MN; beam angles in degrees.
function beams(aDeg, bDeg, label) {
  const y1 = 30, y2 = 170, Ax = 300, Bx = 150, L = 150, rad = d => d * Math.PI / 180;
  const ax = Ax + Math.cos(rad(aDeg)) * L, ay = y2 - Math.sin(rad(aDeg)) * L;
  const bx = Bx - Math.cos(rad(bDeg)) * L, by = y1 + Math.sin(rad(bDeg)) * L * (bDeg <= 180 ? 1 : -1);
  let g = `<rect x="0" y="0" width="460" height="${y1}" fill="#e3f1ff"/><rect x="0" y="${y2}" width="460" height="30" fill="#e3f1ff"/><rect x="0" y="${y1}" width="460" height="${y2 - y1}" fill="#d6ecf7"/>`;
  g += `<path d="M10 ${y1} H450 M10 ${y2} H450" stroke="${INK}" stroke-width="2.5"/>`;
  g += T(18, y1 - 8, 'P', { size: 15 }) + T(442, y1 - 8, 'Q', { size: 15 }) + T(18, y2 + 22, 'M', { size: 15 }) + T(442, y2 + 22, 'N', { size: 15 });
  g += `<path d="M${Ax} ${y2} L${ax.toFixed(1)} ${ay.toFixed(1)}" stroke="#f2a516" stroke-width="4" stroke-linecap="round"/><path d="M${Bx} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="#d6453a" stroke-width="4" stroke-linecap="round"/>`;
  g += `<circle cx="${Ax}" cy="${y2}" r="6" fill="#f2a516" stroke="${INK}" stroke-width="2"/><circle cx="${Bx}" cy="${y1}" r="6" fill="#d6453a" stroke="${INK}" stroke-width="2"/>`;
  g += T(Ax + 4, y2 + 22, 'A', { size: 15 }) + T(Bx, y1 - 8, 'B', { size: 15 }) + T(ax + 10, ay + 4, 'A′', { size: 14, fill: '#b07400' }) + T(bx - 12, by + 4, 'B′', { size: 14, fill: '#b02a20' });
  return svg('0 0 460 200', g, label, 'style="max-width:440px"');
}

const s1E5 = {
  id: 's1E5',
  title: 'Investigation: The Secret of the Light Beams',
  intro: 'At a light show over Marina Bay, two searchlights stand on opposite banks of a straight stretch of water. Their beams sweep back and forth. When do the beams run parallel? Can they ever cross at right angles?',
  skills: ['Angles that change with time', 'Parallel beams', 'Perpendicular beams'],
  beyond: 'Sec 1 enrichment',
  practiceTitle: 'Try It Yourself',
  lead: { text: '<b>The set-up.</b> The banks are straight and parallel: PQ ∥ MN. Lamp A on bank MN starts with its beam along AN and turns towards AM at <b>2° per second</b>; when it reaches AM it turns straight back. Lamp B on bank PQ starts with its beam along BP and turns towards BQ at <b>3° per second</b>, then back again. Lamp A starts <b>10 seconds</b> before lamp B. Let <i>t</i> be the number of seconds lamp B has been turning.' },
  types: [
    {
      label: 'Task 1', title: 'Angles that change with time', icon: '🔦', idea: 'Angle = speed × time',
      master: {
        prompt: 'Write ∠NAA′ and ∠PBB′ in terms of <i>t</i>, for the time before either lamp turns back.',
        art: () => beams(60, 60, 'Two parallel banks: PQ on top and MN below. Lamp B on the top bank shines beam BB′ down and to the left; lamp A on the bottom bank shines beam AA′ up and to the right. Here the two beams are parallel.'),
        steps: [
          { why: 'Lamp A has been turning for <i>t</i> + 10 seconds.', text: '∠NAA′ = 2(<i>t</i> + 10)°.' },
          { why: 'Lamp B has been turning for <i>t</i> seconds.', text: '∠PBB′ = 3<i>t</i>°.' },
          { why: 'When does each lamp first turn back (at 180°)?', text: 'B: 3<i>t</i> = 180 at <i>t</i> = 60. A: 2(<i>t</i> + 10) = 180 at <i>t</i> = 80.' },
          { why: 'After B turns back, its angle shrinks again.', text: 'For 60 &lt; <i>t</i> ≤ 120: ∠PBB′ = 180 − 3(<i>t</i> − 60) = (360 − 3<i>t</i>)°.' },
        ],
        tip: 'Always note the time range each formula is valid for.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'Lamp B has turned for 15 seconds. Find ∠NAA′.', template: '{0}°', blanks: [{ answer: 50 }],
          hint: 'Lamp A has turned for 25 seconds.', solution: ['2 × 25 = <b>50°</b>'] },
        { id: '1b', level: 1, type: 'blanks', prompt: 'Find ∠PBB′ when <i>t</i> = 70.', template: '{0}°', blanks: [{ answer: 150 }],
          hint: 'B is on its way back: 360 − 3<i>t</i>.', solution: ['360 − 210 = <b>150°</b>'] },
      ],
    },
    {
      label: 'Task 2', title: 'When are the beams parallel?', icon: '∥', idea: 'Parallel means equal alternate angles',
      master: {
        prompt: 'Find every time <i>t</i> before lamp A first reaches AM (so <i>t</i> ≤ 80) when the two beams are parallel.',
        steps: [
          { why: 'Because PQ ∥ MN, the beams are parallel exactly when ∠NAA′ = ∠PBB′ (alternate angles).', text: 'So we solve "angle of A = angle of B" on each time range.' },
          { why: '0 ≤ <i>t</i> ≤ 60 (B still going out).', text: '2(<i>t</i> + 10) = 3<i>t</i> gives <i>t</i> = 20. In range ✓' },
          { why: '60 &lt; <i>t</i> ≤ 80 (B on its way back).', text: '2(<i>t</i> + 10) = 360 − 3<i>t</i> gives 5<i>t</i> = 340, <i>t</i> = 68. In range ✓' },
          { why: 'Answer.', text: '<i>t</i> = <b>20 s or 68 s</b>.' },
        ],
        tip: 'Solve on each time range separately, then keep only the answers that land inside their own range.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'At the first parallel moment (<i>t</i> = 20), what is ∠NAA′?', template: '{0}°', blanks: [{ answer: 60 }],
          hint: '2(20 + 10).', solution: ['<b>60°</b> (and ∠PBB′ = 60° too).'] },
        { id: '2b', level: 2, type: 'proof', prompt: 'Explain why the beams AA′ and BB′ are parallel exactly when ∠NAA′ = ∠PBB′.',
          hint: 'Think of AB as a line crossing both pairs of lines.', solution: ['Draw the segment AB. It crosses the parallel banks, so ∠PBA = ∠NAB (alternate angles, PQ ∥ MN).', 'If ∠NAA′ = ∠PBB′, subtracting from these equal angles gives ∠A′AB = ∠B′BA. These are alternate angles for the beams and the line AB, so AA′ ∥ BB′.', 'Conversely, if AA′ ∥ BB′ then ∠A′AB = ∠B′BA, and adding back gives ∠NAA′ = ∠PBB′.'],
          checklist: ['I used a line crossing all four lines (such as AB).', 'I named the angle facts: alternate angles for PQ ∥ MN, and again for the beams.', 'I argued in both directions ("if parallel then equal" and "if equal then parallel").'] },
      ],
    },
    {
      label: 'Task 3', title: 'Can the beams be perpendicular?', icon: '⟂', idea: 'Test every range',
      master: {
        prompt: 'Before lamp A first reaches AM (<i>t</i> ≤ 80), are the beams ever perpendicular?',
        steps: [
          { why: 'The beams are perpendicular when the two angles differ by 90°.', text: '|∠NAA′ − ∠PBB′| = 90°.' },
          { why: '0 ≤ <i>t</i> ≤ 60.', text: '|2<i>t</i> + 20 − 3<i>t</i>| = |20 − <i>t</i>| is at most 40 here. Never 90.' },
          { why: '60 &lt; <i>t</i> ≤ 80.', text: '|5<i>t</i> − 340| = 90 gives <i>t</i> = 86 or 50, both outside the range.' },
          { why: 'Conclusion.', text: '<b>No</b>: before A first reaches AM the beams are never perpendicular.' },
        ],
        tip: 'A "no" answer still needs a reason that covers every case.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'Lamp B is replaced by a faster lamp turning at 4° per second (lamp A unchanged, still with a 10-second head start). When are the beams first parallel?', template: '<i>t</i> = {0} s', blanks: [{ answer: 10 }],
          hint: '2(<i>t</i> + 10) = 4<i>t</i>.', solution: ['<i>t</i> = 10, and B is still going out (it reaches BQ at <i>t</i> = 45) ✓'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'mcq', prompt: 'With the original lamps, what happens to ∠NAA′ − ∠PBB′ during the first 60 seconds?', options: ['It goes from 20° down to −40°', 'It stays at 20°', 'It grows from 20° to 80°', 'It is always 0'], answer: 0,
      hint: '2(<i>t</i> + 10) − 3<i>t</i> = 20 − <i>t</i>.', solution: ['20 − <i>t</i>: from 20 at <i>t</i> = 0 to −40 at <i>t</i> = 60.'] },
    { id: 'b', level: 3, exam: true, type: 'blanks', prompt: 'Now lamp B starts 10 seconds <b>before</b> lamp A (speeds 2°/s for A and 3°/s for B as before). Measuring time <i>s</i> from when lamp A starts, when are the beams first parallel?', template: '<i>s</i> = {0} s', blanks: [{ answer: 66 }],
      hint: '∠NAA′ = 2<i>s</i>. B reaches BQ at <i>s</i> = 50, then ∠PBB′ = 180 − 3(<i>s</i> + 10 − 60).', solution: ['While B goes out (<i>s</i> ≤ 50): 2<i>s</i> = 3(<i>s</i> + 10) has no positive solution.', 'B coming back: 2<i>s</i> = 330 − 3<i>s</i>, so <i>s</i> = <b>66</b> (and A is still going out, since it reaches AM at <i>s</i> = 90) ✓'] },
  ],
  adult: '<b>Sec 1 enrichment.</b> Combines parallel-line angle facts with linear equations and careful time ranges. The answers were checked by simulating the two lamps second by second.',
};

export default { s1M6, s1M7, s1E5 };
