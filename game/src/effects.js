// effects.js — floating damage numbers and the ember drift. "−69" marks the hit
// the LANTERNDUSK took; "−29" sits a clear 23px below the outer ring.
import { TOKENS } from './tokens.js';
import { label, centered } from './text.js';

export function drawDamageNumbers(ctx) {
  label(ctx, '−69', 70, 305, 22, TOKENS.crimson);
  centered(ctx, '−29', 640, 548, 20, TOKENS.crimson);
}

export function drawEmbers(ctx, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(224,120,64,0.8)';
  for (let i = 0; i < 14; i++) {
    const x = (i * 97 + 40) % 1280;
    const y = 120 + ((i * 53 + Math.floor(t / 40)) % 560);
    ctx.globalAlpha = 0.25 + 0.2 * Math.sin(t / 300 + i);
    ctx.beginPath();
    ctx.arc(x, y, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
