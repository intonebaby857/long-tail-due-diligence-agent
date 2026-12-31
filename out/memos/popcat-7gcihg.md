# Due-Diligence Memo — Popcat (POPCAT)

**Network:** Solana · **Mint:** `7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr`
**Generated:** 2026-12-31T04:39:10.156Z · **Input:** `7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr`
**Links:** [GeckoTerminal](https://www.geckoterminal.com/solana/tokens/7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr) · [CoinGecko](https://www.coingecko.com/en/coins/popcat) · [Solscan](https://solscan.io/token/7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr)

**数据完整度：4/5** — 缺失：Holder concentration
> ⚠️ 关键数据缺失，风险等级后带“（数据不完整）”标记：高分不等于低风险，请先看“Data gaps”和缺失项再判断。

---

## Verdict

**Diligence score: 91/100 — MEDIUM (INCOMPLETE DATA) risk**
(scored 68/75 on available components)

**Red flags:**

- ⚠️ **HIGH_VOLATILITY_24H** — Price moved +36.5% in 24h.

**Valuation vs watchlist peers:** Below peer median FDV (FDV 0.31× peer median, 24h volume 0.96× peer median).

> This memo is automated research, not financial advice. Figures are a snapshot at generation time.

## Key metrics

| Metric | Value | Source |
|---|---|---|
| Price | $0.031735 | [CoinGecko](https://www.coingecko.com/en/coins/popcat) |
| 24h change | +36.48% | CoinGecko market_data.price_change_percentage_24h |
| 24h volume | $15.47M | CoinGecko market_data.total_volume.usd |
| Market cap | $31.08M | CoinGecko market_data.market_cap.usd |
| FDV | $31.08M | CoinGecko market_data.fully_diluted_valuation.usd |
| Circulating supply | 979,978,670 | CoinGecko market_data |
| Total supply | 979,929,696 | Solana RPC getTokenSupply |
| Market-cap rank | #512 | CoinGecko |
| Top-pool liquidity | $2.31M | GeckoTerminal top pool reserve_in_usd |
| Top pool | POPCAT / SOL (FRhB8L…LLMo) | GeckoTerminal pool detail (Data by CoinGecko API) |
| Pool age | 3.1y | pool created 2023-12-12T22:00:11Z |
| 24h txns (top pool) | 10,323 | GeckoTerminal pool transactions.h24 |

*Data by CoinGecko API.*

## Holder concentration

**Unavailable:** Solana RPC getTokenLargestAccounts: Request blocked (code -32602).
The public Solana RPC rate-limits `getTokenLargestAccounts`; the holder component was excluded from the score rather than estimated.

## Security flags (on-chain)

- **Mint authority:** REVOKED ✅
- **Freeze authority:** REVOKED ✅
- Source: Solana RPC getAccountInfo (mint account, parsed on-chain). Parsed directly from the mint account on Solana.

## Score breakdown

| Component | Points | Detail |
|---|---|---|
| Liquidity (top pool reserve) | 25/25 | top-pool reserve $2.31M |
| Holder concentration (top 10) | n/a (excluded) | holder data unavailable (public RPC limit) |
| Mint / freeze authorities | 20/20 | mint revoked (+12), freeze revoked (+8) |
| Pool age | 10/10 | top pool is 1114 days old |
| Turnover (24h volume / FDV) | 10/10 | 24h volume is 49.78% of FDV |
| Price stability (24h) | 3/10 | 24h change +36.48% |

**Total: 68/75 → normalized 91/100 (MEDIUM (INCOMPLETE DATA) risk)**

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