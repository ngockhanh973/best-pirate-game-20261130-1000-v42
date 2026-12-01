# LANTERNDUSK — Best Pirate Game

[![bounty](https://make.fun/badge/best-pirate-game-20261130-1000.svg)](https://make.fun/bounty/best-pirate-game-20261130-1000)
[![rank](https://make.fun/badge/best-pirate-game-20261130-1000/ngockhanh973/best-pirate-game-20261130-1000-v42/rank.svg)](https://make.fun/bounty/best-pirate-game-20261130-1000)
[![reward](https://make.fun/badge/best-pirate-game-20261130-1000/ngockhanh973/best-pirate-game-20261130-1000-v42/reward.svg)](https://make.fun/bounty/best-pirate-game-20261130-1000)

**LANTERNDUSK** — a night-teal pirate game: one ship, one chart of six ports, one
decision that bends every cannon arc. Buy cacao at Copperlaw Reach, heel over to
20°, dump six crates to level your guns, and take the Crimson Sloop's prize.

## How a voyage plays

1. **Sail** — the LANTERNDUSK heels 14° under a NW wind, gold 1,240, hull 100%.
   The red arc bends with the heel and misses.
2. **Port** — pick 1 of 3 at Copperlaw Reach. Cacao costs 180g for +12 crates,
   and the load heels you to 20° while speed falls 9.2 → 7.8 kn.
3. **Battle** — dump cargo to level the guns (heel 20° → 9°, ballast 44t → 60t),
   then fire: the gold arc lands dead centre, hull 100% → 31%, prize +1,400g.
4. **Tally** — cargo sold 18 crates (+640g), crew wages 24 hands (−240g),
   final gold 2,860. Then pick the next voyage: north, east, or south.

## Controls

| Key | Action |
| --- | --- |
| P | Put in at port |
| 1 / 2 / 3 | Pick a port offer (or the next voyage) |
| Enter | Buy the picked offer and sail on |
| C | Dump cargo to level the guns |
| Space | Fire |
| D | Close the tally |
| S | Sail on without buying |
| R | Restart the voyage |

Mouse works too: click a port card to pick it, SAIL ON to leave port, the rings
to fire.

## Run it

```sh
node serve-dev.mjs   # dev server only; the entry itself is static files
```

Open `game/index.html` in desktop Chrome — no network, no build step. The four
screenshots in `screenshots/` are real renders of this code (`?shot=1..4`).

## Structure

`game/src/` is one job per file, each under 200 lines: `state.js` (the voyage
ledger — every number on screen comes from here), `ship.js`, `arcs.js`,
`compass.js` (the needle follows the wind: NW, then W), `chart.js`,
`panels.js`, `port.js`, `tally.js`, `minichart.js`, `ledger.js`, and the rest.
`main.ts` hands the game in; `vendor/makefun-game.ts` is the kit's copy,
unchanged.
