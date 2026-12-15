// TWIN TOWN hand-in (Node 22, standard library only).
// Copies the playable game and its screenshots into the output folder, then
// writes dossier.json there with the vendored make.fun library. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps mirror this bounty's gate; only text_max_bytes shapes the dossier
// bytes, the rest refuse an entry the scorer would refuse anyway.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function stage(name: string): void {
  const from = join(repoRoot, name);
  if (existsSync(from)) cpSync(from, join(outDir, name), { recursive: true });
}

mkdirSync(outDir, { recursive: true });
stage("game");
mkdirSync(join(outDir, "screenshots"), { recursive: true });
stage("screenshots");

const dossier = buildDossier(outDir, caps);
writeFileSync(join(outDir, "dossier.json"), dossier);
const dossierMiB = (dossier.length / 1048576).toFixed(3);
console.log(`twin-town: dossier.json written, ${dossier.length} bytes (${dossierMiB} MiB)`);
