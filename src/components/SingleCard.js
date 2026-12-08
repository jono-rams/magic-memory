import './SingleCard.css';
import { CardBackArt, CardFaceArt, getCardDefinition } from '../data/cardArt';

/**
 * Interactive memory card with accessible button semantics and smooth flip animation.
 * @param {object} props - Component props.
 * @param {{ id: number, slot: number, matched: boolean }} props.card - Card state object.
 * @param {string} props.themeId - Active theme identifier.
 * @param {(card: object) => void} props.handleChoice - Selection callback.
 * @param {boolean} props.flipped - Whether the card face is currently visible.
 * @param {boolean} props.disabled - Whether clicks are temporarily locked.
 * @returns {JSX.Element} Rendered card element.
 */
export default function SingleCard({
  card,
  themeId,
  handleChoice,
  flipped,
  disabled,
}) {
  const cardDef = getCardDefinition(themeId, card.slot);

  const handleClick = () => {
    if (!disabled && !flipped) {
      handleChoice(card);
    }
  };

  return (
    <button
      type="button"
      className={`card ${flipped ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`}
      onClick={handleClick}
      disabled={disabled || flipped}
      aria-label={flipped ? cardDef.name : 'Face-down card'}
      aria-pressed={flipped}
    >
      <div className="card-inner">
        <div className="card-face front">
          <CardFaceArt themeId={themeId} slot={card.slot} />
        </div>
        <div className="card-face back">
          <CardBackArt themeId={themeId} />
        </div>
      </div>
    </button>
  );
}
