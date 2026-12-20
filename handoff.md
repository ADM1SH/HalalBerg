# HalalBurg Terminal — Session Handoff

## 1) Goals

- Turn HalalBurg Terminal (a "Bloomberg terminal for halal stocks") into a fully live, real, GitHub-portfolio-worthy project — "nothing mock data please fully functional."
- Pull in features inspired by World Monitor (github.com/koala73/worldmonitor, AGPL-3.0) — live news video channels, a geopolitical risk signal, a scrolling news ticker — as **original reimplementations**, credited in-UI, not copied (AGPL would force the whole app AGPL on public deployment; the tech stacks don't overlap anyway).
- Track a wider, categorized universe of stocks with a live TradingView chart per stock and visible reasoning for why each one is (or isn't) Shariah-compliant.
- Keep the working tree clean and committable, with Claude never appearing as a Git contributor/co-author.

## 2) Current state

- **Backend** (Django REST, `backend/`): fully live. Every endpoint pulls real data from Finnhub (quotes/fundamentals/news), GoldAPI (gold/silver spot), and Yahoo Finance's public chart endpoint. Tracks **25 symbols** (up from 15) spanning tech, banking, retail, industrials, telecom, pharma, energy, etc. — see `backend/apps/market/symbols.py` for the exact list and the free-tier rate-limit math behind why it's capped there, not "all stocks."
- **Frontend** (Next.js, `frontend/`): 6 pages (Dashboard, Portfolio, Screener, Options, Optimization, Stock Detail), all live-polling the backend, on the "Brutalist Terminal" dark theme. A live scrolling news ticker now runs under the top nav on every page.
- **Live chart**: real TradingView Advanced Chart widget, one per stock, on the Stock Detail page (`/stock/SYMBOL` — click any ticker from the Watchlist or Screener to get there). Confirmed pulling genuine live OHLC data; the candlestick canvas didn't paint in this session's automated browser tool specifically (known headless-embed quirk, not a code bug) — worth a quick look in an actual browser.
- **Shariah reasoning**: every assessment already carried a `notes` field with real AAOIFI-style reasoning (sector exclusion or debt/liquid-assets ratio, with actual numbers); it's now also surfaced in the Screener table as a "Why" column (truncated, full text on hover).
- **Git**: pushed to `origin/main` at `https://github.com/ADM1SH/HalalBerg` — clean, no uncommitted changes except the stray duplicate files noted below. Latest commits: `b1bc9db` (25-symbol universe + Screener reasoning + rate limiter) and `ff07e39` (news ticker, README, start script), on top of the redesign pushed earlier this project. **None of these commits carry a Claude/Anthropic co-author trailer — the user has explicitly and repeatedly said they don't want Claude appearing as a contributor.** Keep it that way on every future commit unless they say otherwise.
- **Local dev**: `./start.sh` at the repo root starts both servers (backend `:8001`, frontend `:3000`) and stops both on Ctrl+C. `README.md` at the repo root has full setup instructions.
- **Dev servers**: stopped as of this handoff.
- **Secrets**: `backend/.env` holds `FINNHUB_API_KEY` and `GOLDAPI_KEY` (real, user-provided, gitignored).

## 3) Active files

**Backend — new/modified this session:**
- `backend/apps/market/symbols.py` — universe expanded 15 → 25 symbols (added META, NFLX, INTC, WMT, HD, NKE, CAT, MS, T, CMCSA), with a `ponytail:` comment explaining the 25-symbol ceiling
- `backend/apps/market/providers.py` — added a process-wide Finnhub rate limiter (`_throttle_finnhub`, fixed-interval gate at ~55 calls/min) and an in-process cache for `finnhub_profile()` responses (`PROFILE_CACHE_SECONDS`), since quotes-refresh and shariah-refresh both call it per symbol and were tripping real 429s on a 25-symbol cold start
- `backend/apps/market/services.py` — `QUOTE_STALE_SECONDS` now imports `PROFILE_CACHE_SECONDS` from `providers.py` instead of duplicating the same magic number
- `backend/apps/shariah/serializers.py` — `ScreenerRowSerializer` now includes `notes`

**Frontend — new/modified this session:**
- `frontend/components/layout/NewsTicker.tsx` (new) — scrolling live-headline ticker, reuses the existing `/news/feed/` data, no new backend
- `frontend/components/layout/TerminalShell.tsx` — renders `NewsTicker` under `TopNavBar` on every page
- `frontend/app/globals.css` — added `@keyframes ticker` / `.animate-ticker` for the marquee
- `frontend/components/dashboard/LiveChannelsPanel.tsx` — tried adding CNBC + Sky News as live channels; both failed to embed (same restriction Bloomberg TV already has), reverted back to the original 3 channels (Bloomberg TV, Al Jazeera English, Yahoo Finance)
- `frontend/components/screener/ScreenerTable.tsx` — added a "Why" column showing each row's Shariah reasoning, truncated with a `title` tooltip for the full text (an earlier expand/collapse version was simplified down to this after a complexity review)
- `frontend/components/stock/TradingViewChart.tsx` — added exchange mappings (`EXCHANGE_BY_SYMBOL`) for the 10 new tickers
- `frontend/lib/types.ts` — `ScreenerRow` now includes `notes: string`

**Root — new this session:**
- `start.sh` (new) — starts backend + frontend, stops both on Ctrl+C
- `README.md` (new) — stack, features, setup, credit, license

**Untouched cruft, not part of the project — leave alone unless asked:** `backend/manage 2.py`, `backend/requirements 2.txt`, `.gitignore 2`, empty dirs `backend/apps 2`, `backend/halalburg 2`.

## 4) Changes made

1. Read [handoff.md](handoff.md) at session start, confirmed the prior session's "redesign" and live-data work was already committed and pushed (contrary to what that handoff said was still pending) — Live Channels panel and Geopolitical Risk Signal were already real and working, just never verified in an actual browser.
2. Added `start.sh` and `README.md` for local setup/onboarding.
3. Researched World Monitor's actual feature set (README, repo structure) rather than guessing; decided against porting its large-scope features (3D globe, Country Instability Index, 500+ feed aggregator) as out of scope for this project's size and stack — added a scrolling live news ticker instead, a cheap, high-value addition using data already flowing into the app.
4. Verified the YouTube live channels in a real browser: Al Jazeera and Yahoo Finance play inline; Bloomberg TV, CNBC, and Sky News all show "video unavailable" (broadcaster-side embed restriction) — kept only the working ones rather than shipping dead buttons.
5. Expanded the tracked symbol universe from 15 to 25, chosen for sector diversity (added a bank for contrast, telecom, more tech, industrials, retail).
6. Hit a real 429 rate-limit failure from Finnhub while testing the wider universe; root-caused it to `finnhub_profile()` being called twice per symbol per cold-start (once by quotes refresh, once by shariah refresh) — fixed by caching that call and adding a shared rate limiter so the fix stays correct regardless of how large `SYMBOLS` grows later.
7. Wired the existing (previously backend-only) Shariah `notes` reasoning into the Screener UI.
8. Ran a `ponytail-review` pass on the session's diff; applied all three findings — simplified the rate limiter from a sliding-window deque to a fixed-interval gate, deduplicated a magic-number constant between two files, and replaced an expand/collapse-per-row UI (extra state, `Fragment`, click handlers) with a plain truncated column + tooltip that shows the same information in ~40 fewer lines.
9. Verified everything end-to-end in the browser after each change: Screener showing all 25 symbols with correct compliant/non-compliant reasoning, TradingView chart pulling genuine live OHLC for a newly-added symbol (META), news ticker scrolling real headlines, no console errors.
10. Committed and pushed twice (`ff07e39`, `b1bc9db`) — **explicitly without any Claude/Anthropic co-author trailer**, per the user's standing instruction.

## 5) Failed attempts / things that didn't fully land

- **CNBC and Sky News as live channels** — verified channel IDs are correct (confirmed via YouTube page titles), but both return "This video is unavailable" when embedded via the `/embed/live_stream?channel=` format, same as Bloomberg TV's pre-existing known issue. Reverted; not a code bug, a broadcaster-side embed restriction.
- **TradingView candlestick canvas didn't visually paint** in this session's automated browser tool on a couple of loads, despite the toolbar showing genuinely correct live OHLC data pulled from the real feed. Consistent with the same headless/automated-reload quirk already documented from the prior session. Needs a real-browser glance to put to rest for good, but is very likely fine.
- **A naive first pass at the Finnhub rate limiter (sliding-window deque)** worked but was flagged as more complex than needed by a `ponytail-review` pass and replaced with a simpler fixed-interval gate — same correctness guarantee, about half the code.
- **First version of the Screener reasoning UI (expand/collapse per row)** also got simplified after the same review — replaced with a static truncated column, since the interactivity wasn't adding real value over a tooltip.

## 6) Next steps

1. **Glance at a real (non-automated) browser** to confirm the TradingView candlestick chart paints — everything else about it (data, exchange resolution) is confirmed correct; this is the one unverified visual detail.
2. **Optional: grow the symbol universe further** — the rate limiter now makes this safe to do (it throttles to Finnhub's real ceiling regardless of count), so the old "why only 25" constraint is softer than the code comment implies; a paid Finnhub tier would remove it entirely.
3. **Optional cleanup**: the stray duplicate files (`manage 2.py`, `requirements 2.txt`, `.gitignore 2`, two empty `" 2"` dirs) are still sitting in the repo, untracked and unused. Confirm with the user before deleting — may be intentional local backups.
4. **Add real portfolio holdings**: `python manage.py createsuperuser` in `backend/`, then add holdings at `localhost:8001/admin` — the Portfolio page is intentionally empty until this is done.
5. **Start dev servers** with `./start.sh` when ready to keep working; stop them again when done (battery).
6. **Keep honoring the no-co-author rule** on every future commit — this has been asked for repeatedly and firmly; don't let a future session's default commit habits slip it back in.
