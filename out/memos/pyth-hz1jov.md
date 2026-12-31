# Due-Diligence Memo — Pyth Network (PYTH)

**Network:** Solana · **Mint:** `HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3`
**Generated:** 2026-12-31T04:39:38.244Z · **Input:** `HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3`
**Links:** [GeckoTerminal](https://www.geckoterminal.com/solana/tokens/HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3) · [CoinGecko](https://www.coingecko.com/en/coins/pyth-network) · [Solscan](https://solscan.io/token/HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3)

**数据完整度：4/5** — 缺失：Holder concentration
> ⚠️ 关键数据缺失，风险等级后带“（数据不完整）”标记：高分不等于低风险，请先看“Data gaps”和缺失项再判断。

---

## Verdict

**Diligence score: 83/100 — MEDIUM (INCOMPLETE DATA) risk**
(scored 62/75 on available components)

**Red flags:** none detected from available data.

**Valuation vs watchlist peers:** Richly valued vs watchlist peers (FDV 4.18× peer median, 24h volume 1.04× peer median).

> This memo is automated research, not financial advice. Figures are a snapshot at generation time.

## Key metrics

| Metric | Value | Source |
|---|---|---|
| Price | $0.041362 | [CoinGecko](https://www.coingecko.com/en/coins/pyth-network) |
| 24h change | +11.76% | CoinGecko market_data.price_change_percentage_24h |
| 24h volume | $16.60M | CoinGecko market_data.total_volume.usd |
| Market cap | $325.82M | CoinGecko market_data.market_cap.usd |
| FDV | $413.74M | CoinGecko market_data.fully_diluted_valuation.usd |
| Circulating supply | 7,874,957,668 | CoinGecko market_data |
| Total supply | 9,999,957,668 | Solana RPC getTokenSupply |
| Market-cap rank | #114 | CoinGecko |
| Top-pool liquidity | $255.46K | GeckoTerminal top pool reserve_in_usd |
| Top pool | PYTH / SOL 0.25% (9n3dSL…aXaC) | GeckoTerminal pool detail (Data by CoinGecko API) |
| Pool age | 2.9y | pool created 2024-02-08T02:04:35Z |
| 24h txns (top pool) | 2,022 | GeckoTerminal pool transactions.h24 |

*Data by CoinGecko API.*

## Holder concentration

**Unavailable:** Solana RPC getTokenLargestAccounts: Rate limit exceeded. To obtain higher limits, please request a personal token or a dedicated node: https://crypto.allnodes.com/publicnode (code -32005).
The public Solana RPC rate-limits `getTokenLargestAccounts`; the holder component was excluded from the score rather than estimated.

## Security flags (on-chain)

- **Mint authority:** REVOKED ✅
- **Freeze authority:** REVOKED ✅
- Source: Solana RPC getAccountInfo (mint account, parsed on-chain). Parsed directly from the mint account on Solana.

## Score breakdown

| Component | Points | Detail |
|---|---|---|
| Liquidity (top pool reserve) | 20/25 | top-pool reserve $255.5K |
| Holder concentration (top 10) | n/a (excluded) | holder data unavailable (public RPC limit) |
| Mint / freeze authorities | 20/20 | mint revoked (+12), freeze revoked (+8) |
| Pool age | 10/10 | top pool is 1057 days old |
| Turnover (24h volume / FDV) | 6/10 | 24h volume is 4.01% of FDV |
| Price stability (24h) | 6/10 | 24h change +11.76% |

**Total: 62/75 → normalized 83/100 (MEDIUM (INCOMPLETE DATA) risk)**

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