// depth.js — depth in three bands, the canvas-design rule for every shot:
// far (sky, moon, horizon glow), mid (sea, islands, rings, enemy sail),
// near (the LANTERNDUSK herself, barrels, crates). This file draws the far
// silhouettes: two ghost sails on the horizon and a low dark headland.
import { TOKENS, HORIZON_Y } from './tokens.js';

export function drawFarLayer(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(10,32,41,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, HORIZON_Y);
  ctx.lineTo(0, HORIZON_Y + 26);
  ctx.lineTo(180, HORIZON_Y + 26);
  ctx.lineTo(240, HORIZON_Y + 8);
  ctx.lineTo(320, HORIZON_Y + 26);
  ctx.lineTo(1280, HORIZON_Y + 26);
  ctx.lineTo(1280, HORIZON_Y);
  ctx.closePath();
  ctx.fill();
  // Two ghost sails far off, barely there.
  ctx.fillStyle = 'rgba(245,233,200,0.16)';
  for (const [x, y, s] of [[1120, 96, 1], [180, 100, 0.8]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 14 * s, y + 26 * s);
    ctx.lineTo(x - 14 * s, y + 26 * s);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
