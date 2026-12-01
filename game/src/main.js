// main.js — boot and render. One canvas, four moments: sail, port, battle, tally.
// Each moment is composed from the same small painters (sky, sea, ship, chart,
// compass, panels), so the identity never drifts between shots.
import { CANVAS } from './tokens.js';
import { freshState } from './state.js';
import { stateForShot, shotFromUrl } from './shots.js';
import { handleKey, handleClick } from './input.js';
import { drawSky } from './sky.js';
import { drawSea } from './sea.js';
import { drawFog } from './fog.js';
import { drawFarLayer } from './depth.js';
import { drawIslands } from './islands.js';
import { drawBarrel } from './barrel.js';
import { drawShip } from './ship.js';
import { drawEnemy } from './enemy.js';
import { drawRings } from './rings.js';
import { drawMissArc, drawHitArc } from './arcs.js';
import { drawCompass } from './compass.js';
import { drawChart } from './chart.js';
import { drawLeftPanel, drawRightPanel } from './panels.js';
import { drawBeforePill, drawDumpBanner, drawAfterDumpPill, drawStruckPill, drawEnemyHullPill, drawEnemyNmPill, drawWreckbellLine } from './banners.js';
import { drawCrates } from './crates.js';
import { drawHud } from './hud.js';
import { drawPort } from './port.js';
import { drawTally } from './tally.js';
import { drawDamageNumbers, drawEmbers } from './effects.js';
import { drawWakeStreaks } from './wake.js';
import { pill, centered, label } from './text.js';
import { TOKENS } from './tokens.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const shot = shotFromUrl();
const state = shot ? stateForShot(shot) : freshState();
let time = 0;

function baseScene(moonX) {
  drawSky(ctx, moonX);
  drawSea(ctx);
  drawFog(ctx);
  drawFarLayer(ctx);
}

function seaScene() {
  baseScene(545);
  drawIslands(ctx);
  drawRings(ctx);
  drawMissArc(ctx);
  drawShip(ctx, 330, 545, 14);
  drawWakeStreaks(ctx, 55, 640);
  drawEnemy(ctx);
  drawCompass(ctx, state.windDir);
  drawChart(ctx);
  drawLeftPanel(ctx, state);
  drawRightPanel(ctx, state);
  drawBarrel(ctx, 640, 700);
  drawHud(ctx, state);
}

function battleScene() {
  baseScene(545);
  drawIslands(ctx);
  drawRings(ctx);
  drawMissArc(ctx);
  drawHitArc(ctx);
  drawShip(ctx, 330, 530, 9);
  drawWakeStreaks(ctx, 55, 630);
  drawEnemy(ctx);
  drawCompass(ctx, state.windDir);
  drawChart(ctx);
  drawLeftPanel(ctx, state);
  drawRightPanel(ctx, state);
  drawBeforePill(ctx);
  drawDumpBanner(ctx);
  drawAfterDumpPill(ctx);
  drawCrates(ctx);
  drawDamageNumbers(ctx);
  drawWreckbellLine(ctx);
  drawStruckPill(ctx);
  drawEnemyHullPill(ctx);
  label(ctx, 'LANTERNDUSK', 350, 612, 20, TOKENS.parchment, 'bold', undefined, 'center');
  drawHud(ctx, state);
}

function render() {
  ctx.clearRect(0, 0, CANVAS.w, CANVAS.h);
  if (state.mode === 'port') {
    baseScene(60);
    drawPort(ctx, state);
    drawHud(ctx, state, true);
  } else if (state.mode === 'tally') {
    baseScene(545);
    drawTally(ctx, state);
    drawHud(ctx, state);
  } else if (state.mode === 'battle') {
    battleScene();
  } else {
    seaScene();
    // Shot 1 extras: the miss callout, GULLREST, the range pill, the name.
    pill(ctx, 140, 152, 240, 32, TOKENS.parchment);
    centered(ctx, 'ARC BENDS WITH HEEL — MISS', 260, 174, 15, TOKENS.ink);
    label(ctx, 'GULLREST', 585, 105, 16, TOKENS.parchment);
    drawEnemyNmPill(ctx, 440, 612, 'ENEMY 2.1 nm');
    label(ctx, 'LANTERNDUSK', 330, 640, 20, TOKENS.parchment, 'bold', undefined, 'center');
  }
  drawEmbers(ctx, time);
}

function loop(ts) {
  time = ts || 0;
  render();
  requestAnimationFrame(loop);
}

window.render_game_to_text = function renderGameToText() {
  return JSON.stringify({
    mode: state.mode,
    gold: state.gold,
    cacao: state.cacao,
    powder: state.powder,
    crew: state.crew,
    hull: state.hull,
    heel: state.heel,
    speed: state.speed,
    wind: `${state.windDir} ${state.windKt}`,
    reload: state.reload,
    kills: state.kills,
    ports: state.ports,
    ballast: state.ballast,
    picked: state.picked,
    bought: state.bought,
    dumped: state.dumped,
    fired: state.fired,
    log: state.log.slice(-3),
  });
};

window.advanceTime = function advanceTime(ms) {
  const steps = Math.max(1, Math.round(ms / (1000 / 60)));
  for (let i = 0; i < steps; i++) time += 1000 / 60;
  render();
};

window.__game = { state };
window.addEventListener('keydown', (e) => {
  if (e.key === ' ') e.preventDefault();
  handleKey(state, e.key);
});
canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * CANVAS.w;
  const y = ((e.clientY - r.top) / r.height) * CANVAS.h;
  handleClick(state, x, y);
});

render();
requestAnimationFrame(loop);
