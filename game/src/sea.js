// sea.js — the middle layer: deep teal water with a faint chart grid, slow swell
// ellipses, and a darker band low down that grounds the foreground.
import { TOKENS, HORIZON_Y } from './tokens.js';

export function drawSea(ctx) {
  const g = ctx.createLinearGradient(0, HORIZON_Y, 0, 800);
  g.addColorStop(0, TOKENS.seaMid);
  g.addColorStop(0.55, TOKENS.seaDeep);
  g.addColorStop(1, '#0A2029');
  ctx.fillStyle = g;
  ctx.fillRect(0, HORIZON_Y, 1280, 800 - HORIZON_Y);
  ctx.strokeStyle = 'rgba(27,69,82,0.55)';
  ctx.lineWidth = 1;
  for (let x = 40; x < 1280; x += 80) {
    ctx.beginPath(); ctx.moveTo(x, HORIZON_Y); ctx.lineTo(x, 800); ctx.stroke();
  }
  for (let y = 170; y < 800; y += 78) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  // Slow swell: wide flat ellipses, barely lighter than the water.
  ctx.fillStyle = 'rgba(46,139,139,0.10)';
  for (const [x, y, rx] of [[240, 700, 150], [700, 735, 170], [1080, 705, 150], [480, 180, 120], [980, 250, 130]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
