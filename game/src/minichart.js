// minichart.js — a three-point line chart in a small box. All three values get
// their own label, placed inside the box so none is clipped.
import { TOKENS } from './tokens.js';
import { label } from './text.js';

export function drawMiniChart(ctx, box, title, values, color) {
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.strokeStyle = TOKENS.ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(box.x + 0.5, box.y + 0.5, box.w - 1, box.h - 1);
  label(ctx, title, box.x + 8, box.y + 16, 13, color);
  const lo = Math.min(...values), hi = Math.max(...values);
  const span = Math.max(1, hi - lo);
  const px = (i) => box.x + 35 + i * 65;
  const py = (v) => box.y + box.h - 20 - ((v - lo) / span) * (box.h - 42);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(px(i), py(v)) : ctx.lineTo(px(i), py(v))));
  ctx.stroke();
  values.forEach((v, i) => {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(px(i), py(v), 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = TOKENS.ink;
    ctx.font = 'bold 12px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(String(v), px(i) + 8, py(v) + 4);
  });
  ctx.restore();
}
