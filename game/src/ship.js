// ship.js — the LANTERNDUSK. One hull, three billowing rectangular sails, eight gun
// ports, a red pennant. Drawn in local space, then heeled: the whole ship rotates
// about her centre, so the deck really slopes (shot 1: 14°, shot 3: 9°).
import { TOKENS } from './tokens.js';

const MAST_X = [-160, -30, 110];
const GUN_X = [-205, -150, -95, -40, 15, 70, 125, 180];

export function drawShip(ctx, px, py, heelDeg, scale = 1) {
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate((-heelDeg * Math.PI) / 180);
  ctx.scale(scale, scale);
  drawSails(ctx);
  drawHull(ctx);
  ctx.restore();
}

function drawSails(ctx) {
  for (const mx of MAST_X) {
    // Mast.
    ctx.strokeStyle = TOKENS.mast;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(mx, -8);
    ctx.lineTo(mx, -238);
    ctx.stroke();
    // Billowing rectangular sail: sides bow out, top and foot curve.
    const top = -232, foot = -18, half = 56;
    const g = ctx.createLinearGradient(mx - half, 0, mx + half, 0);
    g.addColorStop(0, TOKENS.sailShade);
    g.addColorStop(0.5, TOKENS.sail);
    g.addColorStop(1, TOKENS.sailShade);
    ctx.fillStyle = g;
    ctx.strokeStyle = TOKENS.rope;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(mx - half + 6, top);
    ctx.quadraticCurveTo(mx - half - 12, (top + foot) / 2, mx - half + 4, foot);
    ctx.quadraticCurveTo(mx, foot + 12, mx + half - 4, foot);
    ctx.quadraticCurveTo(mx + half + 12, (top + foot) / 2, mx + half - 6, top);
    ctx.quadraticCurveTo(mx, top - 10, mx - half + 6, top);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Yard lines top and foot, mast seam.
    ctx.strokeStyle = TOKENS.mast;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mx - half + 4, top + 2); ctx.lineTo(mx + half - 4, top + 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(mx - half + 2, foot - 2); ctx.lineTo(mx + half - 2, foot - 2); ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(mx, top + 4); ctx.lineTo(mx, foot - 4); ctx.stroke();
  }
  // Red pennant on the middle mast.
  ctx.fillStyle = TOKENS.crimson;
  ctx.beginPath();
  ctx.moveTo(-30, -238);
  ctx.lineTo(-4, -230);
  ctx.lineTo(-30, -222);
  ctx.closePath();
  ctx.fill();
}

function drawHull(ctx) {
  // Hull body: deck straight, bottom gently curved, 42px thick.
  ctx.fillStyle = TOKENS.hull;
  ctx.beginPath();
  ctx.moveTo(-240, 0);
  ctx.lineTo(240, 0);
  ctx.lineTo(228, 26);
  ctx.quadraticCurveTo(120, 46, 0, 44);
  ctx.quadraticCurveTo(-120, 42, -228, 24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = TOKENS.hullDark;
  ctx.fillRect(-240, 0, 480, 5);
  // Gold deck trim.
  ctx.strokeStyle = TOKENS.gold;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-238, 2); ctx.lineTo(238, 2); ctx.stroke();
  // Stern castle (left) and bowsprit (right).
  ctx.fillStyle = TOKENS.hullDark;
  ctx.fillRect(-240, -26, 52, 26);
  ctx.strokeStyle = TOKENS.mast;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(238, -2); ctx.lineTo(286, -22); ctx.stroke();
  // Eight gun ports with gold rings.
  for (const gx of GUN_X) {
    ctx.fillStyle = '#120D08';
    ctx.beginPath(); ctx.arc(gx, 24, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = TOKENS.gold;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(gx, 24, 8, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = TOKENS.gold;
    ctx.beginPath(); ctx.arc(gx, 24, 2.5, 0, Math.PI * 2); ctx.fill();
  }
}
