// LANTERNDUSK — best-pirate-game-20261130-1000, entry v42 (Node 22, stdlib only).
//
// The game lives in game/ as plain static files: game/index.html plus its ES
// modules under game/src/. No build step, no network request, nothing to install.
// This program is the handover: it copies game/ and screenshots/ next to this
// file into the output directory and writes /output/dossier.json with the
// vendored make.fun library, which is what the judge reads.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Dev server for playtesting (serves game/ only):
//   node serve-dev.mjs   (kept in the work dir, not in this repo)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// The scorer's caps: an entry over any of these is refused, so refuse it here
// first and print every reason instead of only the first one buildDossier hits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  console.log(`LANTERNDUSK v42: dossier.json written to ${outDir}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(allRefusals(outDir, caps, err));
  process.exitCode = 1;
}

// ---- every refusal buildDossier could make, collected instead of just the first ----

function allRefusals(dir: string, caps: DossierCaps, err: Error): string {
  let found: string[] = [];
  try {
    found = collectRefusals(dir, caps);
  } catch {
    // A file vanishing mid-walk: buildDossier's own message below still speaks.
  }
  if (found.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  const head = `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length} ${found.length === 1 ? 'reason' : 'reasons'}):`;
  return [head, ...found.map((line) => `  ${line}`), `(buildDossier stopped at the first it met: ${err.message})`].join('\n');
}

function collectRefusals(dir: string, caps: DossierCaps): string[] {
  const found: string[] = [];
  const fmt = (v: number): string => v.toLocaleString('en-US');
  const gameDir = join(dir, 'game');
  const capFor = (k: 'max_files' | 'max_bytes' | 'path_max_bytes'): number | undefined =>
    (caps as unknown as Record<string, number | undefined>)[`game_${k}`];

  const isDir = (p: string): boolean => {
    try {
      return lstatSync(p).isDirectory();
    } catch {
      return false;
    }
  };
  const entriesOf = (p: string, shown: string) => {
    try {
      return readdirSync(p, { withFileTypes: true });
    } catch {
      found.push(`dossier: ${shown} cannot be read`);
      return [];
    }
  };

  if (!isDir(gameDir)) {
    found.push('dossier: game/ is missing or not a directory (it holds the static files, index.html at its root)');
  } else {
    const files: { path: string; bytes: number }[] = [];
    const dirs: string[] = [];
    const long: string[] = [];
    const under = new Map<string, number>();
    let total = 0;
    const stack = [''];
    while (stack.length > 0) {
      const rel = stack.pop()!;
      for (const e of entriesOf(rel === '' ? gameDir : join(gameDir, rel), rel === '' ? 'game/' : `game/${rel}/`)) {
        const path = rel === '' ? e.name : `${rel}/${e.name}`;
        if (Buffer.byteLength(path) > (capFor('path_max_bytes') ?? GAME_PATH_MAX_BYTES)) {
          long.push(`dossier cap: game/${path} is a path of ${fmt(Buffer.byteLength(path))} bytes (max ${fmt(capFor('path_max_bytes') ?? GAME_PATH_MAX_BYTES)})`);
        }
        total++;
        const st = lstatSync(join(gameDir, path));
        if (st.isDirectory()) {
          dirs.push(path);
          stack.push(path);
        } else if (st.isFile()) {
          files.push({ path, bytes: st.size });
        } else {
          found.push(`dossier: game/${path} is a symbolic link or special file (game/ holds plain files and directories only)`);
        }
        if (rel !== '') under.set(path.split('/')[0]!, (under.get(path.split('/')[0]!) ?? 0) + 1);
      }
    }
    found.push(...long.slice(0, 5));
    if (long.length > 5) found.push(`dossier cap: ... and ${fmt(long.length - 5)} more paths under game/ over ${fmt(capFor('path_max_bytes') ?? GAME_PATH_MAX_BYTES)} bytes`);
    const maxEntries = capFor('max_files') ?? Infinity;
    if (total > maxEntries) {
      const most = [...under].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([top, count]) => `game/${top}/ (${fmt(count)})`);
      found.push(`dossier cap: game/ has ${fmt(total)} files and directories (max ${fmt(maxEntries)})${most.length > 0 ? `; the most in ${most.join(', ')}` : ''}`);
    }
    const bytes = files.reduce((sum, f) => sum + f.bytes, 0);
    const maxBytes = capFor('max_bytes') ?? Infinity;
    if (bytes > maxBytes) {
      const biggest = [...files].sort((a, b) => b.bytes - a.bytes).slice(0, 3).map((f) => `game/${f.path} (${fmt(f.bytes)} bytes)`);
      found.push(`dossier cap: game/'s files come to ${fmt(bytes)} bytes (max ${fmt(maxBytes)}); the largest: ${biggest.join(', ')}`);
    }
    const index = files.find((f) => f.path === 'index.html');
    if (dirs.includes('index.html')) found.push('dossier: game/index.html is a directory, not the page');
    else if (index === undefined) found.push('dossier: game/index.html is missing (the page a browser opens, at game/\'s root)');
    else if (index.bytes > INDEX_HTML_MAX_BYTES) found.push(`dossier cap: game/index.html is ${fmt(index.bytes)} bytes (max ${fmt(INDEX_HTML_MAX_BYTES)})`);
  }

  const shotsDir = join(dir, 'screenshots');
  const maxShots = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  if (!isDir(shotsDir)) {
    found.push('dossier: screenshots/ is missing or not a directory (it holds your PNG or JPEG screenshots, the first by name the cover)');
  } else {
    const shots = entriesOf(shotsDir, 'screenshots/')
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
    if (shots.length === 0) found.push('dossier: screenshots/ holds no image (the first by name is the cover)');
    if (shots.length > maxShots) found.push(`dossier cap: screenshots/ has ${fmt(shots.length)} files (max ${fmt(maxShots)}): ${shots.join(', ')}`);
    const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of shots) {
      const path = join(shotsDir, name);
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) found.push(`dossier: screenshots/${name}: a name is letters, digits and . _ -, 1 to 128 characters, not starting with . or -`);
      const bytes = lstatSync(path).size;
      if (bytes > maxShotBytes) found.push(`dossier cap: screenshots/${name} is ${fmt(bytes)} bytes (max ${fmt(maxShotBytes)})`);
      const head = Buffer.alloc(8);
      const fd = openSync(path, 'r');
      try {
        readSync(fd, head, 0, 8, 0);
      } finally {
        closeSync(fd);
      }
      if (!head.equals(pngMagic) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
        found.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG (screenshots/ holds only the images)`);
      }
    }
  }
  return found;
}
