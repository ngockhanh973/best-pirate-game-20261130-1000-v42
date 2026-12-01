// hud.js — the bottom strip on every shot: the chart pill, the ballast pill with
// its fill bar and percent, the key hint line, and (port only) the SAIL ON button.
import { TOKENS, FONTS } from './tokens.js';
import { pill, centered, label, bar } from './text.js';
import { ballastPct } from './state.js';

export function drawHud(ctx, s, showSailOn = false) {
  label(ctx, 'WASD HELM · SPACE FIRE · C DUMP', 20, 742, 13, 'rgba(242,227,192,0.6)', 'normal', FONTS.micro);
  pill(ctx, 20, 752, 400, 34, TOKENS.parchment);
  centered(ctx, 'CHART OF THE SIX PORTS — LANTERNDUSK', 220, 775, 15, TOKENS.ink);
  pill(ctx, 445, 752, 400, 34, TOKENS.parchment);
  label(ctx, `BALLAST ${s.ballast}t / 120t · HEEL ${s.heel}°`, 460, 775, 15, TOKENS.ink);
  bar(ctx, 700, 762, 74, 14, s.ballast / 120, TOKENS.gold);
  label(ctx, `${ballastPct(s)}%`, 784, 775, 15, TOKENS.goldDeep);
  if (showSailOn) {
    pill(ctx, 870, 752, 110, 34, TOKENS.gold, TOKENS.goldDeep);
    centered(ctx, 'SAIL ON', 925, 775, 16, TOKENS.ink);
  }
}
