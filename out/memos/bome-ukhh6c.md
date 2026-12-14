# Due-Diligence Memo — BOOK OF MEME (BOME)

**Network:** Solana · **Mint:** `ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82`
**Generated:** 2026-12-14T11:58:32.391Z · **Input:** `BOME`
**Links:** [GeckoTerminal](https://www.geckoterminal.com/solana/tokens/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82) · [CoinGecko](https://www.coingecko.com/en/coins/book-of-meme) · [Solscan](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82)

**数据完整度：4/5** — 缺失：Holder concentration
> ⚠️ 关键数据缺失，风险等级后带“（数据不完整）”标记：高分不等于低风险，请先看“Data gaps”和缺失项再判断。

---

## Verdict

**Diligence score: 95/100 — MEDIUM (INCOMPLETE DATA) risk**
(scored 71/75 on available components)

**Red flags:** none detected from available data.

**Valuation vs watchlist peers:** In line with peer median FDV (FDV 0.51× peer median, 24h volume 0.07× peer median).

> This memo is automated research, not financial advice. Figures are a snapshot at generation time.

## Key metrics

| Metric | Value | Source |
|---|---|---|
| Price | $0.00041 | [CoinGecko](https://www.coingecko.com/en/coins/book-of-meme) |
| 24h change | -2.29% | DexScreener pair priceChange.h24 (fallback) |
| 24h volume | $343.08K | GeckoTerminal token volume_usd.h24 |
| Market cap | $28.28M | GeckoTerminal token market_cap_usd |
| FDV | $28.22M | GeckoTerminal token fdv_usd |
| Circulating supply | n/a | CoinGecko market_data |
| Total supply | 68,866,779,439 | Solana RPC getTokenSupply |
| Market-cap rank | n/a | CoinGecko |
| Top-pool liquidity | $8.01M | GeckoTerminal top pool reserve_in_usd |
| Top pool | BOME / SOL (DSUvc5…srmt) | GeckoTerminal pool detail (Data by CoinGecko API) |
| Pool age | 227d | pool created 2026-05-01T00:03:46Z |
| 24h txns (top pool) | 2,651 | GeckoTerminal pool transactions.h24 |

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
| Liquidity (top pool reserve) | 25/25 | top-pool reserve $8.01M |
| Holder concentration (top 10) | n/a (excluded) | holder data unavailable (public RPC limit) |
| Mint / freeze authorities | 20/20 | mint revoked (+12), freeze revoked (+8) |
| Pool age | 10/10 | top pool is 227 days old |
| Turnover (24h volume / FDV) | 6/10 | 24h volume is 1.22% of FDV |
| Price stability (24h) | 10/10 | 24h change -2.29% |

**Total: 71/75 → normalized 95/100 (MEDIUM (INCOMPLETE DATA) risk)**

Risk bands: ≥75 LOW · 55–74 MEDIUM · 35–54 HIGH · <35 EXTREME. The score is a screening signal, not a buy/sell recommendation.

## Data gaps

- CoinGecko market data: CoinGecko coin book-of-meme: HTTP 429
- Holder concentration unavailable — public RPC restricts getTokenLargestAccounts

## Methodology & limits

- Market figures come from the CoinGecko API (`/coins` market data) with GeckoTerminal (CoinGecko on-chain API) as the source for pool-level data and as fallback.
- On-chain figures come from Solana JSON-RPC read-only calls (`getTokenSupply`, `getAccountInfo`, `getTokenLargestAccounts`) against a public endpoint; no wallet or signing is involved.
- DexScreener is used only as a fallback for pool liquidity/age when GeckoTerminal has no pool data.
- Holder concentration counts DEX pool accounts among top holders; treat the top-10 share as an upper bound on insider concentration.
- Peer medians are computed from the watchlist run and only appear in watchlist memos.

---
*Data by CoinGecko API · On-chain data via Solana public RPC · Not financial advice.*