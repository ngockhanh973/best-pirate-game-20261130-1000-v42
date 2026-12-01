// panels.js — the two top HUD panels. Left: ship name, gold, hull bar, crew and
// cargo. Right: heel, speed, wind, and the reload / kills / ports line. Every
// number is read from state, never hard-coded, so the panels can never lie.
import { TOKENS } from './tokens.js';
import { panel, label, bar } from './text.js';
import { fmtGold } from './state.js';

export function drawLeftPanel(ctx, s) {
  panel(ctx, 12, 10, 378, 138);
  label(ctx, 'LANTERNDUSK', 28, 44, 26, TOKENS.ink);
  label(ctx, `GOLD ${fmtGold(s.gold)}`, 28, 80, 24, TOKENS.ink);
  label(ctx, `HULL ${s.hull}%`, 28, 112, 16, TOKENS.ink);
  bar(ctx, 130, 98, 180, 15, s.hull / 100, s.hull > 50 ? TOKENS.teal : TOKENS.crimson);
  label(ctx, `CREW ${s.crew} · CACAO ${s.cacao} · POWDER ${s.powder}`, 28, 138, 16, TOKENS.ink);
}

export function drawRightPanel(ctx, s) {
  panel(ctx, 890, 10, 378, 126);
  label(ctx, `HEEL ${s.heel}°`, 906, 42, 22, TOKENS.ink);
  label(ctx, `SPEED ${s.speed.toFixed(1)} kn`, 906, 70, 22, TOKENS.ink);
  label(ctx, `WIND ${s.windDir} ${s.windKt} kt`, 906, 98, 22, TOKENS.ink);
  label(ctx, `Reload ${s.reload.toFixed(1)}s · Kills ${s.kills} · Ports ${s.ports}/6`, 906, 124, 14, TOKENS.inkSoft, 'normal');
}
