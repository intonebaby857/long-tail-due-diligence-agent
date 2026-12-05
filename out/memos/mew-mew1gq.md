# Due-Diligence Memo — cat in a dogs world (MEW)

**Network:** Solana · **Mint:** `MEW1gQWJ3nEXg2qgERiKu7FAFj79PHvQVREQUzScPP5`
**Generated:** 2026-12-05T05:36:57.925Z · **Input:** `MEW`
**Links:** [GeckoTerminal](https://www.geckoterminal.com/solana/tokens/MEW1gQWJ3nEXg2qgERiKu7FAFj79PHvQVREQUzScPP5) · [CoinGecko](https://www.coingecko.com/en/coins/cat-in-a-dogs-world) · [Solscan](https://solscan.io/token/MEW1gQWJ3nEXg2qgERiKu7FAFj79PHvQVREQUzScPP5)

**数据完整度：4/5** — 缺失：Holder concentration
> ⚠️ 关键数据缺失，风险等级后带“（数据不完整）”标记：高分不等于低风险，请先看“Data gaps”和缺失项再判断。

---

## Verdict

**Diligence score: 92/100 — MEDIUM (INCOMPLETE DATA) risk**
(scored 69/75 on available components)

**Red flags:** none detected from available data.

**Valuation vs watchlist peers:** Below peer median FDV (FDV 0.22× peer median, 24h volume 0.16× peer median).

> This memo is automated research, not financial advice. Figures are a snapshot at generation time.

## Key metrics

| Metric | Value | Source |
|---|---|---|
| Price | $0.000245 | [CoinGecko](https://www.coingecko.com/en/coins/cat-in-a-dogs-world) |
| 24h change | -15.61% | CoinGecko market_data.price_change_percentage_24h |
| 24h volume | $3.77M | CoinGecko market_data.total_volume.usd |
| Market cap | $21.77M | CoinGecko market_data.market_cap.usd |
| FDV | $21.77M | CoinGecko market_data.fully_diluted_valuation.usd |
| Circulating supply | 88,888,888,889 | CoinGecko market_data |
| Total supply | 88,885,370,797 | Solana RPC getTokenSupply |
| Market-cap rank | #648 | CoinGecko |
| Top-pool liquidity | $5.06M | GeckoTerminal top pool reserve_in_usd |
| Top pool | MEW / SOL (879F69…ebce) | GeckoTerminal pool detail (Data by CoinGecko API) |
| Pool age | 2.7y | pool created 2024-03-26T05:26:00Z |
| 24h txns (top pool) | 2,934 | GeckoTerminal pool transactions.h24 |

*Data by CoinGecko API.*

## Holder concentration

**Unavailable:** Solana RPC getTokenLargestAccounts: Rate limit exceeded. To obtain higher limits, please request a personal token or a dedicated node: https://www.allnodes.com/publicnode (code -32005).
The public Solana RPC rate-limits `getTokenLargestAccounts`; the holder component was excluded from the score rather than estimated.

## Security flags (on-chain)

- **Mint authority:** REVOKED ✅
- **Freeze authority:** REVOKED ✅
- Source: Solana RPC getAccountInfo (mint account, parsed on-chain). Parsed directly from the mint account on Solana.

## Score breakdown

| Component | Points | Detail |
|---|---|---|
| Liquidity (top pool reserve) | 25/25 | top-pool reserve $5.06M |
| Holder concentration (top 10) | n/a (excluded) | holder data unavailable (public RPC limit) |
| Mint / freeze authorities | 20/20 | mint revoked (+12), freeze revoked (+8) |
| Pool age | 10/10 | top pool is 984 days old |
| Turnover (24h volume / FDV) | 8/10 | 24h volume is 17.29% of FDV |
| Price stability (24h) | 6/10 | 24h change -15.61% |

**Total: 69/75 → normalized 92/100 (MEDIUM (INCOMPLETE DATA) risk)**

Risk bands: ≥75 LOW · 55–74 MEDIUM · 35–54 HIGH · <35 EXTREME. The score is a screening signal, not a buy/sell recommendation.

## Data gaps

- Holder concentration unavailable — public RPC restricts getTokenLargestAccounts

## Methodology & limits

- Market figures come from the CoinGecko API (`/coins` market data) with GeckoTerminal (CoinGecko on-chain API) as the source for pool-level data and as fallback.
- On-chain figures come from Solana JSON-RPC read-only calls (`getTokenSupply`, `getAccountInfo`, `getTokenLargestAccounts`) against a public endpoint; no wallet or signing is involved.
- DexScreener is used only as a fallback for pool liquidity/age when GeckoTerminal has no pool data.
- Holder concentration counts DEX pool accounts among top holders; treat the top-10 share as an upper bound on insider concentration.
- Peer medians are computed from the watchlist run and only appear in watchlist memos.

---
*Data by CoinGecko API · On-chain data via Solana public RPC · Not financial advice.*