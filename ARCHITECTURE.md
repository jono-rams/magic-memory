# Magic Memory — Architecture

## 1. Overview & Tech Stack
Magic Memory is a single-page web card-matching game supporting 4 difficulty tiers (`4×3` to `6×6`), 5 gameplay modes (Classic with starting peek, Speedrun, Blitz countdown, Move Limit, and Daily Challenge), 4 live-switchable visual themes (Classic Magic, Christmas, Cozy Autumn, Enchanted Forest) with 72 bespoke SVG card illustrations, synthesized Web Audio cues, combo streaks, and persistent personal best / daily streak tracking.

- **Frontend:** React 18 (`react-scripts` 5 / Create React App), plain CSS with `:root` / `body[data-theme]` CSS custom properties, `react-confetti` for win celebrations, Web Audio API for synthesized sound effects.
- **Persistence:** Client-side `window.localStorage` (no backend database or authentication).
- **Hosting & CI/CD:** Firebase Hosting (`magic-memory-41d0a`) with automated GitHub Actions workflows for PR previews (`preview` channel) and production deploys on `main` (`live` channel).
- **Runtime:** Node.js 22 (matches CI and `.nvmrc`).

## 2. Folder Map
- `.github/workflows/firebase-hosting-merge.yml` — Builds and deploys to Firebase `live` channel on pushes to `main`.
- `.github/workflows/firebase-hosting-pull-request.yml` — Builds and deploys PR preview URLs to Firebase `preview` channel.
- `public/` — Static HTML shell (`index.html`), PWA `manifest.json`, icons, and `robots.txt`.
- `src/index.js` — React 18 root entry point.
- `src/index.css` — Base typography (`Raleway`, `1.5em`) and theme CSS variables for `magic`, `christmas`, `autumn`, and `forest`.
- `src/App.js` & `src/App.css` — Main game controller: deck setup, Classic 1.5s peek, immediate match/turn evaluation, combo streaks, stopwatch/countdown timers, live theme switching, roving `tabIndex` arrow-key grid navigation, mute toggle, View Results reopen button, and confetti.
- `src/App.test.js` — React Testing Library integration tests for peek preview, theme switching, Daily lock, mute persistence, keyboard navigation, and Blitz reveal-on-loss.
- `src/components/SingleCard.js` & `SingleCard.css` — Accessible `<button>` card with flip animation, matched highlight, dimmed `revealed` state on loss, and `prefers-reduced-motion` support.
- `src/components/AmbientEffects.js` & `AmbientEffects.css` — GPU-friendly CSS ambient particle layer (sparkles, snowflakes, autumn leaves, fireflies); hidden under `prefers-reduced-motion: reduce`.
- `src/components/GameModal.js` & `GameModal.css` — Native `<dialog>` Win and Game Over summary modal with stats, streak display, Daily Challenge share summary button, and Play Again / Next Difficulty / View Board actions.
- `src/data/gameConfig.js` — Source of truth for `DIFFICULTIES`, `MODES`, `DAILY_DIFFICULTY_ID` (`medium`), `THEMES`, and lookup helpers.
- `src/data/cardArt.js` — Barrel module exporting `getCardDefinition`, `CardFaceArt`, and `CardBackArt`.
- `src/data/decks/` — Four theme deck modules (`magicDeck.js`, `christmasDeck.js`, `autumnDeck.js`, `forestDeck.js`), each defining 18 unique SVG card faces (`slot` `0..17`) and 1 SVG card back.
- `src/utils/deck.js` & `deck.test.js` — Fisher-Yates shuffle, deterministic FNV-1a/Mulberry32 seeded PRNG, local `YYYY-MM-DD` date helpers, and Daily share summary formatter.
- `src/utils/storage.js` & `storage.test.js` — `localStorage` helpers for personal bests, user settings, Daily Challenge records/streaks, score comparison rules, and `M:SS` formatter.
- `src/utils/sound.js` — Lazy singleton Web Audio API synthesizer (`playFlip`, `playMatch` with streak pitch scaling, `playMismatch`, `playWin`, `playLoss`).
- `firebase.json` & `.firebaserc` — Firebase Hosting config serving `build/` with SPA catch-all rewrite to `/index.html`.

## 3. Data Schema
All state is client-side; no remote database or auth rules exist.

- **Card Object (in-memory state in `App.js`):**
  - `id`: `number` — Unique card instance ID (`1..pairs*2`).
  - `slot`: `number` — Stable art index (`0..pairs-1`); enables live theme re-skinning without resetting game state.
  - `matched`: `boolean` — Whether the pair has been found.
- **Difficulty Config (`DIFFICULTIES` in `src/data/gameConfig.js`):**
  - `classic`: `4×3`, 6 pairs, 45s Blitz, 12 Move Limit.
  - `medium`: `4×4`, 8 pairs, 65s Blitz, 16 Move Limit (also used by `daily`).
  - `hard`: `6×4`, 12 pairs, 100s Blitz, 26 Move Limit.
  - `expert`: `6×6`, 18 pairs, 160s Blitz, 40 Move Limit.
- **Personal Bests (`window.localStorage` key `magic-memory-best-v1`):**
  - JSON map keyed by `${modeId}:${difficultyId}` (e.g., `timed:hard`).
  - `classic` / `moveLimit`: `{ turns: number }` (lower is better).
  - `timed`: `{ time: number, turns: number }` (lower `time` wins; ties broken by `turns`).
  - `countdown`: `{ timeRemaining: number, turns: number }` (higher `timeRemaining` wins; ties broken by `turns`).
- **User Settings (`window.localStorage` key `magic-memory-settings-v1`):**
  - `{ themeId: string, modeId: string, difficultyId: string, muted: boolean }`.
- **Daily Challenge State (`window.localStorage` key `magic-memory-daily-v1`):**
  - `{ byDate: { [YYYY-MM-DD]: { turns, maxStreak, completedAt } }, currentStreak, bestStreak, lastCompletedDate }`.
  - First completed run per local day is official; subsequent runs are practice replays.
- **Theme Contract (`body[data-theme]` in `src/index.css`):**
  - Valid values: `magic` (default), `christmas`, `autumn`, `forest`.
  - Tokens: `--bg-page`, `--surface-bg`, `--surface-control`, `--text-primary`, `--text-muted`, `--border-subtle`, `--card-border`, `--accent`, `--accent-secondary`, `--accent-glow`, `--matched-border`, `--matched-glow`, `--danger`.

## 4. API & Middleware Contracts
- **Backend API:** None. The app is a static client-side SPA.
- **Hosting Rewrite Contract (`firebase.json`):** `GET /**` rewrites to `/index.html` from `build/`.
- **CI/CD Deploy Contract:**
  - Pull Request -> `.github/workflows/firebase-hosting-pull-request.yml` runs `npm ci && npm run build` and deploys to Firebase `preview` channel.
  - Push/Merge to `main` -> `.github/workflows/firebase-hosting-merge.yml` runs `npm ci && npm run build` and deploys to Firebase `live` channel.
  - Required GitHub Secrets: `GITHUB_TOKEN`, `FIREBASE_SERVICE_ACCOUNT_MAGIC_MEMORY_41D0A`.

## 5. Local Run & Verification
- **Install dependencies:** `npm install` (or `npm ci` to match CI).
- **Run dev server:** `npm start` -> Preview at `http://localhost:3000`.
- **Run tests:** `CI=true npm test -- --watchAll=false` (Jest + React Testing Library).
- **Production build:** `npm run build` (outputs to `build/`, gitignored).
- **Preview production bundle locally:** `npx serve -s build -l 3010` -> `http://localhost:3010`.

## 6. Phased Build Plan
- [x] **Phase 1: Core Classic Game** — `4×3` card grid, flip animation, turn counter, win confetti, and Firebase Hosting CI/CD.
- [x] **Phase 2: Difficulties, Modes & Themes** — 4 difficulties (`4×3` to `6×6`), 4 modes (Classic, Speedrun, Blitz, Move Limit), 4 themes with live re-skinning, 72 custom SVG cards + 4 backs, ambient particles, native `<dialog>` win/loss modal, and `localStorage` personal bests.
- [x] **Phase 3: Polish, Daily Challenge, Tests & Housekeeping** — Synthesized Web Audio cues with mute toggle, combo streaks, Classic 1.5s peek preview, reveal-on-loss, persisted settings, seeded Daily Challenge with shareable summary & daily streaks, roving `tabIndex` keyboard navigation, View Results button, automated Jest/RTL tests, legacy PNG removal, and PWA metadata refresh.
