// text.js — small drawing helpers. Parchment panels, pills and labels, all in the
// LANTERNDUSK voice: serif display type, warm parchment, ink text, gold rules.
import { TOKENS, FONTS } from './tokens.js';

export function panel(ctx, x, y, w, h, r = 12) {
  ctx.save();
  ctx.fillStyle = TOKENS.parchment;
  ctx.strokeStyle = TOKENS.goldDeep;
  ctx.lineWidth = 1.5;
  roundRect(ctx, x, y, w, h, r);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function pill(ctx, x, y, w, h, fill, stroke) {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke || TOKENS.goldDeep;
  ctx.lineWidth = 1.2;
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function label(ctx, text, x, y, size, color, weight = 'bold', font = FONTS.display, align = 'left') {
  ctx.save();
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function centered(ctx, text, cx, y, size, color, weight = 'bold', font = FONTS.display) {
  label(ctx, text, cx, y, size, color, weight, font, 'center');
}

// Width of a string at a given size, for gap math (never guess a label's width).
export function textWidth(ctx, text, size, weight = 'bold', font = FONTS.display) {
  ctx.save();
  ctx.font = `${weight} ${size}px ${font}`;
  const w = ctx.measureText(text).width;
  ctx.restore();
  return w;
}

// Horizontal bar (hull / ballast): track + fill + thin frame.
export function bar(ctx, x, y, w, h, frac, fill, track = '#FFFFFF') {
  ctx.save();
  ctx.fillStyle = track;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, Math.max(0, Math.min(1, frac)) * w, h);
  ctx.strokeStyle = TOKENS.ink;
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.restore();
}
