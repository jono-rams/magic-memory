import React, { useEffect, useRef } from 'react';
import { formatTime } from '../utils/storage';
import './GameModal.css';

/**
 * Accessible native dialog modal summarizing win or game-over results.
 * @param {object} props - Component props.
 * @param {'won'|'lost'|null} props.status - Current end-of-game status.
 * @param {string} props.lossReason - Reason for loss ('time' or 'moves').
 * @param {object} props.mode - Active mode config.
 * @param {object} props.difficulty - Active difficulty config.
 * @param {object|null} props.nextDifficulty - Next difficulty tier, if available.
 * @param {number} props.turns - Turns taken.
 * @param {number} props.elapsedSeconds - Elapsed seconds.
 * @param {number} props.timeRemaining - Remaining seconds in countdown mode.
 * @param {number} props.matchedPairs - Pairs matched so far.
 * @param {boolean} props.isNewBest - Whether this run set a new personal best.
 * @param {() => void} props.onPlayAgain - Restart handler.
 * @param {(difficultyId: string) => void} props.onNextDifficulty - Advance difficulty handler.
 * @param {() => void} props.onClose - Close modal handler.
 * @returns {JSX.Element} Native dialog element.
 */
export default function GameModal({
  status,
  lossReason,
  mode,
  difficulty,
  nextDifficulty,
  turns,
  elapsedSeconds,
  timeRemaining,
  matchedPairs,
  isNewBest,
  onPlayAgain,
  onNextDifficulty,
  onClose,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (status && !dialog.open) {
      dialog.showModal();
    } else if (!status && dialog.open) {
      dialog.close();
    }
  }, [status]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  const isWin = status === 'won';
  const heading = isWin
    ? 'You Won!'
    : lossReason === 'time'
      ? "Time's Up!"
      : 'Out of Moves!';

  const subtitle = isWin
    ? `Cleared ${difficulty.label} (${difficulty.gridLabel}) in ${mode.label} mode.`
    : `Matched ${matchedPairs} of ${difficulty.pairs} pairs on ${difficulty.label}.`;

  return (
    <dialog
      ref={dialogRef}
      className="game-modal"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="game-modal-content">
        <h2 className="game-modal-title">{heading}</h2>
        <p className="game-modal-subtitle">{subtitle}</p>

        {isWin && isNewBest && (
          <p className="game-modal-record">New Personal Best!</p>
        )}

        <dl className="game-modal-stats">
          <div className="game-modal-stat">
            <dt>Turns</dt>
            <dd>{turns}</dd>
          </div>
          {mode.id === 'timed' && (
            <div className="game-modal-stat">
              <dt>Time</dt>
              <dd>{formatTime(elapsedSeconds)}</dd>
            </div>
          )}
          {mode.id === 'countdown' && (
            <div className="game-modal-stat">
              <dt>Time Left</dt>
              <dd>{formatTime(timeRemaining)}</dd>
            </div>
          )}
          {mode.id === 'moveLimit' && (
            <div className="game-modal-stat">
              <dt>Move Budget</dt>
              <dd>{difficulty.moveLimit}</dd>
            </div>
          )}
          <div className="game-modal-stat">
            <dt>Pairs</dt>
            <dd>
              {matchedPairs}/{difficulty.pairs}
            </dd>
          </div>
        </dl>

        <div className="game-modal-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onPlayAgain}
          >
            Play Again
          </button>
          {isWin && nextDifficulty && (
            <button
              type="button"
              className="btn"
              onClick={() => onNextDifficulty(nextDifficulty.id)}
            >
              Try {nextDifficulty.label} ({nextDifficulty.gridLabel})
            </button>
          )}
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            View Board
          </button>
        </div>
      </div>
    </dialog>
  );
}
