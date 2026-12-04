#!/usr/bin/env node
// Long-tail Solana token due-diligence agent.
//   node cli.js <mint-address|ticker> [--out DIR]
//   node cli.js --watchlist data/watchlist.sample.json [--out DIR]
// Data by CoinGecko API. No wallet, no signing, no SOL required.

import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { writeFileSync, mkdirSync } from 'node:fs';
import { getConfig } from './src/env.js';
import { CoinGecko } from './src/coingecko.js';
import { GeckoTerminal } from './src/geckoterminal.js';
import { SolanaRpc } from './src/solana.js';
import { DexScreener } from './src/dexscreener.js';
import { analyzeToken } from './src/analyze.js';
import { scoreToken } from './src/scoring.js';
import { generateMemo, slugFor } from './src/memo.js';
import { memoPageHtml } from './src/dashboard.js';
import { runWatchlist } from './src/watchlist.js';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const config = getConfig(rootDir);

function help() {
  console.log(`Long-tail Solana token due-diligence agent
Data by CoinGecko API.

Usage:
  node cli.js <mint-address|ticker> [--out DIR]
      One token -> structured due-diligence memo (md + html) in DIR.
  node cli.js --watchlist <file.json> [--out DIR]
      Run a watchlist -> leaderboard + per-token memos + dashboard index.
  node cli.js --help

Options (also via .env):
  COINGECKO_API_KEY     optional Demo/Pro key (raises rate limits)
  SOLANA_RPC_URL        JSON-RPC endpoint (default: public mainnet-beta)
  OUT_DIR               output directory (default: out)

Examples:
  node cli.js DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263
  node cli.js BONK
  node cli.js --watchlist data/watchlist.sample.json
`);
}

function parseArgs(argv) {
  const args = { positional: [], watchlist: null, out: config.outDir };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--watchlist') args.watchlist = argv[++i];
    else if (a === '--out') args.out = argv[++i];
    else if (a.startsWith('--')) throw new Error(`Unknown option: ${a}`);
    else args.positional.push(a);
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) return help();

  const clients = {
    cg: new CoinGecko({ apiKey: config.coingeckoApiKey, keyType: config.coingeckoKeyType }),
    gt: new GeckoTerminal(),
    rpc: new SolanaRpc(config.solanaRpcUrl),
    ds: new DexScreener(),
  };
  const outDir = path.resolve(rootDir, args.out);
  mkdirSync(outDir, { recursive: true });

  if (args.watchlist) {
    await runWatchlist(path.resolve(rootDir, args.watchlist), outDir, clients);
    return;
  }

  const input = args.positional[0];
  if (!input) {
    help();
    process.exit(1);
  }

  console.log(`Analyzing ${input} ...`);
  const report = await analyzeToken(input, clients);
  const score = scoreToken(report);
  const slug = slugFor(report);
  const memo = generateMemo(report, score);
  const memosDir = path.join(outDir, 'memos');
  mkdirSync(memosDir, { recursive: true });
  writeFileSync(path.join(memosDir, `${slug}.md`), memo);
  writeFileSync(path.join(memosDir, `${slug}.html`), memoPageHtml(report, score, memo));

  console.log(`\n${report.name} (${report.symbol}) — ${report.address}`);
  console.log(`Score: ${score.normalized}/100 (${score.bandLabel || score.band} risk) — scored ${score.total}/${score.maxPossible}`);
  if (score.completeness) {
    console.log(`Data completeness: ${score.completeness.available}/${score.completeness.total}${score.completeness.missing.length ? ` — missing: ${score.completeness.missing.join(', ')}` : ''}`);
  }
  for (const f of score.flags) console.log(`  ⚠️ ${f.code}: ${f.text}`);
  if (report.missing.length) {
    console.log('Data gaps:');
    for (const m of report.missing) console.log(`  - ${m}`);
  }
  console.log(`Memo: ${path.join(memosDir, `${slug}.md`)}`);
}

main().catch((e) => {
  console.error(e.stack || `Error: ${e.message}`);
  process.exit(1);
});
