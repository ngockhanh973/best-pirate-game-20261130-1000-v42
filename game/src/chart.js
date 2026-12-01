// chart.js — the "CHART — 6 PORTS" box: six named ports on two routes, title
// inside the box, bottom-row labels spaced so WRECKBELL and BLACKTIDE never touch.
import { TOKENS } from './tokens.js';
import { label, centered } from './text.js';

export const CHART = { x: 835, y: 515, w: 430, h: 185 };

// Port positions relative to the box's top-left (box is 430 x 185 by design).
const REL = {
  COPPERLAW: [48, 143, true],
  MARROW: [133, 80, false],
  GULLREST: [233, 35, false],
  SALTPIRE: [353, 35, false],
  WRECKBELL: [233, 143, true],
  BLACKTIDE: [353, 143, true],
};

const TOP_ROUTE = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE'];
const LOW_ROUTE = ['COPPERLAW', 'WRECKBELL', 'BLACKTIDE'];

export function drawChart(ctx, box = CHART) {
  const sx = box.w / 430, sy = box.h / 185;
  const at = (name) => {
    const [rx, ry] = REL[name];
    return { x: box.x + rx * sx, y: box.y + ry * sy };
  };
  const { x, y, w, h } = box;
  ctx.save();
  ctx.fillStyle = TOKENS.seaDeep;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = TOKENS.crimson;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  label(ctx, 'CHART — 6 PORTS', x + 16, y + 26, 17, TOKENS.gold);
  ctx.strokeStyle = TOKENS.gold;
  ctx.lineWidth = 2;
  for (const route of [TOP_ROUTE, LOW_ROUTE]) {
    ctx.beginPath();
    route.forEach((name, i) => {
      const p = at(name);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
  }
  for (const name of Object.keys(REL)) {
    const p = at(name);
    const below = REL[name][2];
    ctx.fillStyle = TOKENS.gold;
    ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = TOKENS.ink;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.stroke();
    if (below) centered(ctx, name, p.x, p.y + 22, 15, TOKENS.parchment);
    else centered(ctx, name, p.x, p.y - 10, 15, TOKENS.parchment);
  }
  ctx.restore();
}
