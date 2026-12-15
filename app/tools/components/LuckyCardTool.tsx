'use client';

import { useState } from 'react';
import { FiShuffle } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

const DECKS: Record<string, { label: string; cards: string[] }> = {
  fortune: {
    label: 'Daily Fortune',
    cards: [
      'Ship the idea today — momentum beats perfection.',
      'A surprise message brings good news tonight.',
      'Say no to one distraction and reclaim 2 hours.',
      'Your next small habit will compound faster than expected.',
    ],
  },
  party: {
    label: 'Party Icebreaker',
    cards: [
      'Share the most embarrassing app on your home screen.',
      'Everyone points at who is most likely to go viral.',
      'Swap seats with the person across from you.',
      'Tell a 20-second story — the group votes if it is true.',
    ],
  },
};

export default function LuckyCardTool({ app }: { app: PromoApp }) {
  const [deckKey, setDeckKey] = useState<'fortune' | 'party'>('fortune');
  const [flipped, setFlipped] = useState<number | null>(null);
  const [order, setOrder] = useState([0, 1, 2, 3]);

  const deck = DECKS[deckKey];

  const shuffle = () => {
    setFlipped(null);
    setOrder((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Lucky Card Draw</h2>
      <p className={styles.sectionDesc}>
        Pick a deck, shuffle, and flip one mystery card for quick fortunes or party prompts.
      </p>

      <div className={styles.btnRow} style={{ marginTop: 0, marginBottom: '1rem' }}>
        {(['fortune', 'party'] as const).map((key) => (
          <button
            key={key}
            type="button"
            className={styles.chip}
            aria-pressed={deckKey === key}
            onClick={() => {
              setDeckKey(key);
              setFlipped(null);
            }}
          >
            {DECKS[key].label}
          </button>
        ))}
        <button type="button" className={styles.btnSecondary} onClick={shuffle}>
          <FiShuffle aria-hidden="true" />
          Shuffle Deck
        </button>
      </div>

      <div className={styles.cardGrid}>
        {order.map((cardIdx, slotIdx) => {
          const isOpen = flipped === slotIdx;
          return (
            <button
              key={slotIdx}
              type="button"
              className={`${styles.flipCard} ${isOpen ? styles.flipCardOpen : ''}`}
              aria-pressed={isOpen}
              onClick={() => setFlipped(isOpen ? null : slotIdx)}
            >
              <span className={styles.flipCardFace}>
                {isOpen ? deck.cards[cardIdx] : `Card #${slotIdx + 1} · Tap to reveal`}
              </span>
            </button>
          );
        })}
      </div>

      <AppPromoBanner
        app={app}
        pitch="Create custom card decks, unlock multiplayer party modes, and enjoy tactile haptics in Lucky Card."
        perks={['Custom Decks', 'Party Modes', 'Haptic Flip']}
      />
    </div>
  );
}
