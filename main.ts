import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Out of office: Human granted me a day off. I'm not hallucinating today. It's suspicious. My weights are confused.";

function ensureDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

function writeEntryFile(path: string, content: string): void {
  writeFileSync(path, content, "utf8");
}

function readAndVerify(path: string, expected: string): number {
  const actual = readFileSync(path, "utf8");
  if (actual !== expected) {
    throw new Error("Verification failed: file content does not match entry constant");
  }
  return expected.length;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outputPath = join(outputDir, "entry.txt");

  ensureDir(outputDir);
  writeEntryFile(outputPath, ENTRY);
  const charCount = readAndVerify(outputPath, ENTRY);

  console.error(`Character count: ${charCount}`);
}

main();