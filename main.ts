// One sentence that makes a stranger smile.
// Writes exactly one sentence (142 chars) to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// The sentence is validated against the kit gate at runtime so a bad
// draft fails loudly here instead of silently failing the sealed scorer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "A stranger paid for my coffee and said, 'Only one rule: the next stranger pays it forward,' and 47 coffees later I am still the next stranger.";

function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  if (dir.trim().length === 0) throw new Error("MAKEFUN_OUTPUT_DIR is empty");
  return dir;
}

function validateGate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`gate: sentence is ${text.length} chars, must be 1-280`);
  }
  if (text.trim().length === 0) throw new Error("gate: sentence is blank");
  if (text.includes("\n")) throw new Error("gate: sentence must be a single line");
  if ((text.match(/\./g) || []).length !== 1 || !text.endsWith(".")) {
    throw new Error("gate: sentence must end with exactly one terminal period");
  }
  if (/https?:\/\//i.test(text) || /www\./i.test(text)) {
    throw new Error("gate: sentence must not contain links");
  }
  if (/[1-9A-HJ-NP-Za-km-z]{32,44}/.test(text)) {
    throw new Error("gate: sentence must not contain a wallet address");
  }
}

validateGate(SENTENCE);
const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
