// sky.js — the far layer: violet night sky, a scatter of stars, one big moon with
// craters, and a thin ember-gold horizon line where sky meets sea.
import { TOKENS, HORIZON_Y } from './tokens.js';

const STARS = [
  [40, 30, 1.6], [120, 55, 1.2], [200, 22, 1.8], [300, 48, 1.1], [380, 18, 1.5],
  [470, 32, 1.2], [660, 24, 1.7], [760, 52, 1.2], [840, 20, 1.5], [920, 44, 1.1],
  [1010, 28, 1.8], [1100, 58, 1.2], [1180, 26, 1.6], [1240, 50, 1.1], [160, 70, 1.0],
  [540, 70, 1.0], [700, 70, 1.3], [980, 70, 1.0], [60, 78, 1.0], [1150, 76, 1.3],
];

export function drawSky(ctx, moonX = 545, moonY = 56) {
  const g = ctx.createLinearGradient(0, 0, 0, HORIZON_Y);
  g.addColorStop(0, TOKENS.skyTop);
  g.addColorStop(1, TOKENS.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, HORIZON_Y);
  ctx.fillStyle = 'rgba(255,244,214,0.9)';
  for (const [x, y, r] of STARS) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  drawMoon(ctx, moonX, moonY);
  ctx.fillStyle = TOKENS.ember;
  ctx.fillRect(0, HORIZON_Y - 1, 1280, 2);
}

function drawMoon(ctx, x, y) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, 20, x, y, 90);
  glow.addColorStop(0, 'rgba(245,233,200,0.55)');
  glow.addColorStop(1, 'rgba(245,233,200,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 90, y - 90, 180, 180);
  ctx.fillStyle = '#F5E9C8';
  ctx.beginPath();
  ctx.arc(x, y, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#D9C69A';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#DCCB9E';
  for (const [dx, dy, r] of [[-14, -10, 7], [12, -16, 5], [16, 12, 8], [-6, 16, 5], [-20, 8, 4]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
