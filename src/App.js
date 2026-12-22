import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ReactConfetti from 'react-confetti';
import './App.css';
import SingleCard from './components/SingleCard';
import AmbientEffects from './components/AmbientEffects';
import GameModal from './components/GameModal';
import {
  DAILY_DIFFICULTY_ID,
  DIFFICULTIES,
  MODES,
  THEMES,
  getDifficulty,
  getMode,
  getNextDifficulty,
  getTheme,
} from './data/gameConfig';
import { createDeck, getLocalDateKey } from './utils/deck';
import {
  formatBestLabel,
  formatTime,
  getBestKey,
  loadBestScores,
  loadDailyState,
  loadSettings,
  recordBestScore,
  recordDailyResult,
  saveSettings,
} from './utils/storage';
import {
  playFlip,
  playLoss,
  playMatch,
  playMismatch,
  playWin,
} from './utils/sound';

const CLASSIC_PEEK_MS = 1500;
const MISMATCH_DELAY_MS = 850;

/**
 * Simple speaker icon reflecting mute state.
 * @param {object} props - Component props.
 * @param {boolean} props.muted - Whether audio is muted.
 * @returns {JSX.Element} Inline SVG icon.
 */
function SoundIcon({ muted }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      {muted ? (
        <>
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </>
      ) : (
        <>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </>
      )}
    </svg>
  );
}

function App() {
  const initialSettings = useMemo(() => loadSettings(), []);

  const [themeId, setThemeId] = useState(initialSettings.themeId);
  const [modeId, setModeId] = useState(initialSettings.modeId);
  const [difficultyId, setDifficultyId] = useState(
    initialSettings.difficultyId
  );
  const [muted, setMuted] = useState(initialSettings.muted);

  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [choiceOneId, setChoiceOneId] = useState(null);
  const [choiceTwoId, setChoiceTwoId] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [isPeeking, setIsPeeking] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const [hasStarted, setHasStarted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(
    getDifficulty(initialSettings.difficultyId).countdownSeconds
  );

  const [gameStatus, setGameStatus] = useState(null); // null | 'won' | 'lost'
  const [lossReason, setLossReason] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [isNewBest, setIsNewBest] = useState(false);
  const [bestScores, setBestScores] = useState(() => loadBestScores());
  const [dailyState, setDailyState] = useState(() => loadDailyState());
  const [dailySummary, setDailySummary] = useState(null);
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  const mismatchTimerRef = useRef(null);
  const peekTimerRef = useRef(null);
  const cardRefs = useRef([]);
  const mutedRef = useRef(muted);
  const elapsedRef = useRef(elapsedSeconds);
  const remainingRef = useRef(timeRemaining);

  mutedRef.current = muted;
  elapsedRef.current = elapsedSeconds;
  remainingRef.current = timeRemaining;

  const isDaily = modeId === 'daily';
  const effectiveDifficultyId = isDaily ? DAILY_DIFFICULTY_ID : difficultyId;
  const theme = getTheme(themeId);
  const mode = getMode(modeId);
  const difficulty = getDifficulty(effectiveDifficultyId);
  const nextDifficulty = getNextDifficulty(effectiveDifficultyId);
  const todayKey = getLocalDateKey();

  // Persist user preferences whenever they change
  useEffect(() => {
    saveSettings({ themeId, modeId, difficultyId, muted });
  }, [themeId, modeId, difficultyId, muted]);

  // Sync theme attribute on document body and page title
  useEffect(() => {
    document.body.dataset.theme = themeId;
    document.title = theme.title;
  }, [themeId, theme.title]);

  // Keep confetti canvas sized to viewport
  useEffect(() => {
    const handleResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const clearPendingTimers = useCallback(() => {
    if (mismatchTimerRef.current) {
      clearTimeout(mismatchTimerRef.current);
      mismatchTimerRef.current = null;
    }
    if (peekTimerRef.current) {
      clearTimeout(peekTimerRef.current);
      peekTimerRef.current = null;
    }
  }, []);

  // Start or restart a game for the active mode and difficulty
  const startNewGame = useCallback(
    (nextModeId = modeId, nextDiffId = effectiveDifficultyId) => {
      clearPendingTimers();

      const resolvedDiffId =
        nextModeId === 'daily' ? DAILY_DIFFICULTY_ID : nextDiffId;
      const diff = getDifficulty(resolvedDiffId);
      const dateKey = getLocalDateKey();
      const seed = nextModeId === 'daily' ? `daily:${dateKey}` : null;

      setCards(createDeck(diff.pairs, seed));
      setChoiceOneId(null);
      setChoiceTwoId(null);
      setTurns(0);
      setStreak(0);
      setMaxStreak(0);
      setActiveIndex(0);
      setHasStarted(false);
      setElapsedSeconds(0);
      setTimeRemaining(diff.countdownSeconds);
      setGameStatus(null);
      setLossReason('');
      setModalOpen(false);
      setIsNewBest(false);
      setDailySummary(null);
      cardRefs.current = [];

      if (nextModeId === 'classic') {
        setIsPeeking(true);
        setDisabled(true);
        peekTimerRef.current = setTimeout(() => {
          peekTimerRef.current = null;
          setIsPeeking(false);
          setDisabled(false);
        }, CLASSIC_PEEK_MS);
      } else {
        setIsPeeking(false);
        setDisabled(false);
      }
    },
    [clearPendingTimers, effectiveDifficultyId, modeId]
  );

  // Deal initial board and re-deal whenever mode or effective difficulty changes
  useEffect(() => {
    startNewGame(modeId, effectiveDifficultyId);
  }, [modeId, effectiveDifficultyId, startNewGame]);

  // Clean up any pending timers on unmount
  useEffect(() => clearPendingTimers, [clearPendingTimers]);

  // Stopwatch / countdown timer (starts on first card flip)
  useEffect(() => {
    if (!hasStarted || gameStatus) return undefined;
    if (modeId !== 'timed' && modeId !== 'countdown') return undefined;

    const interval = setInterval(() => {
      if (modeId === 'timed') {
        setElapsedSeconds((prev) => prev + 1);
      } else if (modeId === 'countdown') {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            clearPendingTimers();
            setChoiceOneId(null);
            setChoiceTwoId(null);
            setDisabled(true);
            setGameStatus('lost');
            setLossReason('time');
            setModalOpen(true);
            playLoss(mutedRef.current);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [clearPendingTimers, hasStarted, gameStatus, modeId]);

  const handleChoice = (card) => {
    if (disabled || isPeeking || gameStatus) return;

    if (!hasStarted) {
      setHasStarted(true);
    }

    if (choiceOneId === null) {
      setChoiceOneId(card.id);
      playFlip(mutedRef.current);
      return;
    }

    if (choiceOneId === card.id) return;

    const firstCard = cards.find((item) => item.id === choiceOneId);
    if (!firstCard) return;

    setChoiceTwoId(card.id);
    setDisabled(true);
    playFlip(mutedRef.current);

    const nextTurns = turns + 1;
    setTurns(nextTurns);

    const isMatch = firstCard.slot === card.slot;

    if (isMatch) {
      const nextStreak = streak + 1;
      const nextMaxStreak = Math.max(maxStreak, nextStreak);
      setStreak(nextStreak);
      setMaxStreak(nextMaxStreak);

      const updatedCards = cards.map((item) =>
        item.slot === firstCard.slot ? { ...item, matched: true } : item
      );
      setCards(updatedCards);
      setChoiceOneId(null);
      setChoiceTwoId(null);

      const allMatched = updatedCards.every((item) => item.matched);
      if (allMatched) {
        setGameStatus('won');
        setModalOpen(true);
        playWin(mutedRef.current);

        if (isDaily) {
          const dateKey = getLocalDateKey();
          const {
            dailyState: updatedDaily,
            isFirstCompletion,
            officialRecord,
          } = recordDailyResult(dateKey, {
            turns: nextTurns,
            maxStreak: nextMaxStreak,
          });
          setDailyState(updatedDaily);
          setDailySummary({
            dateKey,
            isFirstCompletion,
            officialTurns: officialRecord.turns,
            officialMaxStreak: officialRecord.maxStreak,
            currentStreak: updatedDaily.currentStreak,
          });
        } else {
          const candidate =
            modeId === 'timed'
              ? { time: elapsedRef.current, turns: nextTurns }
              : modeId === 'countdown'
                ? { timeRemaining: remainingRef.current, turns: nextTurns }
                : { turns: nextTurns };

          const { scores, isNewBest: newBest } = recordBestScore(
            modeId,
            effectiveDifficultyId,
            candidate
          );
          setBestScores(scores);
          setIsNewBest(newBest);
        }
      } else if (modeId === 'moveLimit' && nextTurns >= difficulty.moveLimit) {
        setGameStatus('lost');
        setLossReason('moves');
        setModalOpen(true);
        playLoss(mutedRef.current);
      } else {
        playMatch(nextStreak, mutedRef.current);
        setDisabled(false);
      }
      return;
    }

    // Mismatch path
    setStreak(0);
    mismatchTimerRef.current = setTimeout(() => {
      mismatchTimerRef.current = null;
      setChoiceOneId(null);
      setChoiceTwoId(null);

      if (modeId === 'moveLimit' && nextTurns >= difficulty.moveLimit) {
        setGameStatus('lost');
        setLossReason('moves');
        setModalOpen(true);
        playLoss(mutedRef.current);
      } else {
        playMismatch(mutedRef.current);
        setDisabled(false);
      }
    }, MISMATCH_DELAY_MS);
  };

  // Roving tabindex arrow-key navigation across the card grid
  const handleGridKeyDown = (index, event) => {
    const total = cards.length;
    if (total === 0) return;

    const cols = difficulty.cols;
    let nextIndex = null;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % total;
        break;
      case 'ArrowLeft':
        nextIndex = (index - 1 + total) % total;
        break;
      case 'ArrowDown':
        nextIndex = index + cols < total ? index + cols : index;
        break;
      case 'ArrowUp':
        nextIndex = index - cols >= 0 ? index - cols : index;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = total - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    const target = cardRefs.current[nextIndex];
    if (target) {
      target.focus();
    }
  };

  const matchedPairs = cards.filter((card) => card.matched).length / 2;
  const movesLeft = Math.max(0, difficulty.moveLimit - turns);
  const currentBest = bestScores[getBestKey(modeId, effectiveDifficultyId)];
  const todayDailyRecord = dailyState.byDate[todayKey];
  const isLowTime = modeId === 'countdown' && timeRemaining <= 10;
  const isLowMoves = modeId === 'moveLimit' && movesLeft <= 3;

  return (
    <>
      <AmbientEffects themeId={themeId} />

      <div className="App">
        {gameStatus === 'won' && (
          <ReactConfetti
            width={viewport.width}
            height={viewport.height}
            colors={theme.confettiColors}
            recycle={false}
            numberOfPieces={260}
            tweenDuration={1000}
          />
        )}

        <header className="app-header">
          <h1 className="app-title">{theme.title}</h1>

          <div className="controls-bar" role="region" aria-label="Game settings">
            <div className="control-group">
              <label className="control-label" htmlFor="theme-select">
                Theme
              </label>
              <select
                id="theme-select"
                className="control-select"
                value={themeId}
                onChange={(e) => setThemeId(e.target.value)}
              >
                {THEMES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="control-group">
              <label className="control-label" htmlFor="mode-select">
                Mode
              </label>
              <select
                id="mode-select"
                className="control-select"
                value={modeId}
                onChange={(e) => setModeId(e.target.value)}
              >
                {MODES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="control-group">
              <label className="control-label" htmlFor="difficulty-select">
                Difficulty
              </label>
              <select
                id="difficulty-select"
                className="control-select"
                value={effectiveDifficultyId}
                disabled={isDaily}
                onChange={(e) => setDifficultyId(e.target.value)}
              >
                {isDaily ? (
                  <option value={DAILY_DIFFICULTY_ID}>4×4 Daily</option>
                ) : (
                  DIFFICULTIES.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label} ({d.gridLabel})
                    </option>
                  ))
                )}
              </select>
            </div>

            <button
              type="button"
              className="btn btn-icon"
              onClick={() => setMuted((prev) => !prev)}
              aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
              aria-pressed={muted}
              title={muted ? 'Sound muted' : 'Sound on'}
            >
              <SoundIcon muted={muted} />
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => startNewGame()}
            >
              New Game
            </button>
          </div>
        </header>

        <main>
          <div
            className={`card-grid grid-${difficulty.id}`}
            style={{ '--grid-cols': difficulty.cols }}
            role="grid"
            aria-label="Memory card board"
          >
            {cards.map((card, index) => {
              const isFlipped =
                isPeeking ||
                card.id === choiceOneId ||
                card.id === choiceTwoId ||
                card.matched;
              const isRevealed = gameStatus === 'lost' && !card.matched;

              return (
                <SingleCard
                  key={card.id}
                  card={card}
                  themeId={themeId}
                  handleChoice={handleChoice}
                  flipped={isFlipped}
                  revealed={isRevealed}
                  disabled={disabled || isPeeking || Boolean(gameStatus)}
                  tabIndex={index === activeIndex ? 0 : -1}
                  onKeyDown={(event) => handleGridKeyDown(index, event)}
                  cardRef={(el) => {
                    cardRefs.current[index] = el;
                  }}
                />
              );
            })}
          </div>

          <div className="stats-bar" aria-live="polite">
            <p className="stat-item">
              <span className="stat-label">Turns: </span>
              <span className="stat-value">{turns}</span>
            </p>

            {modeId === 'timed' && (
              <p className="stat-item">
                <span className="stat-label">Time: </span>
                <span className="stat-value">{formatTime(elapsedSeconds)}</span>
              </p>
            )}

            {modeId === 'countdown' && (
              <p className={`stat-item ${isLowTime ? 'stat-warning' : ''}`}>
                <span className="stat-label">Time Left: </span>
                <span className="stat-value">{formatTime(timeRemaining)}</span>
              </p>
            )}

            {modeId === 'moveLimit' && (
              <p className={`stat-item ${isLowMoves ? 'stat-warning' : ''}`}>
                <span className="stat-label">Moves Left: </span>
                <span className="stat-value">{movesLeft}</span>
              </p>
            )}

            {streak >= 2 && (
              <p className="stat-item stat-streak">
                <span className="stat-label">Streak: </span>
                <span className="stat-value">×{streak}</span>
              </p>
            )}

            {isDaily ? (
              <p className="stat-item">
                <span className="stat-label">Today: </span>
                <span className="stat-value">
                  {todayDailyRecord
                    ? `${todayDailyRecord.turns} turns`
                    : 'Not solved yet'}
                </span>
              </p>
            ) : (
              <p className="stat-item">
                <span className="stat-label">Best: </span>
                <span className="stat-value">
                  {formatBestLabel(modeId, currentBest)}
                </span>
              </p>
            )}
          </div>

          <p className="mode-hint">
            {isPeeking ? 'Memorize the board...' : mode.description}
          </p>

          {gameStatus && !modalOpen && (
            <div className="results-reopen">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setModalOpen(true)}
              >
                View Results
              </button>
            </div>
          )}
        </main>

        <GameModal
          status={modalOpen ? gameStatus : null}
          lossReason={lossReason}
          mode={mode}
          difficulty={difficulty}
          nextDifficulty={nextDifficulty}
          turns={turns}
          elapsedSeconds={elapsedSeconds}
          timeRemaining={timeRemaining}
          matchedPairs={matchedPairs}
          maxStreak={maxStreak}
          isNewBest={isNewBest}
          dailySummary={dailySummary}
          onPlayAgain={() => startNewGame()}
          onNextDifficulty={(nextId) => setDifficultyId(nextId)}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </>
  );
}

export default App;
