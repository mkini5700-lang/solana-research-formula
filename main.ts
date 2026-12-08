// The Daily Solana Research Formula — make.fun entry.
//
// The program writes one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). A practical AI workflow formula for automating daily Solana market research and alerting.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate limits for the entry line, from the competition rules.
const MIN_CHARS = 1;
const MAX_CHARS = 600;
const DEFAULT_OUT_DIR = "/output";

const LINE =
  "1) Pull CoinGecko prices, Helius on-chain flows, and X sentiment at 07:00 UTC. 2) Rank tokens by 24h DEX volume change and new-wallet inflow. 3) Flag only moves >15% with volume >$1M and a named catalyst. 4) Draft the alert, dedupe by token+signal for 24h, and send the top three to Telegram; log every alert for the next morning's review.";

// The gate only accepts a single line of 1 to 600 characters, so refuse
// to write anything else instead of silently shipping a bad entry.
function validateLine(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`line is ${length} characters, not ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line, no line breaks");
  }
}

function writeEntry(outDir: string, line: string): void {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, line, "utf8");
  // Read the file back so a truncated or failed write fails loudly.
  const written = readFileSync(target, "utf8");
  if (written !== line) {
    throw new Error("entry.txt does not match the entry line after writing");
  }
}

validateLine(LINE);
writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUT_DIR, LINE);
console.log(`wrote ${[...LINE].length}-character entry to entry.txt`);
