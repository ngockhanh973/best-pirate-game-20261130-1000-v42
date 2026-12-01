// ledger.js — the tally ledger. Every row is arithmetic from the canon constants,
// so the final gold adds up in public: 1240 − 180 + 1400 + 640 − 240 = 2860.
import { TOKENS } from './tokens.js';
import { label } from './text.js';
import { CANON, fmtGold } from './state.js';

const ROWS = [
  ['START GOLD', CANON.startGold, ''],
  ['PORT: CACAO', -CANON.cacaoPrice, ''],
  ['PRIZE', 100 * CANON.prizePerHull, '+'],
  [`CARGO SOLD ${CANON.cargoCrates} crates`, CANON.cargoCrates * CANON.cargoPerCrate + CANON.salvageCrates * CANON.salvagePerCrate, '+'],
  [`CREW WAGES ${CANON.crewHands} hands`, -CANON.crewHands * CANON.wagePerHand, ''],
];

export function drawLedger(ctx, s) {
  const x = 625, vx = 1120;
  label(ctx, 'LEDGER', x, 208, 22, TOKENS.ink);
  ROWS.forEach(([name, amount, sign], i) => {
    const y = 244 + i * 44;
    label(ctx, name, x, y, 19, TOKENS.ink);
    const shown = amount < 0 ? `−${fmtGold(-amount)}` : `${sign === '+' ? '+' : ''}${fmtGold(amount)}`;
    label(ctx, shown, vx, y, 19, TOKENS.ink, 'bold', undefined, 'right');
  });
  ctx.save();
  ctx.strokeStyle = TOKENS.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x, 452); ctx.lineTo(vx, 452); ctx.stroke();
  ctx.restore();
  label(ctx, 'FINAL GOLD', x, 498, 26, TOKENS.ink);
  label(ctx, fmtGold(s.gold), vx, 498, 26, TOKENS.ink, 'bold', undefined, 'right');
  label(ctx, 'HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', x, 544, 17, TOKENS.ink, 'normal');
}
