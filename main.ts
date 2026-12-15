// Twin Town hand-in program, rewritten for the v2 clarity entry.
// The grader runs this file with Node. Its job is small and exact:
// stage the playable game plus its four screenshots into the output
// directory, then ask the vendored library to summarise that staged
// tree as dossier.json for the judges.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// These limits restate the bounty gate. Text size is the one that
// shapes the dossier itself; the others simply stop us handing in
// something the scorer would reject on sight.
const gate: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const staged: string[] = [];

function copyIntoOutput(folder: string): void {
  const source = join(here, folder);
  if (!existsSync(source)) {
    throw new Error(`twin-town: missing ${folder}/ beside main.ts`);
  }
  cpSync(source, join(destination, folder), { recursive: true });
  staged.push(folder);
}

mkdirSync(destination, { recursive: true });
copyIntoOutput("game");
copyIntoOutput("screenshots");

const dossierText = buildDossier(destination, gate);
writeFileSync(join(destination, "dossier.json"), dossierText);

const mebibytes = (dossierText.length / 1048576).toFixed(3);
console.log(
  `twin-town: staged ${staged.join(" + ")}, dossier.json ${dossierText.length} bytes (${mebibytes} MiB)`,
);
