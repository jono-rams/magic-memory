import React, { useEffect, useRef, useState } from 'react';
import { formatTime } from '../utils/storage';
import { createDailyShareText } from '../utils/deck';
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
 * @param {number} props.maxStreak - Longest consecutive match streak in this run.
 * @param {boolean} props.isNewBest - Whether this run set a new personal best.
 * @param {object|null} [props.dailySummary] - Daily Challenge metadata when in daily mode.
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
  maxStreak,
  isNewBest,
  dailySummary = null,
  onPlayAgain,
  onNextDifficulty,
  onClose,
}) {
  const dialogRef = useRef(null);
  const [shareState, setShareState] = useState('idle'); // 'idle' | 'copied' | 'error'

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (status && !dialog.open) {
      setShareState('idle');
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    } else if (!status && dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [status]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  const handleShare = async () => {
    if (!dailySummary) return;
    const text = createDailyShareText({
      dateKey: dailySummary.dateKey,
      turns: dailySummary.officialTurns,
      maxStreak: dailySummary.officialMaxStreak,
      dailyStreak: dailySummary.currentStreak,
      gridLabel: difficulty.gridLabel,
    });

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setShareState('copied');
      } else {
        setShareState('error');
      }
    } catch {
      setShareState('error');
    }
  };

  const isWin = status === 'won';
  const isDaily = mode.id === 'daily';
  const heading = isWin
    ? isDaily
      ? 'Daily Complete!'
      : 'You Won!'
    : lossReason === 'time'
      ? "Time's Up!"
      : 'Out of Moves!';

  const subtitle = isWin
    ? isDaily
      ? `Solved today's ${difficulty.gridLabel} board (${dailySummary?.dateKey || ''}).`
      : `Cleared ${difficulty.label} (${difficulty.gridLabel}) in ${mode.label} mode.`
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

        {isWin && isNewBest && !isDaily && (
          <p className="game-modal-record">New Personal Best!</p>
        )}

        {isWin && isDaily && dailySummary && (
          <p className="game-modal-record">
            {dailySummary.isFirstCompletion
              ? `Daily Streak: ${dailySummary.currentStreak} day${dailySummary.currentStreak === 1 ? '' : 's'}`
              : `Practice replay (official: ${dailySummary.officialTurns} turns)`}
          </p>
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
          {(maxStreak >= 2 || isDaily) && (
            <div className="game-modal-stat">
              <dt>Best Streak</dt>
              <dd>{maxStreak}</dd>
            </div>
          )}
          <div className="game-modal-stat">
            <dt>Pairs</dt>
            <dd>
              {matchedPairs}/{difficulty.pairs}
            </dd>
          </div>
        </dl>

        {shareState === 'error' && (
          <p className="game-modal-note">
            Clipboard unavailable in this browser.
          </p>
        )}

        <div className="game-modal-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onPlayAgain}
          >
            {isDaily ? 'Replay for Fun' : 'Play Again'}
          </button>
          {isWin && isDaily && dailySummary && (
            <button type="button" className="btn" onClick={handleShare}>
              {shareState === 'copied' ? 'Copied!' : 'Share Result'}
            </button>
          )}
          {isWin && !isDaily && nextDifficulty && (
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
