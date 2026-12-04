# Screenshots

Competition requires 2–4 screenshots or GIFs. All five are real captures
from the tool (no mockups):

1. `cli-memo.png` — CLI run: `node cli.js BONK` → Score 84/100 (LOW risk)
2. `dashboard.png` — leaderboard dashboard (`out/index.html`), 10-token watchlist
3. `memo-page.png` — per-token memo page (BONK): score card, verdict, key metrics
4. `flags.png` — security flags: mint and freeze authorities REVOKED,
   with the score breakdown (63/75 → 84/100)
5. `risky-memo.png` — high-risk memo (Simon's Cat / CAT): 59/100
   MEDIUM（数据不完整）, MINT_AUTHORITY_ACTIVE + LOW_LIQUIDITY red
   flags, mint authority printed in full
   (`4JRBNbtS9FD1BvcQshEV661gP5Hh7FKNv6hfob95uoUT`), data completeness
   4/5 (holder data missing — public RPC limit). The "avoid the trap"
   case: mint still open, only $23.5K top-pool liquidity. It scores
   MEDIUM rather than EXTREME (2-year-old pool, steady turnover) and
   the memo says so honestly.

Note: the 10 watchlist tokens show no active red flags, so `flags.png`
shows a clean result (authorities revoked) rather than a triggered
red flag. That is the honest output for this watchlist. The triggered
flags live in `risky-memo.png` instead.
