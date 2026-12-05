# Due-Diligence Memo — Raydium (RAY)

**Network:** Solana · **Mint:** `4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R`
**Generated:** 2026-12-05T05:35:29.703Z · **Input:** `4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R`
**Links:** [GeckoTerminal](https://www.geckoterminal.com/solana/tokens/4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R) · [CoinGecko](https://www.coingecko.com/en/coins/raydium) · [Solscan](https://solscan.io/token/4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R)

**数据完整度：4/5** — 缺失：Holder concentration
> ⚠️ 关键数据缺失，风险等级后带“（数据不完整）”标记：高分不等于低风险，请先看“Data gaps”和缺失项再判断。

---

## Verdict

**Diligence score: 92/100 — MEDIUM (INCOMPLETE DATA) risk**
(scored 69/75 on available components)

**Red flags:** none detected from available data.

**Valuation vs watchlist peers:** Richly valued vs watchlist peers (FDV 6.13× peer median, 24h volume 1.87× peer median).

> This memo is automated research, not financial advice. Figures are a snapshot at generation time.

## Key metrics

| Metric | Value | Source |
|---|---|---|
| Price | $1.0950 | [CoinGecko](https://www.coingecko.com/en/coins/raydium) |
| 24h change | -12.87% | CoinGecko market_data.price_change_percentage_24h |
| 24h volume | $43.82M | CoinGecko market_data.total_volume.usd |
| Market cap | $295.91M | CoinGecko market_data.market_cap.usd |
| FDV | $608.34M | CoinGecko market_data.fully_diluted_valuation.usd |
| Circulating supply | 269,963,496 | CoinGecko market_data |
| Total supply | 554,997,253 | Solana RPC getTokenSupply |
| Market-cap rank | #117 | CoinGecko |
| Top-pool liquidity | $5.10M | GeckoTerminal top pool reserve_in_usd |
| Top pool | RAY / USDC (6UmmUi…o1mg) | GeckoTerminal pool detail (Data by CoinGecko API) |
| Pool age | 218d | pool created 2026-05-01T00:00:01Z |
| 24h txns (top pool) | 11,963 | GeckoTerminal pool transactions.h24 |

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
| Liquidity (top pool reserve) | 25/25 | top-pool reserve $5.10M |
| Holder concentration (top 10) | n/a (excluded) | holder data unavailable (public RPC limit) |
| Mint / freeze authorities | 20/20 | mint revoked (+12), freeze revoked (+8) |
| Pool age | 10/10 | top pool is 218 days old |
| Turnover (24h volume / FDV) | 8/10 | 24h volume is 7.20% of FDV |
| Price stability (24h) | 6/10 | 24h change -12.87% |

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