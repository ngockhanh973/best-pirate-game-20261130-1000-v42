// state.js — the voyage ledger. Every number on screen comes from here, so the
// four shots can never disagree with each other. Canon, fixed for the whole game:
// gold 1240 -> 1060 (-180) -> 2460 (+1400) -> 2860 (+640 -240).
// Prize = 100 hull x 14g. Cargo = 18 x 35 + 2 x 5 = 640. Wages = 24 x 10 = 240.

export const CANON = {
  startGold: 1240,
  cacaoPrice: 180,
  cacaoCrates: 12,
  prizePerHull: 14,
  cargoCrates: 18,
  cargoPerCrate: 35,
  salvageCrates: 2,
  salvagePerCrate: 5,
  crewHands: 24,
  wagePerHand: 10,
  hullStart: 100,
  hullAfterHit: 31,
};

export function freshState() {
  return {
    mode: 'sail', // sail | port | battle | tally
    gold: 1240,
    cacao: 12,
    powder: 8,
    crew: 24,
    hull: 100,
    heel: 14,
    speed: 9.2,
    windDir: 'NW',
    windKt: 14,
    reload: 3.6,
    kills: 0,
    ports: 1,
    ballast: 44,
    picked: 1, // port card 1..3
    bought: false,
    dumped: false,
    fired: false,
    log: ['Weigh anchor at Copperlaw Reach.'],
  };
}

// The three port offers. Card 1 is the canon buy: -180g, +12 cacao, heel 14 -> 20.
export const OFFERS = [
  { key: '1', name: 'CACAO', gain: '+12 crates', price: 180, lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'] },
  { key: '2', name: 'POWDER', gain: '+8 kegs', price: 140, lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'] },
  { key: '3', name: 'CREW', gain: '+6 hands', price: 200, lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'] },
];

export function buyCard(s) {
  if (s.mode !== 'port' || s.bought) return false;
  const offer = OFFERS[s.picked - 1];
  if (s.gold < offer.price) return false;
  s.gold -= offer.price;
  if (s.picked === 1) { s.cacao += 12; s.heel = 20; s.speed = 7.8; }
  if (s.picked === 2) { s.powder += 8; s.reload = 1.6; s.heel = 17; }
  if (s.picked === 3) { s.crew += 6; s.reload = 2.6; s.speed = 9.8; }
  s.bought = true;
  s.log.push(`Bought ${offer.name} for ${offer.price}g. Gold ${s.gold}.`);
  return true;
}

export function dumpCargo(s) {
  if (s.mode !== 'battle' || s.dumped) return false;
  s.cacao -= 6;
  s.heel = 9;
  s.speed = 8.4;
  s.ballast = 60;
  s.dumped = true;
  s.log.push('Dumped 6 crates. Heel 20° → 9°. Guns level.');
  return true;
}

export function fireGuns(s) {
  if (s.mode !== 'battle' || !s.dumped || s.fired || s.powder < 2) return false;
  s.powder -= 2;
  s.hull = 31;
  s.gold += 100 * CANON.prizePerHull;
  s.kills = 1;
  s.ports = 2;
  s.windDir = 'W';
  s.windKt = 18;
  s.reload = 4.1;
  s.fired = true;
  s.log.push('Struck the Crimson Sloop. Prize +1,400g.');
  return true;
}

export function closeTally(s) {
  if (s.mode !== 'battle' || !s.fired) return false;
  s.gold += CANON.cargoCrates * CANON.cargoPerCrate + CANON.salvageCrates * CANON.salvagePerCrate;
  s.gold -= CANON.crewHands * CANON.wagePerHand;
  s.mode = 'tally';
  s.log.push(`Tally closed. Final gold ${s.gold}.`);
  return true;
}

export function sailOn(s) {
  if (s.mode === 'port') { s.mode = 'battle'; s.log.push('Sailed on to the ambush off Marrow Cay.'); return true; }
  return false;
}

export function openPort(s) {
  if (s.mode === 'sail') { s.mode = 'port'; s.log.push('Put in at Copperlaw Reach.'); return true; }
  return false;
}

export function ballastPct(s) { return Math.round((s.ballast / 120) * 100); }
export function fmtGold(n) { return n.toLocaleString('en-US'); }
