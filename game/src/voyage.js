// voyage.js — the next voyage: three named headings for the next run, picked
// from the tally screen with keys 1-3.
import { TOKENS } from './tokens.js';
import { label } from './text.js';

export const NEXT_VOYAGES = [
  '1 · SAIL NORTH — ICE & IVORY',
  '2 · SAIL EAST — SPICE & STORM',
  '3 · SAIL SOUTH — WRECK & GOLD',
];

export function drawNextVoyage(ctx) {
  const x = 625;
  label(ctx, 'NEXT VOYAGE — PICK 1 OF 3', x, 588, 20, TOKENS.ink);
  NEXT_VOYAGES.forEach((line, i) => label(ctx, line, x, 624 + i * 30, 17, TOKENS.ink, 'normal'));
}
