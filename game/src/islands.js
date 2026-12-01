// islands.js — the two charted islands: pale sand ellipses with three dark dots
// each. MARROW CAY's label sits 41px below the shot-3 BEFORE pill, on purpose.
import { TOKENS } from './tokens.js';
import { label } from './text.js';

export function drawIslands(ctx) {
  ctx.save();
  ctx.fillStyle = TOKENS.parchment;
  ctx.strokeStyle = TOKENS.goldDeep;
  ctx.lineWidth = 1.5;
  // Marrow Cay, upper left. Label baseline 245, ellipse centre 268.
  ctx.beginPath(); ctx.ellipse(110, 268, 78, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Copperlaw Reach, lower left. Label below the ellipse.
  ctx.beginPath(); ctx.ellipse(110, 648, 78, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = TOKENS.ink;
  for (const [x, y] of [[70, 268], [110, 268], [150, 268], [70, 648], [110, 648], [150, 648]]) {
    ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2); ctx.fill();
  }
  label(ctx, 'MARROW CAY', 15, 245, 17, TOKENS.parchment);
  label(ctx, 'COPPERLAW REACH', 15, 690, 17, TOKENS.parchment);
  ctx.restore();
}
