// shots.js — the four screenshot states. ?shot=1..4 jumps straight to that moment
// of the voyage with the canon numbers for it; no ?shot plays from open sea.
import { freshState } from './state.js';

export function stateForShot(shot) {
  const s = freshState();
  if (shot === 2) {
    s.mode = 'port';
    s.picked = 1;
    return s;
  }
  if (shot === 3) {
    s.mode = 'battle';
    s.gold = 2460; s.cacao = 18; s.powder = 6; s.hull = 31;
    s.heel = 9; s.speed = 8.4; s.windDir = 'W'; s.windKt = 18;
    s.reload = 4.1; s.kills = 1; s.ports = 2; s.ballast = 60;
    s.bought = true; s.dumped = true; s.fired = true;
    return s;
  }
  if (shot === 4) {
    s.mode = 'tally';
    s.gold = 2860; s.cacao = 18; s.powder = 6; s.hull = 31;
    s.heel = 9; s.speed = 8.4; s.windDir = 'W'; s.windKt = 18;
    s.reload = 4.1; s.kills = 1; s.ports = 2; s.ballast = 60;
    s.bought = true; s.dumped = true; s.fired = true;
    return s;
  }
  return s;
}

export function shotFromUrl() {
  const q = new URLSearchParams(window.location.search);
  const n = Number(q.get('shot'));
  return n >= 1 && n <= 4 ? n : 0;
}
