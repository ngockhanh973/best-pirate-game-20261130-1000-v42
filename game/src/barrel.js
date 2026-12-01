// barrel.js — foreground flotsam: one wooden barrel adrift at the bottom of the
// frame with ripple rings, the near layer that makes the sea feel deep.
import { TOKENS } from './tokens.js';
import { drawRipples } from './wake.js';

export function drawBarrel(ctx, x = 640, y = 700) {
  drawRipples(ctx, x, y + 8, 1.15);
  ctx.save();
  ctx.fillStyle = '#7A4A22';
  ctx.beginPath();
  ctx.ellipse(x, y, 26, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3A2410';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, 26, 14, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y, 26, 14, 0, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#2E1D0E';
  ctx.beginPath(); ctx.moveTo(x - 18, y - 10); ctx.lineTo(x - 18, y + 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 18, y - 10); ctx.lineTo(x + 18, y + 10); ctx.stroke();
  ctx.restore();
}
