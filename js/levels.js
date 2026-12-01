// Challenge level and prerequisites for each topic. These are this site's own labels:
//   core      builds directly on ideas most P4 learners already use
//   stretch   a new idea, introduced step by step
//   challenge needs several ideas together and some patience
// They describe difficulty, not a syllabus. Only a learner trying the topic can confirm the fit.
export const DIFFICULTY = {
  core: { label: 'Core', blurb: 'Builds on ideas you already know.' },
  stretch: { label: 'Stretch', blurb: 'A new idea, explained step by step.' },
  challenge: { label: 'Challenge', blurb: 'Uses several ideas together. Take your time.' },
};
import { MORE_INFO } from './content/info.js';
export const TOPIC_INFO = {
  t01: { level: 'stretch', needs: 'Dividing whole numbers, decimals to 3 places' },
  t02: { level: 'stretch', needs: 'Comparing decimals, Topic 14' },
  t03: { level: 'core', needs: 'Fractions of a whole, equivalent fractions' },
  t04: { level: 'stretch', needs: 'Number patterns, the four operations' },
  L1: { level: 'core', needs: 'Multiplying and dividing whole numbers' },
  t05: { level: 'core', needs: 'Multiplying 2- and 3-digit numbers' },
  t06: { level: 'core', needs: 'Place value up to 100 000' },
  t07: { level: 'core', needs: 'Area of rectangles and squares' },
  t08: { level: 'stretch', needs: 'Measuring angles, right angles' },
  L2: { level: 'stretch', needs: 'Angles, Topic 5' },
  t09: { level: 'stretch', needs: 'Time in hours and minutes' },
  t10: { level: 'stretch', needs: 'Adding and subtracting lengths' },
  t11: { level: 'stretch', needs: 'Careful listing of cases' },
  t12: { level: 'stretch', needs: 'Multiplication, place value (Topic 1)' },
  t13: { level: 'stretch', needs: 'Long division with remainders, Topic 19' },
  S1: { level: 'stretch', needs: 'Comparing numbers, logical thinking' },
  t14: { level: 'stretch', needs: 'Adding, subtracting, multiplying, dividing whole numbers' },
  t15: { level: 'stretch', needs: 'Topic 21, distance and time' },
  t16: { level: 'stretch', needs: 'Bar models, equal sharing' },
  t17: { level: 'stretch', needs: 'Multiplication and division, bar models' },
  t18: { level: 'core', needs: 'Money, bar models, comparing quantities' },
  t19: { level: 'core', needs: 'Number patterns' },
  S2: { level: 'stretch', needs: 'Remainders, multiples' },
  t20: { level: 'core', needs: 'Bar models, the four operations' },
  t21: { level: 'core', needs: 'The four operations, money' },
  t22: { level: 'core', needs: 'Multiples, fractions of a quantity' },
  S3: { level: 'core', needs: 'Place value, two-digit numbers' },
  t23: { level: 'stretch', needs: 'Place value, counting digits' },
  t24: { level: 'stretch', needs: 'Systematic lists, multiplication' },
  t25: { level: 'challenge', needs: 'Counting carefully, Venn diagrams are explained inside' },
  t26: { level: 'challenge', needs: 'Division with remainders' },
  CZ: { level: 'challenge', needs: 'Units 1 to 12' },
  ...MORE_INFO,
};
// Everyone starts at the first topic in the list.
export const START_HERE = ['t06'];
