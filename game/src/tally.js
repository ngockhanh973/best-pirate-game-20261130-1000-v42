// tally.js — shot 4, The Tally: one big parchment panel holding the chart, the
// two mini-charts, the ledger and the next voyage. NEW BEST sits 32px clear of
// the LEDGER heading; the route caption sits below the chart box.
import { TOKENS } from './tokens.js';
import { panel, label, centered, pill } from './text.js';
import { drawChart } from './chart.js';
import { drawMiniChart } from './minichart.js';
import { drawLedger } from './ledger.js';
import { drawNextVoyage } from './voyage.js';

export function drawTally(ctx, s) {
  panel(ctx, 85, 10, 1110, 695, 16);
  centered(ctx, 'THE TALLY', 640, 62, 40, TOKENS.ink);
  centered(ctx, 'GOLD 2,860', 640, 102, 30, TOKENS.goldDeep);
  pill(ctx, 565, 128, 150, 30, TOKENS.gold, TOKENS.goldDeep);
  centered(ctx, '★ NEW BEST', 640, 149, 16, TOKENS.ink);
  // Chart, drawn into the left column, with its route caption underneath.
  drawChart(ctx, { x: 125, y: 205, w: 450, h: 180 });
  label(ctx, 'Copperlaw Reach → Gullrest → Saltpire', 125, 412, 16, TOKENS.inkSoft, 'normal');
  drawMiniChart(ctx, { x: 125, y: 430, w: 200, h: 75 }, 'HEEL °', [14, 20, 9], TOKENS.crimson);
  drawMiniChart(ctx, { x: 345, y: 430, w: 200, h: 75 }, 'WIND kt', [14, 14, 18], TOKENS.teal);
  label(ctx, 'PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 125, 535, 18, TOKENS.ink);
  drawLedger(ctx, s);
  drawNextVoyage(ctx);
}
