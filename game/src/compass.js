// compass.js — the ship's compass. The needle follows the WIND, not north:
// shot 1 (wind NW) it points up-left, shot 3 (wind W) it points straight left.
// Slim two-tone needle (red windward half, white lee half), gold centre, ticks.
import { TOKENS } from './tokens.js';
import { label } from './text.js';

export const COMPASS = { cx: 1090, cy: 430, r: 58 };

// Wind direction -> unit vector (screen coords: +x right, +y down).
const WIND_VEC = {
  N: [0, -1], NE: [0.707, -0.707], E: [1, 0], SE: [0.707, 0.707],
  S: [0, 1], SW: [-0.707, 0.707], W: [-1, 0], NW: [-0.707, -0.707],
};

export function drawCompass(ctx, windDir) {
  const { cx, cy, r } = COMPASS;
  ctx.save();
  // Face + rim.
  ctx.fillStyle = '#2A1A10';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = TOKENS.gold;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(242,227,192,0.8)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(cx, cy, r - 7, 0, Math.PI * 2); ctx.stroke();
  // Ticks: 8 around the rim.
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const x1 = cx + Math.cos(a) * (r - 7), y1 = cy + Math.sin(a) * (r - 7);
    const x2 = cx + Math.cos(a) * (r - 13), y2 = cy + Math.sin(a) * (r - 13);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  // Needle: red half toward the wind, white half away from it.
  const [vx, vy] = WIND_VEC[windDir] || WIND_VEC.N;
  const tipX = cx + vx * 44, tipY = cy + vy * 44;
  const tailX = cx - vx * 44, tailY = cy - vy * 44;
  const px = -vy * 6, py = vx * 6; // perpendicular, half-width 6
  ctx.fillStyle = TOKENS.crimson;
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(cx + px, cy + py);
  ctx.lineTo(cx - px, cy - py);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = TOKENS.parchment;
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.lineTo(cx + px, cy + py);
  ctx.lineTo(cx - px, cy - py);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = TOKENS.gold;
  ctx.beginPath(); ctx.arc(cx, cy, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = TOKENS.ink;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(cx, cy, 5.5, 0, Math.PI * 2); ctx.stroke();
  // Letters outside the rim.
  label(ctx, 'N', cx, cy - r - 8, 18, TOKENS.parchment, 'bold', undefined, 'center');
  label(ctx, 'S', cx, cy + r + 20, 18, TOKENS.parchment, 'bold', undefined, 'center');
  label(ctx, 'W', cx - r - 12, cy + 6, 18, TOKENS.parchment, 'bold', undefined, 'center');
  label(ctx, 'E', cx + r + 4, cy + 6, 18, TOKENS.parchment, 'bold', undefined, 'center');
  ctx.restore();
}
