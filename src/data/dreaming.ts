/**
 * The numbers behind Part 2 (the night job), in one place so every figure agrees with the text.
 * They come from a one-day, one-night run of our lab model with all three phases, and the names
 * and fingerprints are what OpenClaw 15e5f75 computes for the example note.
 */

export const NOTE_FILE = 'memory/2026-11-21.md';
export const NOTE_LINES = [
  '## Tooling',
  '- Sam uses pnpm instead of npm.',
  '- Sam prefers TypeScript for new projects.',
  '- Sam maintains a research diary on agent memory.',
];

export const CHUNK_CARD = `memory:${NOTE_FILE}:1:4`;
export const QUESTION_FP = 'c7d78de309ec';
export const CHUNK_FP = 'e8da85ded994';

export const FACTS = [
  { text: 'Tooling: Sam uses pnpm instead of npm.', fp: '15d81bfe570b', short: 'pnpm' },
  { text: 'Tooling: Sam prefers TypeScript for new projects.', fp: '100e35a4f522', short: 'TypeScript' },
  { text: 'Tooling: Sam maintains a research diary on agent memory.', fp: '922e6f678c81', short: 'research diary' },
];

export const PASS_SCORE = 0.75;

/** Deep's score for the chunk card tonight. `max` is the most that part can add. */
export const SCORE_PARTS = [
  { key: 'match', name: 'match strength', max: 0.3, value: 0.255, say: 'How well the searches matched. Our three searches matched strongly, so this part is near its top.' },
  { key: 'often', name: 'how often', max: 0.24, value: 0.139, say: 'How many marks the card has. Three is enough to pass the rules, but far from the top of this part.' },
  { key: 'questions', name: 'different questions', max: 0.15, value: 0.09, say: 'How many different questions found the card. Three different questions, so a good share.' },
  { key: 'recent', name: 'how recent', max: 0.15, value: 0.147, say: 'How recently the card was used. It was used today, so this part is almost full.' },
  { key: 'days', name: 'days used', max: 0.1, value: 0.02, say: 'On how many different days the card was used. Only one day so far, so this part is small.' },
  { key: 'topics', name: 'topics', max: 0.06, value: 0.06, say: 'How many topics the card touches. The chunk holds three facts, so it touches plenty.' },
] as const;

export const SCORE_TICKS = [
  { key: 'light', name: 'Light tick', max: 0.06, value: 0.021, say: 'Light used the card in the last 2 days, so it gave it a tick.' },
  { key: 'rem', name: 'REM tick', max: 0.09, value: 0.032, say: 'REM was sure about the card, so it gave it a tick.' },
] as const;

/** Totals from the lab run. The parts above are rounded, so they can be off by 0.001 when added up. */
export const SCORE_SIX = 0.71;
export const SCORE_TOTAL = 0.764;
export const SCORE_NO_REM = 0.731;
export const FACT_SCORE_RANGE = '0.47 to 0.51';
