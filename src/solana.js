// Solana JSON-RPC client — read-only calls only.
// No wallet, no signing, no SOL. Used for:
//   - getTokenSupply        -> total supply / decimals
//   - getAccountInfo        -> mint account -> mint & freeze authorities
//   - getTokenLargestAccounts -> top-holder concentration (best effort:
//     public RPCs rate-limit this method hard, so it is retried a few
//     times and then honestly reported as unavailable, never faked.)
// The primary endpoint comes from SOLANA_RPC_URL; mainnet-beta and
// PublicNode are tried as fallbacks.

import { sleep } from './http.js';

const FALLBACKS = ['https://api.mainnet-beta.solana.com', 'https://solana-rpc.publicnode.com'];

const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

export function base58Encode(buf) {
  let n = 0n;
  for (const b of buf) n = (n << 8n) | BigInt(b);
  let s = '';
  while (n > 0n) {
    s = B58[Number(n % 58n)] + s;
    n /= 58n;
  }
  let leading = 0;
  for (const b of buf) {
    if (b === 0) leading++;
    else break;
  }
  return '1'.repeat(leading) + s;
}

// Parse a Solana SPL mint account (82 bytes):
//   u32 mint_authority option | 32B mint authority | u64 supply |
//   u8 decimals | u8 initialized | u32 freeze_authority option |
//   32B freeze authority
export function parseMintAuthorities(buf) {
  if (!buf || buf.length < 82) return null;
  const mintOpt = buf.readUInt32LE(0);
  const freezeOpt = buf.readUInt32LE(46);
  return {
    mintAuthorityPresent: mintOpt === 1,
    mintAuthority:
      mintOpt === 1 ? base58Encode(buf.subarray(4, 36)) : null,
    supply: buf.readBigUInt64LE(36).toString(),
    decimals: buf[44],
    initialized: buf[45] === 1,
    freezeAuthorityPresent: freezeOpt === 1,
    freezeAuthority:
      freezeOpt === 1 ? base58Encode(buf.subarray(50, 82)) : null,
  };
}

export class SolanaRpc {
  constructor(primaryUrl) {
    this.urls = [primaryUrl, ...FALLBACKS.filter((u) => u !== primaryUrl)];
  }

  async call(method, params, { timeoutMs = 25000 } = {}) {
    let lastErr;
    for (const url of this.urls) {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), timeoutMs);
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
          signal: ctrl.signal,
        });
        clearTimeout(t);
        const json = await res.json();
        if (json.error) {
          throw new Error(`Solana RPC ${method}: ${json.error.message} (code ${json.error.code})`);
        }
        return json.result;
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr;
  }

  async getTokenSupply(address) {
    const r = await this.call('getTokenSupply', [address]);
    return r?.value || null;
  }

  async getMintAccount(address) {
    const r = await this.call('getAccountInfo', [address, { encoding: 'base64' }]);
    const v = r?.value;
    if (!v || !v.data || !v.data[0]) return null;
    return { data: Buffer.from(v.data[0], 'base64'), owner: v.owner };
  }

  async getLargestAccounts(address, { attempts = 3 } = {}) {
    let lastErr;
    for (let i = 0; i < attempts; i++) {
      try {
        const r = await this.call('getTokenLargestAccounts', [address]);
        return {
          accounts: (r?.value || []).map((a) => ({
            address: a.address,
            amount: a.amount,
            decimals: a.decimals,
            uiAmount: a.uiAmount,
          })),
          unavailable: false,
        };
      } catch (e) {
        lastErr = e;
        if (i < attempts - 1) await sleep(5000 * (i + 1));
      }
    }
    return { accounts: [], unavailable: true, reason: lastErr?.message || 'unknown RPC error' };
  }
}
