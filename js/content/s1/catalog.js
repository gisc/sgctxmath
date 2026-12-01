// Secondary 1 course map. The order follows the source workbook's contents (topics only);
// every question, story and picture here is original and set in Singapore.
// Ids carry an "s1" prefix. Pages: s1tNN topics, s1MN method pages, s1EN investigations, s1CZ challenge set.
export const PARTS = [
  { id: 'C1', tag: 'Chapter 1', title: 'Real Numbers', blurb: 'The number line, comparing and calculating with rational numbers, absolute value, new definitions, number bases, and square and cube roots.', color: '#4b4fc9' },
  { id: 'C2', tag: 'Chapter 2', title: 'Algebraic Expressions', blurb: 'Treat a whole expression as one thing, spot "missing terms", and find patterns in numbers and figures.', color: '#0f9d94' },
  { id: 'C3', tag: 'Chapter 3', title: 'Linear Equations and Simultaneous Equations', blurb: 'Solve equations, handle letters standing for unknown constants, and model real problems.', color: '#ff6b5b' },
  { id: 'C4', tag: 'Chapter 4', title: 'Linear Inequalities', blurb: 'Inequalities with unknown constants, and choosing the best plan.', color: '#f2a516' },
  { id: 'C5', tag: 'Chapter 5', title: 'Geometry Basics and Parallel Lines', blurb: 'Cube nets, segments, angles, and angles between parallel lines.', color: '#7b61ff' },
  { id: 'C6', tag: 'Chapter 6', title: 'The Cartesian Plane', blurb: 'Patterns of moving points, new kinds of points, and areas on a grid.', color: '#3dbb6b' },
  { id: 'CZ', tag: 'Challenge', title: 'Challenge Space', blurb: 'Hard problems to stretch you, including proofs you check yourself.', color: '#23304a' },
];
export const UNITS = [
  { id: 1, part: 'C1', kicker: 'Chapter 1', title: 'Question Types', chapter: 'Real Numbers', icon: 'number', color: '#4b4fc9',
    topics: [
      { id: 's1t01', n: 1, title: 'The Number Line' },
      { id: 's1t02', n: 2, title: 'Comparing Rational Numbers' },
      { id: 's1t03', n: 3, title: 'Clever Calculation' },
      { id: 's1t04', n: 4, title: 'Using Absolute Value' },
      { id: 's1t05', n: 5, title: 'New Definitions' },
      { id: 's1t06', n: 6, title: 'Maths in Information' },
      { id: 's1t07', n: 7, title: 'Square Roots and Cube Roots' },
    ] },
  { id: 2, part: 'C1', kicker: 'Chapter 1', title: 'Methods and Investigations', chapter: 'Real Numbers', icon: 'calc', color: '#6a5acd',
    topics: [
      { id: 's1M1', n: 'Method', title: 'Method: Zero Points for Absolute Values', feature: true },
      { id: 's1E1', n: 'Explore', title: 'Investigation: Fold a Sheet of Paper to the Moon?', feature: true },
      { id: 's1E2', n: 'Explore', title: 'Investigation: The Best Spot for a Parcel Locker', feature: true },
    ] },
  { id: 3, part: 'C2', kicker: 'Chapter 2', title: 'Question Types', chapter: 'Algebraic Expressions', icon: 'calc', color: '#0f9d94',
    topics: [
      { id: 's1t08', n: 8, title: 'Adding and Subtracting Expressions' },
      { id: 's1t09', n: 9, title: 'Finding Patterns' },
    ] },
  { id: 4, part: 'C3', kicker: 'Chapter 3', title: 'Question Types', chapter: 'Linear Equations', icon: 'calc', color: '#ff6b5b',
    topics: [
      { id: 's1t10', n: 10, title: 'Solving Linear Equations' },
      { id: 's1t11', n: 11, title: 'Equations with Unknown Constants' },
      { id: 's1t12', n: 12, title: 'New Definitions with Equations' },
      { id: 's1t13', n: 13, title: 'Linear Equations in Real Life' },
      { id: 's1t14', n: 14, title: 'Solving Simultaneous Equations' },
      { id: 's1t15', n: 15, title: 'Simultaneous Equations with Unknown Constants' },
      { id: 's1t16', n: 16, title: 'Simultaneous Equations in Real Life' },
    ] },
  { id: 5, part: 'C3', kicker: 'Chapter 3', title: 'Methods and Investigations', chapter: 'Linear Equations', icon: 'calc', color: '#e0564a',
    topics: [
      { id: 's1M2', n: 'Method', title: 'Method: Matching Coefficients', feature: true },
      { id: 's1M3', n: 'Method', title: 'Method: Substitute a Whole Expression', feature: true },
      { id: 's1M4', n: 'Method', title: 'Method: Moving Points on a Number Line', feature: true },
      { id: 's1E3', n: 'Explore', title: 'Investigation: Solving with Determinants', feature: true },
      { id: 's1E4', n: 'Explore', title: 'Investigation: The Hundred Chickens Problem', feature: true },
    ] },
  { id: 6, part: 'C4', kicker: 'Chapter 4', title: 'Question Types and Method', chapter: 'Linear Inequalities', icon: 'calc', color: '#f2a516',
    topics: [
      { id: 's1t17', n: 17, title: 'Inequalities with Unknown Constants' },
      { id: 's1t18', n: 18, title: 'Inequalities in Real Life' },
      { id: 's1M5', n: 'Method', title: 'Method: Bounding a Sum', feature: true },
    ] },
  { id: 7, part: 'C5', kicker: 'Chapter 5', title: 'Question Types', chapter: 'Geometry Basics', icon: 'geometry', color: '#7b61ff',
    topics: [
      { id: 's1t19', n: 19, title: 'Cube Nets' },
      { id: 's1t20', n: 20, title: 'Working with Line Segments' },
      { id: 's1t21', n: 21, title: 'Working with Angles' },
    ] },
  { id: 8, part: 'C5', kicker: 'Chapter 5', title: 'Methods and Investigation', chapter: 'Geometry Basics', icon: 'geometry', color: '#9a6cff',
    topics: [
      { id: 's1M6', n: 'Method', title: 'Method: Euler\'s Formula', feature: true },
      { id: 's1M7', n: 'Method', title: 'Method: Bent Lines Between Parallel Lines', feature: true },
      { id: 's1E5', n: 'Explore', title: 'Investigation: The Secret of the Light Beams', feature: true },
    ] },
  { id: 9, part: 'C6', kicker: 'Chapter 6', title: 'Question Types', chapter: 'The Cartesian Plane', icon: 'geometry', color: '#3dbb6b',
    topics: [
      { id: 's1t22', n: 22, title: 'Patterns on the Coordinate Plane' },
      { id: 's1t23', n: 23, title: 'New Kinds of Points' },
      { id: 's1t24', n: 24, title: 'Areas on the Coordinate Plane' },
    ] },
  { id: 10, part: 'CZ', kicker: 'Challenge', title: 'Challenge Space', chapter: 'Challenge', icon: 'star', color: '#23304a',
    topics: [
      { id: 's1CZ', n: 'Challenge', title: 'Challenge Space', feature: true },
    ] },
];
