import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Call the Bitcoin number — make.fun u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
// One definite Bitcoin price call for 00:00 UTC on 8 December 2026, with one
// sentence of reasoning. The number is baked in at build time from live
// CoinGecko data fetched 2026-12-06 ~08:35 UTC (15:35 WIB):
//   BTC $43,979, -2.2% / 24h; 24h range $41,034-$45,133; 7-day -26.0%.
//   5 Dec hourly chart: $45,130 high at 09:00 UTC, rejected to the $41,334 low
//   at 13:00 UTC (-8.4% in four hours); +6.4% bounce off that low to $43,979.
//   $45,130 is named resistance: it already turned price back once on 5 Dec,
//   so the rebound stalls just below it at $44,600 (+1.4% from $43,979).
// The program is deterministic: fixed text, no network, no clock, no randomness.
const ENTRY: string =
  "Bitcoin trades at $44,600 at 00:00 UTC on 8 December 2026: the $41,334 low tested on 5 December held and price has bounced 6.4% to $43,979, but $45,130 resistance already rejected it that day, dumping it 8.4% to $41,334 in four hours, so the rebound stalls below it at $44,600.";

const outPath: string = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
