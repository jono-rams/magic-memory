import { useCallback, useEffect, useRef, useState } from 'react';
import ReactConfetti from 'react-confetti';
import './App.css';
import SingleCard from './components/SingleCard';
import AmbientEffects from './components/AmbientEffects';
import GameModal from './components/GameModal';
import {
  DIFFICULTIES,
  MODES,
  THEMES,
  getDifficulty,
  getMode,
  getNextDifficulty,
  getTheme,
} from './data/gameConfig';
import {
  formatBestLabel,
  formatTime,
  getBestKey,
  loadBestScores,
  recordBestScore,
} from './utils/storage';

/**
 * Unbiased Fisher-Yates shuffle returning a new array.
 * @param {Array} items - Items to shuffle.
 * @returns {Array} Shuffled shallow copy.
 */
const shuffleArray = (items) => {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

/**
 * Create a freshly shuffled deck of paired cards for the given pair count.
 * @param {number} pairs - Number of distinct pairs.
 * @returns {Array<{ id: number, slot: number, matched: boolean }>} Deck array.
 */
const createDeck = (pairs) => {
  const slots = Array.from({ length: pairs }, (_, index) => index);
  const doubled = [...slots, ...slots];
  return shuffleArray(doubled).map((slot, idx) => ({
    id: idx + 1,
    slot,
    matched: false,
  }));
};

function App() {
  const [themeId, setThemeId] = useState('magic');
  const [modeId, setModeId] = useState('classic');
  const [difficultyId, setDifficultyId] = useState('classic');

  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);

  const [hasStarted, setHasStarted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(
    getDifficulty('classic').countdownSeconds
  );

  const [gameStatus, setGameStatus] = useState(null); // null | 'won' | 'lost'
  const [lossReason, setLossReason] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [isNewBest, setIsNewBest] = useState(false);
  const [bestScores, setBestScores] = useState(() => loadBestScores());
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  const mismatchTimerRef = useRef(null);

  const theme = getTheme(themeId);
  const mode = getMode(modeId);
  const difficulty = getDifficulty(difficultyId);
  const nextDifficulty = getNextDifficulty(difficultyId);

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

  // Start or restart a game for a specific difficulty/mode
  const startNewGame = useCallback(
    (nextDiffId = difficultyId) => {
      if (mismatchTimerRef.current) {
        clearTimeout(mismatchTimerRef.current);
        mismatchTimerRef.current = null;
      }

      const diff = getDifficulty(nextDiffId);
      setCards(createDeck(diff.pairs));
      setChoiceOne(null);
      setChoiceTwo(null);
      setTurns(0);
      setDisabled(false);
      setHasStarted(false);
      setElapsedSeconds(0);
      setTimeRemaining(diff.countdownSeconds);
      setGameStatus(null);
      setLossReason('');
      setModalOpen(false);
      setIsNewBest(false);
    },
    [difficultyId]
  );

  // Deal initial board and re-deal whenever difficulty or mode changes
  useEffect(() => {
    startNewGame(difficultyId);
  }, [difficultyId, modeId, startNewGame]);

  // Clean up any pending mismatch timer on unmount
  useEffect(() => {
    return () => {
      if (mismatchTimerRef.current) {
        clearTimeout(mismatchTimerRef.current);
      }
    };
  }, []);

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
            setDisabled(true);
            setGameStatus('lost');
            setLossReason('time');
            setModalOpen(true);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [hasStarted, gameStatus, modeId]);

  const handleChoice = (card) => {
    if (disabled || gameStatus) return;

    if (!hasStarted) {
      setHasStarted(true);
    }

    if (choiceOne) {
      if (choiceOne.id !== card.id) {
        setChoiceTwo(card);
      }
    } else {
      setChoiceOne(card);
    }
  };

  // Evaluate pair match when two cards are selected
  useEffect(() => {
    if (!choiceOne || !choiceTwo) return undefined;

    setDisabled(true);
    const isMatch = choiceOne.slot === choiceTwo.slot;
    const nextTurns = turns + 1;

    if (isMatch) {
      const updatedCards = cards.map((card) =>
        card.slot === choiceOne.slot ? { ...card, matched: true } : card
      );
      setCards(updatedCards);
      setChoiceOne(null);
      setChoiceTwo(null);
      setTurns(nextTurns);

      const allMatched = updatedCards.every((card) => card.matched);
      if (allMatched) {
        setGameStatus('won');
        setModalOpen(true);

        const candidate =
          modeId === 'timed'
            ? { time: elapsedSeconds, turns: nextTurns }
            : modeId === 'countdown'
              ? { timeRemaining, turns: nextTurns }
              : { turns: nextTurns };

        const { scores, isNewBest: newBest } = recordBestScore(
          modeId,
          difficultyId,
          candidate
        );
        setBestScores(scores);
        setIsNewBest(newBest);
      } else if (modeId === 'moveLimit' && nextTurns >= difficulty.moveLimit) {
        setGameStatus('lost');
        setLossReason('moves');
        setModalOpen(true);
      } else {
        setDisabled(false);
      }
      return undefined;
    }

    mismatchTimerRef.current = setTimeout(() => {
      mismatchTimerRef.current = null;
      setChoiceOne(null);
      setChoiceTwo(null);
      setTurns(nextTurns);

      if (modeId === 'moveLimit' && nextTurns >= difficulty.moveLimit) {
        setGameStatus('lost');
        setLossReason('moves');
        setModalOpen(true);
      } else {
        setDisabled(false);
      }
    }, 850);

    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [choiceOne, choiceTwo]);

  const matchedPairs = cards.filter((card) => card.matched).length / 2;
  const movesLeft = Math.max(0, difficulty.moveLimit - turns);
  const currentBest = bestScores[getBestKey(modeId, difficultyId)];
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
                value={difficultyId}
                onChange={(e) => setDifficultyId(e.target.value)}
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label} ({d.gridLabel})
                  </option>
                ))}
              </select>
            </div>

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
          >
            {cards.map((card) => (
              <SingleCard
                key={card.id}
                card={card}
                themeId={themeId}
                handleChoice={handleChoice}
                flipped={
                  card === choiceOne || card === choiceTwo || card.matched
                }
                disabled={disabled || Boolean(gameStatus)}
              />
            ))}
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

            <p className="stat-item">
              <span className="stat-label">Best: </span>
              <span className="stat-value">
                {formatBestLabel(modeId, currentBest)}
              </span>
            </p>
          </div>

          <p className="mode-hint">{mode.description}</p>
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
          isNewBest={isNewBest}
          onPlayAgain={() => startNewGame()}
          onNextDifficulty={(nextId) => setDifficultyId(nextId)}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </>
  );
}

export default App;
