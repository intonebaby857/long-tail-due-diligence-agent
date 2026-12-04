# Long-Tail Token Due-Diligence Agent

A CLI + static dashboard that turns any Solana token into a **structured
due-diligence memo**: price, liquidity, FDV/market cap, pool age, holder
concentration, mint/freeze authorities, peer comparison — and a
transparent risk/valuation score. Every figure is linked to its source.

Built for the **Long Tail × CoinGecko hackathon, AI Agents track**
(Dec 1–15, 2026). The problem it solves: long-tail Solana tokens are
where retail gets hurt — thin liquidity, concentrated holders, live mint
authority — and that information is scattered across four different
places. This agent pulls it together in one command.

## Quick start

```bash
# Node >= 20, no dependencies to install (pure Node, global fetch)
node cli.js DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263   # by mint address
node cli.js BONK                                           # by ticker
node cli.js --watchlist data/watchlist.sample.json         # daily board
```

Output goes to `out/`:

- `out/memos/<token>.md` — the due-diligence memo (Markdown)
- `out/memos/<token>.html` — the same memo as a web page
- `out/leaderboard.json` — ranked watchlist with peer medians
- `out/index.html` — static dashboard (open it in any browser)

## Setup

```bash
cp .env.example .env   # optional — everything below is optional
```

| Variable | What it does |
|---|---|
| `COINGECKO_API_KEY` | Free Demo key or Pro key. Without it the agent uses the public `api.coingecko.com` endpoints and throttles itself to stay inside the free limit (~30 calls/min). |
| `COINGECKO_API_KEY_TYPE` | `demo` (default) or `pro`. |
| `SOLANA_RPC_URL` | JSON-RPC endpoint for read-only calls. Default: public `https://api.mainnet-beta.solana.com`. |
| `OUT_DIR` | Output directory (default: `out`). |

No wallet, no signing, no SOL, no account registration.

## How CoinGecko API is used

CoinGecko is the core data layer of this product — every market figure
in every memo comes from it, and every place data is displayed carries
the attribution **"Data by CoinGecko API"**.

| Endpoint | What it powers |
|---|---|
| `GET /api/v3/ping` | Health check. |
| `GET /api/v3/search?query=` | Ticker → CoinGecko coin id (e.g. `BONK` → `bonk`). |
| `GET /api/v3/coins/solana/contract/{address}` | Mint address → CoinGecko coin (cross-check / identity). |
| `GET /api/v3/coins/{id}` (`market_data`) | Price, 24h change, 24h volume, market cap, FDV, circulating supply, market-cap rank. |
| GeckoTerminal `GET /api/v2/networks/solana/tokens/{address}` | On-chain price, FDV, market cap, 24h volume, top pools, CoinGecko coin id. |
| GeckoTerminal `GET /api/v2/networks/solana/pools/{pool}` | Top-pool reserve (liquidity), volume, price changes, transactions, pool creation date. |
| GeckoTerminal `GET /api/v2/search/pools?query=` | Ticker → pools fallback when CoinGecko has no listing. |

When CoinGecko and GeckoTerminal disagree, CoinGecko market data wins;
GeckoTerminal is the source for pool-level data and the fallback for
unlisted tokens. DexScreener is used only as a fallback for pool
liquidity/age when GeckoTerminal has no pool data, and is labelled as
such — never mixed into CoinGecko-attributed numbers.

## How Solana is used

Solana integration is **substantive and read-only** — it is not a
displayed price feed, it is on-chain verification the agent computes
itself:

| Call | What it proves |
|---|---|
| `getTokenSupply` | Total supply / decimals, cross-checked against the GeckoTerminal figure. |
| `getAccountInfo` (mint account) | The 82-byte mint account is parsed on-device: **mint authority** and **freeze authority** (present vs revoked). A live mint authority means new tokens can still be minted — a first-order risk flag. |
| `getTokenLargestAccounts` | Top-10 holder concentration (share of total supply). |

No wallet is created, nothing is signed, no SOL is spent. The RPC
endpoint is configurable (`SOLANA_RPC_URL`); the default public
endpoint rate-limits `getTokenLargestAccounts` hard, so the agent
retries with backoff and, if it still fails, **excludes the holder
component from the score and says so in the memo** instead of
estimating it.

## Scoring model

Six transparent components, 100 points when all data is available.
Missing components are excluded and the score is normalized over what
could be measured.

| Component | Max | Rule |
|---|---|---|
| Liquidity (top-pool reserve) | 25 | log scale: <$10K 0 · $10–50K 8 · $50–250K 15 · $250K–1M 20 · ≥$1M 25 |
| Holder concentration (top 10) | 25 | >60% 0 · 50–60% 5 · 40–50% 10 · 30–40% 15 · 20–30% 20 · <20% 25 |
| Mint / freeze authorities | 20 | mint revoked 12 · freeze revoked 8 |
| Pool age | 10 | <7d 0 · 7–30d 3 · 30–180d 6 · >180d 10 |
| Turnover (24h volume / FDV) | 10 | <0.1% 0 · 0.1–1% 3 · 1–5% 6 · 5–20% 8 · >20% 10 |
| Price stability (24h) | 10 | >50% move 0 · 25–50% 3 · 10–25% 6 · <10% 10 |

Risk bands: **≥75 LOW · 55–74 MEDIUM · 35–54 HIGH · <35 EXTREME**.
Watchlist runs add a peer comparison: each token's FDV and 24h volume
against the watchlist median ("richly valued" / "in line" / "below
median"). The score is a screening signal, not a buy/sell
recommendation — the memo says so on every page.

## Screenshots

![CLI run](docs/screenshots/cli-memo.png)
*CLI run: `node cli.js BONK` → Score 84/100 (LOW risk).*

![Leaderboard dashboard](docs/screenshots/dashboard.png)
*Leaderboard dashboard: 10-token watchlist with price, 24h change, liquidity, FDV, score and risk band.*

![Per-token memo](docs/screenshots/memo-page.png)
*Per-token memo page (BONK): 84/100 LOW RISK, verdict, and a key-metrics table with sources.*

![Security flags](docs/screenshots/flags.png)
*Security flags: mint and freeze authorities REVOKED, with the score breakdown (63/75 → 84/100).*

[Watch the demo video (39s)](docs/demo.mp4)

## Architecture

```
cli.js                  entry: single token | --watchlist
src/
  env.js                .env parsing (no secrets in code)
  http.js               fetch + retries + per-host throttling
  coingecko.js          CoinGecko API client (optional key)
  geckoterminal.js      GeckoTerminal on-chain API client
  solana.js             Solana JSON-RPC client + mint parser
  dexscreener.js        DexScreener fallback client
  analyze.js            resolve input, merge sources -> report
  scoring.js            transparent 100-point model + peer medians
  memo.js               Markdown memo generator (sourced figures)
  dashboard.js          static HTML: leaderboard + memo pages
  watchlist.js          daily runner: analyze -> rank -> write
data/
  watchlist.sample.json 10-token demo list (addresses verified via
                        CoinGecko platform registry, 2026-12-04)
out/                    generated memos, leaderboard, dashboard
```

## Known limits (honest)

- **Holder concentration** depends on the public Solana RPC, which
  rate-limits `getTokenLargestAccounts`. On the default endpoint it
  often returns 429; the memo then marks the component unavailable
  and normalizes the score. A dedicated RPC URL (`SOLANA_RPC_URL`)
  fixes it.
- **CoinGecko free tier** is ~10–30 calls/min without a key; the agent
  throttles to ~1 CoinGecko call / 2s, so a 40-token watchlist run
  takes several minutes. A free Demo key raises the limit.
- **Top-10 holder share includes DEX pool accounts**, so it is an
  upper bound on insider concentration — the memo says this.
- Top-pool reserve is used as the liquidity proxy; multi-pool
  aggregation is a future improvement.

## License

MIT.
