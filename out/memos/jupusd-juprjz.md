# Due-Diligence Memo — Jupiter USD (JUPUSD)

**Network:** Solana · **Mint:** `JuprjznTrTSp2UFa3ZBUFgwdAmtZCq4MQCwysN55USD`
**Generated:** 2026-12-14T11:57:14.960Z · **Input:** `JUP`
**Links:** [GeckoTerminal](https://www.geckoterminal.com/solana/tokens/JuprjznTrTSp2UFa3ZBUFgwdAmtZCq4MQCwysN55USD) · [CoinGecko](https://www.coingecko.com/en/coins/jupusd) · [Solscan](https://solscan.io/token/JuprjznTrTSp2UFa3ZBUFgwdAmtZCq4MQCwysN55USD)

**数据完整度：4/5** — 缺失：Holder concentration
> ⚠️ 关键数据缺失，风险等级后带“（数据不完整）”标记：高分不等于低风险，请先看“Data gaps”和缺失项再判断。

---

## Verdict

**Diligence score: 73/100 — HIGH (INCOMPLETE DATA) risk**
(scored 55/75 on available components)

**Red flags:**

- ⚠️ **MINT_AUTHORITY_ACTIVE** — Mint authority is still active — new tokens can be minted.
- ⚠️ **FREEZE_AUTHORITY_ACTIVE** — Freeze authority is still active — token accounts can be frozen.

**Valuation vs watchlist peers:** In line with peer median FDV (FDV 0.67× peer median, 24h volume 1.81× peer median).

> This memo is automated research, not financial advice. Figures are a snapshot at generation time.

## Key metrics

| Metric | Value | Source |
|---|---|---|
| Price | $0.998889 | [CoinGecko](https://www.coingecko.com/en/coins/jupusd) |
| 24h change | +0.03% | DexScreener pair priceChange.h24 (fallback) |
| 24h volume | $8.81M | GeckoTerminal token volume_usd.h24 |
| Market cap | $37.05M | GeckoTerminal token market_cap_usd |
| FDV | $37.05M | GeckoTerminal token fdv_usd |
| Circulating supply | n/a | CoinGecko market_data |
| Total supply | 37,095,930 | Solana RPC getTokenSupply |
| Market-cap rank | n/a | CoinGecko |
| Top-pool liquidity | $3.86M | GeckoTerminal top pool reserve_in_usd |
| Top pool | JupUSD / USDC (4tgA77…zPau) | GeckoTerminal pool detail (Data by CoinGecko API) |
| Pool age | 343d | pool created 2026-01-05T16:05:12Z |
| 24h txns (top pool) | 4,375 | GeckoTerminal pool transactions.h24 |

*Data by CoinGecko API.*

## Holder concentration

**Unavailable:** Solana RPC getTokenLargestAccounts: Rate limit exceeded. To obtain higher limits, please request a personal token or a dedicated node: https://www.allnodes.com/publicnode (code -32005).
The public Solana RPC rate-limits `getTokenLargestAccounts`; the holder component was excluded from the score rather than estimated.

## Security flags (on-chain)

- **Mint authority:** ACTIVE ⚠️ (`CkzLnD9r4d4ZZofsgNVo2VNunxDmte5YJ4vfAgMfBZNA`)
- **Freeze authority:** ACTIVE ⚠️ (`CkzLnD9r4d4ZZofsgNVo2VNunxDmte5YJ4vfAgMfBZNA`)
- Source: Solana RPC getAccountInfo (mint account, parsed on-chain). Parsed directly from the mint account on Solana.

## Score breakdown

| Component | Points | Detail |
|---|---|---|
| Liquidity (top pool reserve) | 25/25 | top-pool reserve $3.86M |
| Holder concentration (top 10) | n/a (excluded) | holder data unavailable (public RPC limit) |
| Mint / freeze authorities | 0/20 | mint ACTIVE (+0), freeze ACTIVE (+0) |
| Pool age | 10/10 | top pool is 343 days old |
| Turnover (24h volume / FDV) | 10/10 | 24h volume is 23.77% of FDV |
| Price stability (24h) | 10/10 | 24h change +0.03% |

**Total: 55/75 → normalized 73/100 (HIGH (INCOMPLETE DATA) risk)**

Risk bands: ≥75 LOW · 55–74 MEDIUM · 35–54 HIGH · <35 EXTREME. The score is a screening signal, not a buy/sell recommendation.

## Data gaps

- CoinGecko market data: CoinGecko coin jupiter-exchange-solana: HTTP 429
- Holder concentration unavailable — public RPC restricts getTokenLargestAccounts

## Methodology & limits

- Market figures come from the CoinGecko API (`/coins` market data) with GeckoTerminal (CoinGecko on-chain API) as the source for pool-level data and as fallback.
- On-chain figures come from Solana JSON-RPC read-only calls (`getTokenSupply`, `getAccountInfo`, `getTokenLargestAccounts`) against a public endpoint; no wallet or signing is involved.
- DexScreener is used only as a fallback for pool liquidity/age when GeckoTerminal has no pool data.
- Holder concentration counts DEX pool accounts among top holders; treat the top-10 share as an upper bound on insider concentration.
- Peer medians are computed from the watchlist run and only appear in watchlist memos.

---
*Data by CoinGecko API · On-chain data via Solana public RPC · Not financial advice.*