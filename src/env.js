// Minimal .env parsing + config. No dependencies, no secrets in code.
// Real keys live only in `.env` (gitignored) or process env.

import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

export function loadEnvFile(rootDir) {
  const env = {};
  const p = path.join(rootDir, '.env');
  if (!existsSync(p)) return env;
  for (const line of readFileSync(p, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const i = t.indexOf('=');
    if (i === -1) continue;
    const key = t.slice(0, i).trim();
    const val = t.slice(i + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key) env[key] = val;
  }
  return env;
}

export function getConfig(rootDir) {
  const fileEnv = loadEnvFile(rootDir);
  const get = (k, dflt) => process.env[k] ?? fileEnv[k] ?? dflt;
  return {
    coingeckoApiKey: get('COINGECKO_API_KEY', ''),
    coingeckoKeyType: get('COINGECKO_API_KEY_TYPE', 'demo'),
    solanaRpcUrl: get('SOLANA_RPC_URL', 'https://api.mainnet-beta.solana.com'),
    outDir: get('OUT_DIR', 'out'),
  };
}
