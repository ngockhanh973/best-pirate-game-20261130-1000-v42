// input.js — keyboard play. The voyage is one chain, and the probe plays it:
// port: 1/2/3 pick, ENTER buys (and sails on) — C dumps — SPACE fires — D tallies.
// P opens the port from open sea, S sails on without buying, R starts over.
import { buyCard, dumpCargo, fireGuns, closeTally, sailOn, openPort } from './state.js';
import { blip } from './audio.js';

export function handleKey(s, key) {
  const k = key.toLowerCase();
  if (k === 'r') { Object.assign(s, freshReset()); return 'reset'; }
  if (s.mode === 'sail') {
    if (k === 'p') { openPort(s); return 'port'; }
    if (k === 'a' || k === 'arrowleft') { s.heel = Math.max(10, s.heel - 1); return 'helm'; }
    if (k === 'd' || k === 'arrowright') { s.heel = Math.min(20, s.heel + 1); return 'helm'; }
    return null;
  }
  if (s.mode === 'port') {
    if (k === '1' || k === '2' || k === '3') { s.picked = Number(k); return 'pick'; }
    if (k === 'enter') {
      if (buyCard(s)) { blip(660, 0.09); s.mode = 'battle'; s.log.push('Sailed on to the ambush off Marrow Cay.'); return 'bought'; }
      return 'buy-failed';
    }
    if (k === 's') { sailOn(s); return 'sail-on'; }
    return null;
  }
  if (s.mode === 'battle') {
    if (k === 'c') { if (dumpCargo(s)) { blip(220, 0.12); return 'dumped'; } return null; }
    if (k === ' ') { if (fireGuns(s)) { blip(140, 0.25); return 'fired'; } return null; }
    if (k === 'd') { if (closeTally(s)) { blip(880, 0.15); return 'tally'; } return null; }
    return null;
  }
  if (s.mode === 'tally') {
    if (k === '1' || k === '2' || k === '3') { s.log.push(`Next voyage: ${['north', 'east', 'south'][Number(k) - 1]}.`); return 'next-voyage'; }
    return null;
  }
  return null;
}

function freshReset() {
  return {
    mode: 'sail', gold: 1240, cacao: 12, powder: 8, crew: 24, hull: 100,
    heel: 14, speed: 9.2, windDir: 'NW', windKt: 14, reload: 3.6,
    kills: 0, ports: 1, ballast: 44, picked: 1, bought: false,
    dumped: false, fired: false, log: ['Weigh anchor at Copperlaw Reach.'],
  };
}

// Mouse: click a port card to pick it, SAIL ON to leave port, the rings to fire.
export function handleClick(s, x, y) {
  if (s.mode === 'port') {
    const cards = [{ x: 180, w: 260 }, { x: 510, w: 260 }, { x: 840, w: 260 }];
    for (let i = 0; i < 3; i++) {
      if (y >= 190 && y <= 600 && x >= cards[i].x && x <= cards[i].x + cards[i].w) {
        s.picked = i + 1;
        return 'pick';
      }
    }
    if (y >= 752 && y <= 786 && x >= 870 && x <= 980) { sailOn(s); return 'sail-on'; }
  }
  if (s.mode === 'battle') {
    const dx = x - 640, dy = y - 350;
    if (dx * dx + dy * dy <= 155 * 155) {
      if (fireGuns(s)) { blip(140, 0.25); return 'fired'; }
    }
  }
  return null;
}
