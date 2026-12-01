// fog.js — thin mist bands drifting over the water and a soft ember glow hugging
// the horizon, so the sea has air in it instead of one flat fill.
import { TOKENS, HORIZON_Y } from './tokens.js';

export function drawFog(ctx) {
  const ember = ctx.createLinearGradient(0, HORIZON_Y, 0, HORIZON_Y + 70);
  ember.addColorStop(0, 'rgba(224,120,64,0.20)');
  ember.addColorStop(1, 'rgba(224,120,64,0)');
  ctx.fillStyle = ember;
  ctx.fillRect(0, HORIZON_Y, 1280, 70);
  ctx.fillStyle = 'rgba(178,214,205,0.07)';
  for (const [x, y, w] of [[80, 300, 420], [700, 420, 380], [180, 620, 460], [820, 600, 400]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
