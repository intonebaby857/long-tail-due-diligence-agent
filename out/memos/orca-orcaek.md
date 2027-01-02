# Due-Diligence Memo — Orca (ORCA)

**Network:** Solana · **Mint:** `orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE`
**Generated:** 2027-01-02T04:24:38.779Z · **Input:** `orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE`
**Links:** [GeckoTerminal](https://www.geckoterminal.com/solana/tokens/orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE) · [CoinGecko](https://www.coingecko.com/en/coins/orca) · [Solscan](https://solscan.io/token/orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE)

**数据完整度：4/5** — 缺失：Holder concentration
> ⚠️ 关键数据缺失，风险等级后带“（数据不完整）”标记：高分不等于低风险，请先看“Data gaps”和缺失项再判断。

---

## Verdict

**Diligence score: 75/100 — HIGH (INCOMPLETE DATA) risk**
(scored 56/75 on available components)

**Red flags:**

- ⚠️ **MINT_AUTHORITY_ACTIVE** — Mint authority is still active — new tokens can be minted.

**Valuation vs watchlist peers:** In line with peer median FDV (FDV 0.79× peer median, 24h volume 0.59× peer median).

> This memo is automated research, not financial advice. Figures are a snapshot at generation time.

## Key metrics

| Metric | Value | Source |
|---|---|---|
| Price | $0.933187 | [CoinGecko](https://www.coingecko.com/en/coins/orca) |
| 24h change | -7.71% | CoinGecko market_data.price_change_percentage_24h |
| 24h volume | $6.20M | CoinGecko market_data.total_volume.usd |
| Market cap | $56.74M | CoinGecko market_data.market_cap.usd |
| FDV | $69.99M | CoinGecko market_data.fully_diluted_valuation.usd |
| Circulating supply | 60,798,721 | CoinGecko market_data |
| Total supply | 74,999,490 | Solana RPC getTokenSupply |
| Market-cap rank | #335 | CoinGecko |
| Top-pool liquidity | $469.28K | GeckoTerminal top pool reserve_in_usd |
| Top pool | ORCA / SOL (Hxw77h…p1mG) | GeckoTerminal pool detail (Data by CoinGecko API) |
| Pool age | 3.0y | pool created 2024-01-04T20:53:02Z |
| 24h txns (top pool) | 3,059 | GeckoTerminal pool transactions.h24 |

*Data by CoinGecko API.*

## Holder concentration

**Unavailable:** Solana RPC getTokenLargestAccounts: Rate limit exceeded. To obtain higher limits, please request a personal token or a dedicated node: https://crypto.allnodes.com/publicnode (code -32005).
The public Solana RPC rate-limits `getTokenLargestAccounts`; the holder component was excluded from the score rather than estimated.

## Security flags (on-chain)

- **Mint authority:** ACTIVE ⚠️ (`GwH3Hiv5mACLX3ufTw1pFsrhSPon5tdw252DBs4Rx4PV`)
- **Freeze authority:** REVOKED ✅
- Source: Solana RPC getAccountInfo (mint account, parsed on-chain). Parsed directly from the mint account on Solana.

## Score breakdown

| Component | Points | Detail |
|---|---|---|
| Liquidity (top pool reserve) | 20/25 | top-pool reserve $469.3K |
| Holder concentration (top 10) | n/a (excluded) | holder data unavailable (public RPC limit) |
| Mint / freeze authorities | 8/20 | mint ACTIVE (+0), freeze revoked (+8) |
| Pool age | 10/10 | top pool is 1093 days old |
| Turnover (24h volume / FDV) | 8/10 | 24h volume is 8.87% of FDV |
| Price stability (24h) | 10/10 | 24h change -7.71% |

**Total: 56/75 → normalized 75/100 (HIGH (INCOMPLETE DATA) risk)**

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