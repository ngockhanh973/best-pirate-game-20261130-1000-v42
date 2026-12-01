// rings.js — the gunnery rings: three concentric circles on the water with a red
// centre dot. Every arc in the game lands on this centre.
export const RINGS = { cx: 640, cy: 350, radii: [55, 105, 155] };

export function drawRings(ctx) {
  ctx.save();
  ctx.strokeStyle = 'rgba(242,227,192,0.9)';
  ctx.lineWidth = 2;
  for (const r of RINGS.radii) {
    ctx.beginPath();
    ctx.arc(RINGS.cx, RINGS.cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#D94F3D';
  ctx.beginPath();
  ctx.arc(RINGS.cx, RINGS.cy, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
