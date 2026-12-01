// Thinking habits: a small, fixed vocabulary used across Primary 1 to 6.
// Every P1–P6 topic is tagged with one or two habits. The tag comes from the unit the topic sits in
// (the workbooks name their units after ways of thinking: Draw a Diagram, Work Backwards, ...),
// with a few topic-level changes where a page clearly uses another habit.
// The server reads these tags from server/manifest.json (written by tools/make_manifest.mjs).
import { ALL_TOPICS } from './courses.js';

export const HABITS = {
  pattern:   { name: 'Spot the pattern', kid: 'I look for what repeats or grows, then use the rule.' },
  diagram:   { name: 'Draw it out', kid: 'I draw a model, a line or a picture to see the problem.' },
  backwards: { name: 'Work backwards', kid: 'I start from the end and undo each step.' },
  cases:     { name: 'List every case', kid: 'I count or list in order so I miss nothing and count nothing twice.' },
  suppose:   { name: 'Suppose and adjust', kid: 'I try a value, see how far off it is, then adjust.' },
  reshape:   { name: 'See it another way', kid: 'I regroup numbers or move parts of shapes to make it easier.' },
  unknown:   { name: 'Name the unknown', kid: 'I give the unknown a letter or a box and write what I know.' },
  reason:    { name: 'Reason step by step', kid: 'I use clues and rules, one sure step at a time.' },
  extremes:  { name: 'Think about the extremes', kid: 'I ask what happens in the worst or the biggest case.' },
  model:     { name: 'Model real life', kid: 'I turn a real situation, like trains or work, into maths.' },
};

// Unit titles (as in each level's catalog) → habit
const BY_UNIT = {
  'Number Sense': 'reshape', 'Sense of Size': 'model', 'Symbol Sense': 'reason', 'Calculation Power': 'reshape',
  'Shape Sense': 'reshape', 'Seeing Shapes': 'reshape', 'Logical Thinking': 'reason', 'Maths Modelling': 'model',
  'Draw a Diagram': 'diagram', 'Draw a Model': 'diagram', 'Work Backwards': 'backwards', 'Adding Up Cases': 'cases',
  'Multiplying Choices': 'cases', 'Addition Principle': 'cases', 'Multiplication Principle': 'cases',
  'Overlapping Groups': 'cases', 'Make a Supposition': 'suppose', 'Decimals and Letters': 'unknown',
  'Use an Equation': 'unknown', 'Let a Part Be Unknown': 'unknown', 'Think About the Worst Case': 'extremes',
  'Think About the Extremes': 'extremes', 'Challenge Zone': 'reason',
};

// Topic-level changes: the page's main habit differs from its unit's, or it clearly uses two.
const BY_TOPIC = {
  p1t16: ['pattern'], p1t17: ['pattern'], p1t19: ['cases'], p1t20: ['cases'], p1t21: ['cases'], p1L4: ['cases'],
  p2t14: ['reason', 'cases'], p2t15: ['pattern'], p2t17: ['model', 'pattern'], p2t18: ['model', 'pattern'],
  p2t19: ['model', 'pattern'], p2L5: ['pattern'], p2S3: ['reason'], p2L4: ['reason', 'suppose'],
  p3t12: ['pattern'], p3t13: ['pattern'], p3t20: ['pattern', 'diagram'], p3t21: ['diagram', 'pattern'],
  p3S2: ['reason'], p3L1: ['pattern'], p3S1: ['pattern'],
  t19: ['pattern', 'diagram'], t22: ['suppose'], t09: ['reason', 'model'], t10: ['reason', 'model'],
  p5t02: ['reshape', 'reason'], p5t06: ['reason'], p5t08: ['reason'], p5t14: ['pattern'], p5S1: ['pattern', 'cases'],
  p5t22: ['cases'], p5t23: ['cases'], p5t18: ['suppose', 'model'], p5t19: ['suppose', 'model'],
  p6t04: ['backwards', 'unknown'], p6t05: ['reason'], p6t06: ['pattern'], p6t13: ['cases'], p6t14: ['cases'],
  p6L2: ['cases'], p6S3: ['pattern'], p6t19: ['unknown', 'diagram'],
};

export const TOPIC_HABITS = Object.fromEntries(ALL_TOPICS.filter(t => t.track === 'pri').map(t => {
  const unitName = t.unit.title || t.unit.name;
  const h = BY_TOPIC[t.id] || (BY_UNIT[unitName] ? [BY_UNIT[unitName]] : null);
  if (!h) throw new Error(`no thinking habit for ${t.id} (unit "${unitName}")`);
  return [t.id, h];
}));
