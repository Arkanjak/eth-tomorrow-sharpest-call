import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Call: ETH bounces tomorrow, reclaiming $1,420 after today's liquidation flush toward $1,243.",
  "A 12% intraday washout with funding near flat means leveraged longs are already cleared, so the marginal seller is exhausted; spot bids stacked at the 52-week-low zone plus short covering on any reclaim of $1,355, where late shorts from the flush sit underwater, should pull price back toward the breakdown shelf.",
  "Invalidation: a 4-hour close below $1,243 — that proves fresh spot supply, not a flush, and the bounce thesis is dead.",
].join(" ");

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", entry, "utf8");
  } catch {
    const dir = join(import.meta.dirname, "output");
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), entry, "utf8");
  }
}

writeEntry();
console.log(entry.length);
