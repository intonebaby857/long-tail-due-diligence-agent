// Watchlist runner: analyzes every token in a watchlist file, computes
// peer medians (FDV / volume / liquidity), re-scores with the peer
// comparison, and writes leaderboard.json + per-token memos (md + html)
// + the static dashboard index.html into the output directory.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { analyzeToken } from './analyze.js';
import { scoreToken, peerMedians } from './scoring.js';
import { generateMemo, slugFor } from './memo.js';
import { memoPageHtml, indexHtml } from './dashboard.js';
import { sleep } from './http.js';

export async function runWatchlist(watchlistPath, outDir, clients) {
  const wl = JSON.parse(readFileSync(watchlistPath, 'utf8'));
  const tokens = wl.tokens || [];
  const results = [];

  for (let i = 0; i < tokens.length; i++) {
    const entry = tokens[i];
    const label = entry.label || entry.input;
    console.log(`\n[${i + 1}/${tokens.length}] ${label} ...`);
    try {
      const report = await analyzeToken(entry.input, clients);
      const score = scoreToken(report);
      results.push({ entry, report, score });
      console.log(
        `  ${report.symbol} price ${report.priceUsd ?? 'n/a'} · FDV ${report.fdv ?? 'n/a'} · score ${score.normalized} (${score.bandLabel || score.band}) · completeness ${score.completeness?.available ?? '?'}/${score.completeness?.total ?? '?'}`,
      );
    } catch (e) {
      console.log(`  FAILED: ${e.message}`);
      results.push({ entry, error: e.message });
    }
    if (i < tokens.length - 1) await sleep(2500);
  }

  const ok = results.filter((r) => r.report);
  const peers = peerMedians(ok.map((r) => r.report));
  for (const r of ok) r.score = scoreToken(r.report, peers);
  ok.sort((a, b) => b.score.normalized - a.score.normalized);

  const memosDir = path.join(outDir, 'memos');
  mkdirSync(memosDir, { recursive: true });

  const rows = [];
  for (const r of ok) {
    const slug = slugFor(r.report);
    const memo = generateMemo(r.report, r.score);
    writeFileSync(path.join(memosDir, `${slug}.md`), memo);
    writeFileSync(path.join(memosDir, `${slug}.html`), memoPageHtml(r.report, r.score, memo));
    rows.push({
      slug,
      name: r.report.name,
      symbol: r.report.symbol,
      address: r.report.address,
      priceUsd: r.report.priceUsd,
      priceChange24h: r.report.priceChange24h,
      liquidityUsd: r.report.liquidityUsd,
      fdv: r.report.fdv,
      volume24h: r.report.volume24h,
      score: r.score.normalized,
      band: r.score.band,
      // bandLabel carries the "（数据不完整）" marker when key data is
      // missing — the leaderboard must not show a plain LOW for a
      // score computed on partial data.
      bandLabel: r.score.bandLabel || r.score.band,
      completeness: r.score.completeness
        ? {
            available: r.score.completeness.available,
            total: r.score.completeness.total,
            missing: r.score.completeness.missing,
          }
        : null,
      flags: r.score.flags.map((f) => f.code),
    });
  }

  const generatedAt = new Date().toISOString();
  writeFileSync(
    path.join(outDir, 'leaderboard.json'),
    JSON.stringify({ generatedAt, watchlist: wl.name || null, peers, rows, failed: results.filter((r) => r.error).map((r) => ({ input: r.entry.input, error: r.error })) }, null, 2),
  );
  writeFileSync(path.join(outDir, 'index.html'), indexHtml({ generatedAt, peers, rows }));

  console.log(`\nDone: ${ok.length}/${tokens.length} tokens analyzed.`);
  console.log(`Dashboard: ${path.join(outDir, 'index.html')}`);
  console.log(`Leaderboard JSON: ${path.join(outDir, 'leaderboard.json')}`);
  return { results, peers, rows, outDir };
}
