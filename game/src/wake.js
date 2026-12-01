// wake.js — the ship's wake: three white speed streaks off the stern and a pair of
// ripple rings wherever something floats (barrel, crates).
export function drawWakeStreaks(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = 'rgba(245,233,200,0.75)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (const [dx, dy, len] of [[0, 0, 64], [10, 10, 44], [-6, 20, 52]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y + dy);
    ctx.lineTo(x + dx + len, y + dy);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawRipples(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.strokeStyle = 'rgba(178,214,205,0.55)';
  ctx.lineWidth = 1.5;
  for (const r of [26, 40, 56]) {
    ctx.beginPath();
    ctx.ellipse(x, y, r * scale, r * 0.32 * scale, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
