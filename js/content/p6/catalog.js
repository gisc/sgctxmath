// Primary 6 course map. The topic list follows the structure of the source workbook (topics only);
// all questions, stories and art in this site are original and set in Singapore.
// Topic ids carry a "p6" prefix so they never clash with P4 or P5 topics (progress is stored by id).
// Topics are sequenced progressively (Foundations, Building Up, Challenge) and numbered in that order.
export const PARTS = [
  { id: "A", title: "Foundations", blurb: "Start here. Everyday ideas that most learners at this level already know a little about.", color: "#0f9d94" },
  { id: "B", title: "Building Up", blurb: "New ideas, explained step by step. Use the hints when you need them.", color: "#ff6b5b" },
  { id: "C", title: "Challenge", blurb: "Uses several ideas together. Take your time and try the hints.", color: "#7b61ff" },
];
export const UNITS = [
  { id: 1, part: "A", title: "Number Sense", icon: "number", color: "#0f9d94",
    topics: [
      { id: "p6t01", n: 1, title: "Numbers Below Zero" },
      { id: "p6S1", n: "Story", title: "Maths Story: The Quiz Bee Scoreboard", feature: true },
    ] },
  { id: 2, part: "B", title: "Calculation Power", icon: "calc", color: "#4aa8ff",
    topics: [
      { id: "p6t02", n: 2, title: "Fraction Shortcuts" },
      { id: "p6t03", n: 3, title: "Recurring Decimals to Fractions" },
      { id: "p6t04", n: 4, title: "New Operations: Work Backwards" },
      { id: "p6t05", n: 5, title: "Simple Inequalities" },
      { id: "p6t06", n: 6, title: "Powers" },
      { id: "p6S2", n: "Story", title: "Maths Story: The Knotted Rope at the Community Garden", feature: true },
    ] },
  { id: 3, part: "B", title: "Seeing Shapes", icon: "geometry", color: "#7b61ff",
    topics: [
      { id: "p6t07", n: 7, title: "Clever Circle Perimeters I" },
      { id: "p6t08", n: 8, title: "Clever Circle Perimeters II" },
      { id: "p6t09", n: 9, title: "Clever Circle Areas I" },
      { id: "p6t11", n: 10, title: "Surface Area of Cylinders and Cones" },
      { id: "p6t12", n: 11, title: "Volume of Cylinders and Cones" },
      { id: "p6t10", n: 12, title: "Clever Circle Areas II" },
      { id: "p6L1", n: "Life", title: "Maths in Life: Sprinklers on the Rooftop Farm", feature: true },
    ] },
  { id: 4, part: "B", title: "Maths Modelling", icon: "model", color: "#ff6b5b",
    topics: [
      { id: "p6t15", n: 13, title: "Clock Hands on the Move" },
      { id: "p6t16", n: 14, title: "Work Done Separately, Think Together" },
      { id: "p6t17", n: 15, title: "Work Done Together, Think Separately" },
      { id: "p6t18", n: 16, title: "Work Problems with Ratios" },
      { id: "p6S3", n: "Story", title: "Maths Story: The Golden Rectangle Poster", feature: true },
    ] },
  { id: 5, part: "B", title: "Let a Part Be Unknown", icon: "suppose", color: "#0f9d94",
    topics: [
      { id: "p6t19", n: 17, title: "Give the Repeated Part a Name" },
      { id: "p6L3", n: "Life", title: "Maths in Life: One Big Pizza or Two Small Ones?", feature: true },
    ] },
  { id: 6, part: "B", title: "Use an Equation", icon: "bar", color: "#4aa8ff",
    topics: [
      { id: "p6t20", n: 18, title: "Fraction and Percentage Word Problems" },
      { id: "p6L4", n: "Life", title: "Maths in Life: Measuring Volume with Water", feature: true },
    ] },
  { id: 7, part: "C", title: "Logical Thinking", icon: "logic", color: "#f2a516",
    topics: [
      { id: "p6t13", n: 19, title: "Arrangements" },
      { id: "p6t14", n: 20, title: "Choosing Groups" },
      { id: "p6L2", n: "Life", title: "Maths in Life: Seats at the Reunion Dinner", feature: true },
    ] },
  { id: 8, part: "C", title: "Think About the Extremes", icon: "pigeon", color: "#3dbb6b",
    topics: [
      { id: "p6t21", n: 21, title: "Biggest and Smallest" },
    ] },
  { id: 9, part: "C", title: "Challenge Zone", icon: "star", color: "#7b61ff",
    topics: [
      { id: "p6CZ", n: "★", title: "Mixed Challenge Problems", feature: true },
    ] },
];
