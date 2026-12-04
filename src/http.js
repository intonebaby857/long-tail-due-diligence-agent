// HTTP helpers: fetch with retries + per-host throttling.
// Used for every external call so the agent stays inside free-tier limits
// (CoinGecko public ~10-30 calls/min, GeckoTerminal ~30 calls/min).

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function fetchJSON(url, { headers = {}, retries = 3, timeoutMs = 20000, label = url } = {}) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), timeoutMs);
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'long-tail-dd-agent/0.1 (Long Tail x CoinGecko hackathon)',
          Accept: 'application/json',
          ...headers,
        },
        signal: ctrl.signal,
      });
      clearTimeout(t);
      if (res.status === 429 || res.status >= 500) {
        lastErr = new Error(`${label}: HTTP ${res.status}`);
        if (attempt < retries) {
          await sleep(2000 * (attempt + 1));
          continue;
        }
        throw lastErr;
      }
      if (!res.ok) throw new Error(`${label}: HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      lastErr = e;
      if (attempt < retries) {
        await sleep(2000 * (attempt + 1));
        continue;
      }
      throw lastErr;
    }
  }
  throw lastErr;
}

// Returns a function that enforces a minimum interval between calls.
export function createThrottler(minIntervalMs) {
  let last = 0;
  return async function throttle() {
    const now = Date.now();
    const wait = minIntervalMs - (now - last);
    if (wait > 0) await sleep(wait);
    last = Date.now();
  };
}
