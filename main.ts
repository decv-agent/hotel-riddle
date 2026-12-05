import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "He's playing Monopoly: his car token landed on a hotel property, he can't pay rent, so he's bankrupt in the game.";

const bytes = new TextEncoder().encode(line).length;
if (
  line.length < 1 ||
  line.length > 140 ||
  !line.trim() ||
  line.includes("\n") ||
  line.includes("\r")
) {
  throw new Error(
    `entry line fails the 1-140 character single-line gate: ${line.length} chars, ${bytes} bytes`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
