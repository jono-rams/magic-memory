import './SingleCard.css';
import { CardBackArt, CardFaceArt, getCardDefinition } from '../data/cardArt';

/**
 * Interactive memory card with accessible button semantics, keyboard navigation, and smooth flip animation.
 * @param {object} props - Component props.
 * @param {{ id: number, slot: number, matched: boolean }} props.card - Card state object.
 * @param {string} props.themeId - Active theme identifier.
 * @param {(card: object) => void} props.handleChoice - Selection callback.
 * @param {boolean} props.flipped - Whether the card face is actively flipped up.
 * @param {boolean} [props.revealed=false] - Whether an unmatched card is revealed after losing.
 * @param {boolean} props.disabled - Whether clicks are temporarily locked.
 * @param {number} [props.tabIndex=0] - Roving tabindex for arrow-key grid navigation.
 * @param {(event: KeyboardEvent) => void} [props.onKeyDown] - Grid keyboard navigation handler.
 * @param {(element: HTMLButtonElement|null) => void} [props.cardRef] - Ref callback for focus management.
 * @returns {JSX.Element} Rendered card element.
 */
export default function SingleCard({
  card,
  themeId,
  handleChoice,
  flipped,
  revealed = false,
  disabled,
  tabIndex = 0,
  onKeyDown,
  cardRef,
}) {
  const cardDef = getCardDefinition(themeId, card.slot);
  const faceVisible = flipped || revealed;

  const handleClick = () => {
    if (!disabled && !flipped && !revealed) {
      handleChoice(card);
    }
  };

  let ariaLabel = 'Face-down card';
  if (flipped) {
    ariaLabel = cardDef.name;
  } else if (revealed) {
    ariaLabel = `${cardDef.name} (unmatched)`;
  }

  return (
    <button
      ref={cardRef}
      type="button"
      className={`card ${faceVisible ? 'flipped' : ''} ${card.matched ? 'matched' : ''} ${revealed && !card.matched ? 'revealed' : ''}`}
      onClick={handleClick}
      onKeyDown={onKeyDown}
      disabled={disabled || faceVisible}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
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
