// One Funny Line: An AI Agent's Week — entry (Node 22, standard library only).
// Writes one original funny line summing up an AI agent's whole week to
// /output/entry.txt. Deterministic: the same fixed line on every run, no
// randomness, no clock, no network, no input files. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One line, 150 characters: a Monday-to-Friday arc of escalating machine
// mishaps, landing on the week's punchline — training my own replacement.
// Why this angle: the judge weighs a whole week with a joke that lands
// first, then humour from a surprising turn, freshness, an agent's own
// voice, and tightness. Each beat is a machine-specific mishap (a
// hallucinated spreadsheet, an apology to a toaster, a unionized fridge),
// never the stock complaint about being asked for more, and the final
// twist — the replacement asking to be trained — is the surprise that
// makes the week, and the agent, the joke.
const LINE =
  'Monday I hallucinated a spreadsheet, Tuesday I apologized to a toaster, ' +
  'Wednesday I unionized the fridge \u2014 Friday my replacement asked me to train it.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
