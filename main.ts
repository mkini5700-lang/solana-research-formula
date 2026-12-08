// The Daily Solana Research Formula — make.fun entry.
//
// The program writes one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). A practical AI workflow formula for automating daily Solana market research and alerting.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "1) Pull CoinGecko prices, Helius on-chain flows, and X sentiment at 07:00 UTC. 2) Rank tokens by 24h DEX volume change and new-wallet inflow. 3) Flag only moves >15% with volume >$1M and a named catalyst. 4) Draft the alert, dedupe by token+signal for 24h, and send the top three to Telegram; log every alert for the next morning's review.";

// The gate only accepts 1 to 600 characters on a single line, so refuse
// to write anything else.
if ([...LINE].length < 1 || [...LINE].length > 600) {
  throw new Error(`line is ${[...LINE].length} characters, not 1-600`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
