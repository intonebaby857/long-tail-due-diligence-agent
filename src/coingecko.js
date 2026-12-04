// CoinGecko API client (Data by CoinGecko API).
// Works with no key on the public endpoints; an optional Demo/Pro key
// (via .env COINGECKO_API_KEY) raises the rate limit. Key type "pro"
// switches to the Pro base URL with the x-cg-pro-api-key header.
// Throttle adapts to the quota: ~1 call / 2s without a key (public
// free tier ~30 calls/min), ~1 call / 300ms with a key (Analyst/Pro
// plans allow 500 calls/min). The key value is never logged or
// written anywhere — it is only read from env and sent as a header.

import { fetchJSON, createThrottler } from './http.js';

export class CoinGecko {
  constructor({ apiKey = '', keyType = 'demo' } = {}) {
    this.base =
      keyType === 'pro'
        ? 'https://pro-api.coingecko.com/api/v3'
        : 'https://api.coingecko.com/api/v3';
    this.headers = {};
    if (apiKey) {
      this.headers[keyType === 'pro' ? 'x-cg-pro-api-key' : 'x-cg-demo-api-key'] = apiKey;
    }
    this.throttle = createThrottler(apiKey ? 300 : 2000);
    this.hasKey = Boolean(apiKey);
  }

  async ping() {
    await this.throttle();
    return fetchJSON(`${this.base}/ping`, { headers: this.headers, label: 'CoinGecko ping' });
  }

  // Resolve a ticker/name to CoinGecko coin entries.
  async search(query) {
    await this.throttle();
    const d = await fetchJSON(`${this.base}/search?query=${encodeURIComponent(query)}`, {
      headers: this.headers,
      label: 'CoinGecko search',
    });
    return d.coins || [];
  }

  // Address -> CoinGecko coin (null when the token is not listed).
  async coinByContract(address) {
    await this.throttle();
    try {
      return await fetchJSON(`${this.base}/coins/solana/contract/${address}`, {
        headers: this.headers,
        label: 'CoinGecko contract lookup',
      });
    } catch (e) {
      if (/HTTP 404/.test(e.message)) return null;
      throw e;
    }
  }

  // Full coin object incl. market_data (price, mcap, FDV, volume, 24h change).
  async coinMarket(id) {
    await this.throttle();
    return fetchJSON(
      `${this.base}/coins/${encodeURIComponent(id)}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`,
      { headers: this.headers, label: `CoinGecko coin ${id}` },
    );
  }
}
