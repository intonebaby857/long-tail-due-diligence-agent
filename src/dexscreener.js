// DexScreener public API — supplementary source only.
// Used as a fallback for top-pool liquidity and pool age when
// GeckoTerminal has no pool data for a token, and to cross-check
// price / 24h change. No key required. Figures from here are
// labelled as DexScreener in the memo, never mixed into the
// CoinGecko-attributed numbers.

import { fetchJSON, createThrottler } from './http.js';

export class DexScreener {
  constructor() {
    this.throttle = createThrottler(500);
  }

  async pairsByToken(address) {
    await this.throttle();
    try {
      const d = await fetchJSON(
        `https://api.dexscreener.com/latest/dex/tokens/${address}`,
        { label: 'DexScreener pairs' },
      );
      return d.pairs || [];
    } catch {
      return [];
    }
  }
}
