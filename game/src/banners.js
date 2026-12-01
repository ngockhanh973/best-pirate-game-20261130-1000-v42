// banners.js — the callout pills and banners. Positions are chosen so nothing
// touches: BEFORE ends at x=250 and the DUMP banner starts at x=272 (22px clear);
// the AFTER DUMP pill sits below the ship's name, never on it.
import { TOKENS } from './tokens.js';
import { pill, centered, label } from './text.js';

export const BEFORE_PILL = { x: 15, y: 158, w: 235, h: 32 };
export const DUMP_BANNER = { x: 272, y: 152, w: 294, h: 48 };

export function drawBeforePill(ctx) {
  pill(ctx, BEFORE_PILL.x, BEFORE_PILL.y, BEFORE_PILL.w, BEFORE_PILL.h, TOKENS.parchment);
  centered(ctx, 'BEFORE — HEEL 20° · WIDE', BEFORE_PILL.x + BEFORE_PILL.w / 2, BEFORE_PILL.y + 22, 15, TOKENS.ink);
}

export function drawDumpBanner(ctx) {
  const b = DUMP_BANNER;
  ctx.save();
  ctx.fillStyle = TOKENS.crimson;
  ctx.strokeStyle = TOKENS.crimsonDeep;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  centered(ctx, 'DUMP CARGO TO LEVEL GUNS', b.x + b.w / 2, b.y + 21, 19, '#FFFFFF');
  centered(ctx, 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn', b.x + b.w / 2, b.y + 40, 13, '#FFE1D6', 'normal');
}

export function drawAfterDumpPill(ctx) {
  pill(ctx, 230, 624, 330, 32, TOKENS.parchment);
  centered(ctx, 'AFTER DUMP — HEEL 9° · ON TARGET', 395, 646, 16, TOKENS.ink);
}

export function drawStruckPill(ctx) {
  pill(ctx, 855, 706, 400, 34, TOKENS.parchment);
  centered(ctx, 'STRUCK — PRIZE +1,400g', 1055, 729, 19, TOKENS.ink);
}

export function drawEnemyHullPill(ctx) {
  pill(ctx, 640, 612, 168, 32, TOKENS.parchment, TOKENS.crimson);
  centered(ctx, 'ENEMY HULL 42%', 724, 634, 15, TOKENS.crimson);
}

export function drawEnemyNmPill(ctx, x, y, text) {
  pill(ctx, x, y, 128, 32, TOKENS.parchment);
  centered(ctx, text, x + 64, y + 22, 15, TOKENS.ink);
}

export function drawWreckbellLine(ctx) {
  label(ctx, 'WRECKBELL SOUND — 6 CRATES OVERBOARD', 110, 716, 21, TOKENS.parchment);
}
