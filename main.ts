import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const generatorPath = join(dirname(fileURLToPath(import.meta.url)), "generator.js");
const { generateEntry } = require(generatorPath) as {
  generateEntry: () => string;
};

const entry: string = generateEntry();

if (typeof entry !== "string" || entry.length < 1 || entry.length > 200) {
  throw new Error(
    `Entry must be 1-200 characters, got ${typeof entry === "string" ? entry.length : typeof entry}.`,
  );
}

if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line.");
}

if (entry.trim() !== entry) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry + "\n", "utf8");

console.log(entry);
console.log(`Wrote ${entry.length} characters to ${outputPath}`);
