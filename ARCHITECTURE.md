# Magic Memory — Architecture

## 1. Overview & Tech Stack
Magic Memory is a single-page web card-matching game supporting 4 difficulty tiers (`4×3` to `6×6`), 4 gameplay modes (Classic, Speedrun, Blitz countdown, Move Limit), and 4 live-switchable visual themes (Classic Magic, Christmas, Cozy Autumn, Enchanted Forest) with 72 bespoke SVG card illustrations and persistent personal best tracking.

- **Frontend:** React 18 (`react-scripts` 5 / Create React App), plain CSS with `:root` / `body[data-theme]` CSS custom properties, `react-confetti` for win celebrations.
- **Persistence:** Client-side `window.localStorage` (no backend database or authentication).
- **Hosting & CI/CD:** Firebase Hosting (`magic-memory-41d0a`) with automated GitHub Actions workflows for PR previews (`preview` channel) and production deploys on `main` (`live` channel).
- **Runtime:** Node.js 20 (matches CI).

## 2. Folder Map
- `.github/workflows/firebase-hosting-merge.yml` — Builds and deploys to Firebase `live` channel on pushes to `main`.
- `.github/workflows/firebase-hosting-pull-request.yml` — Builds and deploys PR preview URLs to Firebase `preview` channel.
- `public/` — Static HTML shell (`index.html`), PWA manifest, icons, and legacy `img/` PNG assets (superseded by inline SVGs in `src/data/decks/`).
- `src/index.js` — React 18 root entry point.
- `src/index.css` — Base typography (`Raleway`, `1.5em`) and theme CSS variables for `magic`, `christmas`, `autumn`, and `forest`.
- `src/App.js` — Main game controller: Fisher-Yates deck generation, match/turn evaluation, stopwatch/countdown timers, live theme switching, personal best updates, and confetti.
- `src/App.css` — Centered `860px` layout, compact settings bar, responsive grid rules (`grid-classic` through `grid-expert`), and status footer.
- `src/components/SingleCard.js` & `SingleCard.css` — Accessible `<button>` card with original staggered `0.2s ease-in` `rotateY` flip animation and matched highlight.
- `src/components/AmbientEffects.js` & `AmbientEffects.css` — GPU-friendly CSS ambient particle layer (sparkles, snowflakes, autumn leaves, fireflies); hidden under `prefers-reduced-motion: reduce`.
- `src/components/GameModal.js` & `GameModal.css` — Native `<dialog>` (`showModal()` / `close()`) Win and Game Over summary modal with stats, "New Personal Best!" notice, and Play Again / Next Difficulty actions.
- `src/data/gameConfig.js` — Source of truth for `DIFFICULTIES`, `MODES`, `THEMES`, and lookup helpers.
- `src/data/cardArt.js` — Barrel module exporting `getCardDefinition`, `CardFaceArt`, and `CardBackArt`.
- `src/data/decks/` — Four theme deck modules (`magicDeck.js`, `christmasDeck.js`, `autumnDeck.js`, `forestDeck.js`), each defining 18 unique SVG card faces (`slot` `0..17`) and 1 SVG card back.
- `src/utils/storage.js` — `localStorage` read/write helpers, score comparison rules, and `M:SS` time formatter.
- `firebase.json` & `.firebaserc` — Firebase Hosting config serving `build/` with SPA catch-all rewrite to `/index.html`.

## 3. Data Schema
All state is client-side; no remote database or auth rules exist.

- **Card Object (in-memory state in `App.js`):**
  - `id`: `number` — Unique card instance ID (`1..pairs*2`).
  - `slot`: `number` — Stable art index (`0..pairs-1`); enables live theme re-skinning without resetting game state.
  - `matched`: `boolean` — Whether the pair has been found.
- **Difficulty Config (`DIFFICULTIES` in `src/data/gameConfig.js`):**
  - `classic`: `4×3`, 6 pairs, 45s Blitz, 12 Move Limit.
  - `medium`: `4×4`, 8 pairs, 65s Blitz, 16 Move Limit.
  - `hard`: `6×4`, 12 pairs, 100s Blitz, 26 Move Limit.
  - `expert`: `6×6`, 18 pairs, 160s Blitz, 40 Move Limit.
- **Personal Bests (`window.localStorage` key `magic-memory-best-v1`):**
  - JSON map keyed by `${modeId}:${difficultyId}` (e.g., `timed:hard`).
  - `classic` / `moveLimit` value: `{ turns: number }` (lower is better).
  - `timed` value: `{ time: number, turns: number }` (lower `time` wins; ties broken by `turns`).
  - `countdown` value: `{ timeRemaining: number, turns: number }` (higher `timeRemaining` wins; ties broken by `turns`).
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
- **Run tests:** `npm test` (Jest + React Testing Library via `react-scripts test`).
- **Production build:** `npm run build` (outputs to `build/`, gitignored).
- **Preview production bundle locally:** `npx serve -s build -l 3010` -> `http://localhost:3010`.

## 6. Phased Build Plan
- [x] **Phase 1: Core Classic Game** — `4×3` card grid, flip animation, turn counter, win confetti, and Firebase Hosting CI/CD.
- [x] **Phase 2: Difficulties, Modes & Themes** — 4 difficulties (`4×3` to `6×6`), 4 modes (Classic, Speedrun, Blitz, Move Limit), 4 themes with live re-skinning, 72 custom SVG cards + 4 backs, ambient particles, native `<dialog>` win/loss modal, and `localStorage` personal bests.
- [ ] **Phase 3: Automated Unit & Interaction Tests** — Add Jest/RTL tests covering `storage.js` score comparisons, deck shuffling, win/loss conditions in Blitz & Move Limit modes, and mid-game theme switching.
- [ ] **Phase 4: Optional Gameplay Enhancements** — Add optional Web Audio sound effects (with mute toggle), keyboard arrow-key grid navigation, or additional modes (e.g., Combo/Streak or 2-Player local pass-and-play) if requested.
- [ ] **Phase 5: Asset Cleanup & PWA Polish** — Remove unused legacy stock PNGs in `public/img/` (once confirmed unneeded) and update `public/manifest.json` / `index.html` metadata.
