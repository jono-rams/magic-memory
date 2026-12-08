import React from 'react';
import { MAGIC_CARDS, MagicCardBack } from './decks/magicDeck';
import { CHRISTMAS_CARDS, ChristmasCardBack } from './decks/christmasDeck';
import { AUTUMN_CARDS, AutumnCardBack } from './decks/autumnDeck';
import { FOREST_CARDS, ForestCardBack } from './decks/forestDeck';

const DECKS = {
  magic: MAGIC_CARDS,
  christmas: CHRISTMAS_CARDS,
  autumn: AUTUMN_CARDS,
  forest: FOREST_CARDS,
};

const BACKS = {
  magic: MagicCardBack,
  christmas: ChristmasCardBack,
  autumn: AutumnCardBack,
  forest: ForestCardBack,
};

/**
 * Retrieve the card definition for a theme and slot index (0-17).
 * @param {string} themeId - Active theme identifier.
 * @param {number} slot - Stable card slot index.
 * @returns {{ name: string, bg: string, render: () => JSX.Element }} Card art entry.
 */
export const getCardDefinition = (themeId, slot) => {
  const deck = DECKS[themeId] || MAGIC_CARDS;
  return deck[slot % deck.length];
};

/**
 * Render the illustrated front face of a card for the given theme and slot.
 * @param {{ themeId: string, slot: number }} props - Component props.
 * @returns {JSX.Element} SVG card illustration.
 */
export const CardFaceArt = ({ themeId, slot }) => {
  const cardDef = getCardDefinition(themeId, slot);
  return (
    <svg viewBox="0 0 120 120" className="card-svg" aria-hidden="true">
      <rect width="120" height="120" fill={cardDef.bg} />
      {cardDef.render()}
    </svg>
  );
};

/**
 * Render the themed card back illustration.
 * @param {{ themeId: string }} props - Component props.
 * @returns {JSX.Element} SVG card back.
 */
export const CardBackArt = ({ themeId }) => {
  const BackComponent = BACKS[themeId] || MagicCardBack;
  return <BackComponent />;
};
