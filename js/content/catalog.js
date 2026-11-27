// Course map. Topics run from foundations to harder material: Topic 1 is the first step, the numbers go up in order.
// Topic ids (t01...) never change: they key saved progress. Only the displayed order, topic numbers and unit numbers are set here.
// All questions, stories and art in this site are original.
export const PARTS = [
  { id: 'A', title: 'Foundations', blurb: 'Start here. Everyday number, shape and bar-model ideas that most P4 learners already know a little about.', color: '#0f9d94' },
  { id: 'B', title: 'Building Up', blurb: 'New ideas, explained step by step: logic puzzles, time, lengths, distance and counting.', color: '#ff6b5b' },
  { id: 'C', title: 'Challenge', blurb: 'Uses several ideas together. Take your time and try the hints.', color: '#7b61ff' },
];
export const UNITS = [
  { id: 1, part: 'A', title: "Calculation Power", icon: 'calc', color: '#4aa8ff',
    topics: [
      { id: 't06', n: 1, title: "Place Value Puzzles" },
      { id: 't05', n: 2, title: "Smart Multiplication with the Distributive Law" },
    ] },
  { id: 2, part: 'A', title: "Number Sense", icon: 'number', color: '#0f9d94',
    topics: [
      { id: 't03', n: 3, title: "Proper Fractions, Improper Fractions and Mixed Numbers" },
      { id: 'L1', n: 'Life', title: "Maths in Life: Spread the Risk", feature: true },
    ] },
  { id: 3, part: 'A', title: "Seeing Shapes", icon: 'geometry', color: '#7b61ff',
    topics: [
      { id: 't07', n: 4, title: "Cutting Up Shapes" },
      { id: 't08', n: 5, title: "Finding Angles Smartly" },
      { id: 'L2', n: 'Life', title: "Maths in Life: Beautiful Tessellations", feature: true },
    ] },
  { id: 4, part: 'A', title: "Draw a Model", icon: 'bar', color: '#0f9d94',
    topics: [
      { id: 't19', n: 6, title: "Number Patterns with a Common Difference" },
      { id: 't18', n: 7, title: "Matching Quantities" },
      { id: 't16', n: 8, title: "Average" },
      { id: 't17', n: 9, title: "Excess and Shortage" },
      { id: 'S2', n: 'Story', title: "Maths Story: Counting the NDP Contingent", feature: true },
    ] },
  { id: 5, part: 'A', title: "Work Backwards", icon: 'back', color: '#4aa8ff',
    topics: [
      { id: 't20', n: 10, title: "Working Backwards with Many Quantities" },
    ] },
  { id: 6, part: 'A', title: "Make a Supposition", icon: 'suppose', color: '#7b61ff',
    topics: [
      { id: 't21', n: 11, title: "Chickens and Rabbits" },
      { id: 't22', n: 12, title: "Trying Out Specific Numbers" },
      { id: 'S3', n: 'Story', title: "Maths Story: Two Numbers, One Place (#05-12)", feature: true },
    ] },
  { id: 7, part: 'B', title: "Decimals and Letters", icon: 'number', color: '#0f9d94',
    topics: [
      { id: 't04', n: 13, title: "Using Letters to Stand for Numbers" },
      { id: 't01', n: 14, title: "Decimals That Stop and Decimals That Go On" },
      { id: 't02', n: 15, title: "Comparing Recurring Decimals" },
    ] },
  { id: 8, part: 'B', title: "Logical Thinking", icon: 'logic', color: '#f2a516',
    topics: [
      { id: 't09', n: 16, title: "Planning Time Wisely" },
      { id: 't10', n: 17, title: "Choosing the Best Meeting Point" },
      { id: 't11', n: 18, title: "Detective Logic Games" },
      { id: 't12', n: 19, title: "Multiplication Digit Puzzles" },
      { id: 't13', n: 20, title: "Division Digit Puzzles" },
      { id: 'S1', n: 'Story', title: "Maths Story: The Sports Day Relay Plan", feature: true },
    ] },
  { id: 9, part: 'B', title: "Maths Modelling", icon: 'model', color: '#ff6b5b',
    topics: [
      { id: 't14', n: 21, title: "Boats Going Upstream and Downstream" },
      { id: 't15', n: 22, title: "Trains Crossing Bridges" },
    ] },
  { id: 10, part: 'B', title: "Addition Principle", icon: 'add', color: '#3dbb6b',
    topics: [
      { id: 't23', n: 23, title: "Page Number Problems" },
    ] },
  { id: 11, part: 'B', title: "Multiplication Principle", icon: 'mult', color: '#f2a516',
    topics: [
      { id: 't24', n: 24, title: "Lining Up with Special Conditions" },
    ] },
  { id: 12, part: 'C', title: "Overlapping Groups", icon: 'venn', color: '#ff6b5b',
    topics: [
      { id: 't25', n: 25, title: "Three-Circle Venn Problems" },
    ] },
  { id: 13, part: 'C', title: "Think About the Worst Case", icon: 'pigeon', color: '#0f9d94',
    topics: [
      { id: 't26', n: 26, title: "The Pigeonhole Principle" },
    ] },
  { id: 14, part: 'C', title: "Challenge Zone", icon: 'star', color: '#7b61ff',
    topics: [
      { id: 'CZ', n: '★', title: "Mixed Challenge Problems", feature: true },
    ] },
];
