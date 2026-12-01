// enemy.js — the CRIMSON SLOOP: one red lateen sail, a dark low hull, and her name
// in clear water. v40's sail measured 77 x 92 px on the render; this one is drawn
// ~15% larger (about 89 x 106 px of red sail).
import { TOKENS } from './tokens.js';
import { label } from './text.js';

export const ENEMY = {
  apex: { x: 922, y: 188 },
  baseL: { x: 870, y: 312 },
  baseR: { x: 974, y: 312 },
  labelX: 820,
  labelY: 378,
};

// A smaller sloop drawn around a centre point, for the port screen.
export function drawEnemyMini(ctx, cx, apexY, scale = 1) {
  const w = 89 * scale, h = 106 * scale;
  ctx.save();
  const g = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
  g.addColorStop(0, '#CE4433');
  g.addColorStop(0.5, '#E85A44');
  g.addColorStop(1, '#C93A28');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(cx, apexY);
  ctx.lineTo(cx + w / 2, apexY + h);
  ctx.lineTo(cx - w / 2, apexY + h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = TOKENS.hullDark;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = TOKENS.hullDark;
  ctx.beginPath();
  ctx.moveTo(cx - w / 2 + 4, apexY + h);
  ctx.lineTo(cx + w / 2 - 4, apexY + h);
  ctx.lineTo(cx + w / 2 - 12, apexY + h + 18 * scale);
  ctx.lineTo(cx - w / 2 + 12, apexY + h + 18 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawEnemy(ctx, x = 0, y = 0, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const g = ctx.createLinearGradient(870, 0, 974, 0);
  g.addColorStop(0, '#CE4433');
  g.addColorStop(0.5, '#E85A44');
  g.addColorStop(1, '#C93A28');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(ENEMY.apex.x, ENEMY.apex.y);
  ctx.lineTo(ENEMY.baseR.x, ENEMY.baseR.y);
  ctx.lineTo(ENEMY.baseL.x, ENEMY.baseL.y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = TOKENS.hullDark;
  ctx.lineWidth = 2;
  ctx.stroke();
  // Mast + low hull.
  ctx.strokeStyle = TOKENS.mast;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(922, 188); ctx.lineTo(922, 316); ctx.stroke();
  ctx.fillStyle = TOKENS.hullDark;
  ctx.beginPath();
  ctx.moveTo(874, 312);
  ctx.lineTo(970, 312);
  ctx.lineTo(956, 336);
  ctx.lineTo(888, 336);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  label(ctx, 'CRIMSON SLOOP', ENEMY.labelX + x, ENEMY.labelY + y, 20, TOKENS.parchment);
}
