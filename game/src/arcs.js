// arcs.js — the two cannon arcs. The red arc is a dashed miss that climbs to the
// X by GULLREST; the gold arc is the hit: a smooth quadratic from the bow gun to
// the exact centre of the rings. Geometry is exported so the measure script can
// check it against the rendered pixels, not against these numbers.
import { TOKENS } from './tokens.js';
import { RINGS } from './rings.js';

// Gold hit arc: muzzle (500,498) -> control (540,210) -> rings centre.
// Apex lands ~58% along muzzle->target, sagitta ~84px, length ~297px.
export const GOLD_ARC = {
  p0: { x: 500, y: 498 },
  p1: { x: 540, y: 210 },
  p2: { x: RINGS.cx, y: RINGS.cy },
  width: 6.5,
};

// Red miss arc: muzzle (490,472) -> control (540,190) -> X at (725,100).
export const RED_ARC = {
  p0: { x: 490, y: 472 },
  p1: { x: 540, y: 190 },
  p2: { x: 725, y: 100 },
  width: 5,
};

export const ARC_X = { x: 725, y: 100, r: 14 };

function quad(a, t) {
  const u = 1 - t;
  return {
    x: u * u * a.p0.x + 2 * u * t * a.p1.x + t * t * a.p2.x,
    y: u * u * a.p0.y + 2 * u * t * a.p1.y + t * t * a.p2.y,
  };
}

export function arcPoint(arc, t) { return quad(arc, t); }

export function arcLength(arc, steps = 400) {
  let L = 0, p = quad(arc, 0);
  for (let i = 1; i <= steps; i++) {
    const q = quad(arc, i / steps);
    L += Math.hypot(q.x - p.x, q.y - p.y);
    p = q;
  }
  return L;
}

export function drawMissArc(ctx) {
  ctx.save();
  ctx.strokeStyle = TOKENS.crimson;
  ctx.lineWidth = RED_ARC.width;
  ctx.setLineDash([14, 10]);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(RED_ARC.p0.x, RED_ARC.p0.y);
  ctx.quadraticCurveTo(RED_ARC.p1.x, RED_ARC.p1.y, RED_ARC.p2.x, RED_ARC.p2.y);
  ctx.stroke();
  ctx.setLineDash([]);
  // The X it misses by.
  ctx.strokeStyle = TOKENS.crimson;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(ARC_X.x, ARC_X.y, ARC_X.r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(ARC_X.x - 6, ARC_X.y - 6); ctx.lineTo(ARC_X.x + 6, ARC_X.y + 6);
  ctx.moveTo(ARC_X.x + 6, ARC_X.y - 6); ctx.lineTo(ARC_X.x - 6, ARC_X.y + 6);
  ctx.stroke();
  ctx.restore();
}

export function drawHitArc(ctx) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(232,168,62,0.35)';
  ctx.lineWidth = GOLD_ARC.width + 6;
  ctx.beginPath();
  ctx.moveTo(GOLD_ARC.p0.x, GOLD_ARC.p0.y);
  ctx.quadraticCurveTo(GOLD_ARC.p1.x, GOLD_ARC.p1.y, GOLD_ARC.p2.x, GOLD_ARC.p2.y);
  ctx.stroke();
  ctx.strokeStyle = TOKENS.gold;
  ctx.lineWidth = GOLD_ARC.width;
  ctx.beginPath();
  ctx.moveTo(GOLD_ARC.p0.x, GOLD_ARC.p0.y);
  ctx.quadraticCurveTo(GOLD_ARC.p1.x, GOLD_ARC.p1.y, GOLD_ARC.p2.x, GOLD_ARC.p2.y);
  ctx.stroke();
  ctx.restore();
}
