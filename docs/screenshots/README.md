# Screenshots

The competition asks for two to four screenshots or GIFs. These four
are real captures from the tool (no mockups):

1. `cli-memo.png` — CLI run: `node cli.js BONK` → Score 84/100
   MEDIUM (INCOMPLETE DATA)
2. `dashboard.png` — leaderboard dashboard (`out/index.html`), 10-token watchlist
3. `memo-page.png` — per-token memo page (BONK): score card, verdict, key metrics
4. `risky-memo.png` — high-risk memo (Simon's Cat / CAT): 59/100
   HIGH (INCOMPLETE DATA), MINT_AUTHORITY_ACTIVE + LOW_LIQUIDITY red
   flags, mint authority printed in full
   (`4JRBNbtS9FD1BvcQshEV661gP5Hh7FKNv6hfob95uoUT`), data completeness
   4/5 (holder data missing — public RPC limit). The "avoid the trap"
   case: mint still open, only $23.5K top-pool liquidity. An open mint
   authority floors the band at HIGH, so it scores HIGH rather than
   MEDIUM (2-year-old pool, steady turnover keep it out of EXTREME)
   and the memo says so honestly.
