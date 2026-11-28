// Cross-Checked Black Friday entry (Node 22, standard library only).
// The site is this directory's app/ folder: plain static files a browser
// opens at app/index.html (ES modules, CSS, no build step), its deals held
// in its own files. Nothing the site runs, styles or shows loads over the
// network; each deal links out to its store. This program hands the entry
// in: it copies app/ and screenshots/ from beside this file to /output and
// writes /output/dossier.json with the vendored make.fun library.
// Leave vendor/makefun-frontend.ts as it is: the scorer requires
// dossier.json to be byte for byte what its own copy writes.
//
// On the grading server /output is a mounted volume, so this program only
// ever clears the output directory's CHILDREN, never the directory itself
// (deleting it fails EBUSY and the entry exits 1). Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');

if (!existsSync(appDir)) {
  throw new Error(`app/ not found beside main.ts (looked in ${appDir})`);
}

// Clear only the children of the output directory, never the directory.
mkdirSync(out, { recursive: true });
for (const child of readdirSync(out)) {
  rmSync(join(out, child), { recursive: true, force: true });
}

cpSync(appDir, join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (!existsSync(shotsDir) || readdirSync(shotsDir).length === 0) {
  throw new Error(`screenshots/ is missing or empty beside main.ts (looked in ${shotsDir}); the entry needs 3 or 4 screenshots`);
}
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files and directories
// in app/ or 16 MiB of app files).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
