// port.js — shot 2, Copperlaw Reach: pick 1 of 3 offers. Card 1 (CACAO) is the
// canon pick, marked PICKED with a gold border. The ship's name sits 37px clear
// of the hint line, and the CRIMSON SLOOP keeps her name beside her.
import { TOKENS } from './tokens.js';
import { panel, label, centered, pill } from './text.js';
import { OFFERS, fmtGold } from './state.js';
import { drawShip } from './ship.js';
import { drawEnemyMini } from './enemy.js';
import { drawEnemyNmPill } from './banners.js';

const CARDS = [
  { x: 180, y: 190, w: 260, h: 410 },
  { x: 510, y: 190, w: 260, h: 410 },
  { x: 840, y: 190, w: 260, h: 410 },
];

export function drawPort(ctx, s) {
  centered(ctx, 'COPPERLAW REACH', 640, 62, 44, TOKENS.parchment);
  centered(ctx, 'Cheap cacao — load deep, sell far.', 640, 118, 20, TOKENS.parchmentDim, 'normal');
  centered(ctx, `PICK 1 OF 3 — GOLD ${fmtGold(s.gold)}`, 640, 138, 22, TOKENS.gold);
  drawEnemyNmPill(ctx, 940, 152, 'ENEMY 4.5 nm');
  OFFERS.forEach((offer, i) => drawCard(ctx, offer, CARDS[i], s.picked === i + 1, s.bought && s.picked === i + 1));
  // Mini LANTERNDUSK, lower left; name 37px clear of the hint line.
  drawShip(ctx, 150, 660, 14, 0.38);
  label(ctx, 'LANTERNDUSK', 255, 695, 20, TOKENS.parchment);
  // Mini enemy, lower right, with her name restored beneath her — on open sea,
  // never on a card (parchment text on a parchment card is invisible).
  drawEnemyMini(ctx, 925, 615, 0.62);
  label(ctx, 'CRIMSON SLOOP', 925, 712, 18, TOKENS.parchment, 'bold', undefined, 'center');
  // Heel pill, centre.
  pill(ctx, 400, 625, 440, 60, TOKENS.parchment);
  centered(ctx, 'HEEL 14° → 20°', 620, 650, 20, TOKENS.ink);
  centered(ctx, 'HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 620, 674, 15, TOKENS.ink, 'normal');
}

function drawCard(ctx, offer, box, picked, bought) {
  panel(ctx, box.x, box.y, box.w, box.h, 10);
  if (picked) {
    ctx.save();
    ctx.strokeStyle = TOKENS.gold;
    ctx.lineWidth = 4;
    ctx.strokeRect(box.x + 2, box.y + 2, box.w - 4, box.h - 4);
    ctx.restore();
    pill(ctx, box.x + 62, box.y - 16, 136, 30, TOKENS.parchment, TOKENS.gold);
    centered(ctx, '✓ PICKED', box.x + 130, box.y + 5, 15, TOKENS.ink);
  }
  if (bought) {
    pill(ctx, box.x + 62, box.y - 16, 136, 30, TOKENS.gold, TOKENS.goldDeep);
    centered(ctx, '✓ BOUGHT', box.x + 130, box.y + 5, 15, TOKENS.ink);
  }
  const cx = box.x + box.w / 2;
  centered(ctx, offer.name, cx, box.y + 78, 30, TOKENS.ink);
  centered(ctx, offer.gain, cx, box.y + 112, 18, TOKENS.crimson, 'normal');
  centered(ctx, `−${offer.price}g`, cx, box.y + 196, 44, TOKENS.ink);
  ctx.save();
  ctx.strokeStyle = TOKENS.inkSoft;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(box.x + 28, box.y + 226);
  ctx.lineTo(box.x + box.w - 28, box.y + 226);
  ctx.stroke();
  ctx.restore();
  offer.lines.forEach((line, i) => centered(ctx, line, cx, box.y + 262 + i * 30, 17, TOKENS.ink));
  centered(ctx, `Press ${offer.key} · ENTER to buy`, cx, box.y + 372, 14, TOKENS.inkSoft, 'normal');
}
