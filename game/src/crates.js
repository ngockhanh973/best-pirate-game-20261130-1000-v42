// crates.js — the six dumped crates in a row on the water, and the "−29 ×2" pill
// that prices the broadside that followed the dump.
import { TOKENS } from './tokens.js';
import { pill, centered } from './text.js';

export function drawCrates(ctx) {
  for (let i = 0; i < 6; i++) {
    const x = 200 + i * 48, y = 664;
    ctx.save();
    ctx.fillStyle = '#7A4A22';
    ctx.fillRect(x, y, 34, 30);
    ctx.strokeStyle = '#3A2410';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, 32, 28);
    ctx.beginPath();
    ctx.moveTo(x + 3, y + 3); ctx.lineTo(x + 31, y + 27);
    ctx.moveTo(x + 31, y + 3); ctx.lineTo(x + 3, y + 27);
    ctx.stroke();
    ctx.restore();
  }
  pill(ctx, 600, 660, 104, 32, TOKENS.parchment);
  centered(ctx, '−29 ×2', 652, 682, 16, TOKENS.ink);
}
