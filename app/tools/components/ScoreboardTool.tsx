'use client';

import { useState } from 'react';
import { FiRotateCcw, FiPlus, FiMinus } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

interface Player {
  id: string;
  name: string;
  score: number;
  color: string;
}

const INITIAL_PLAYERS: Player[] = [
  { id: 'p1', name: 'Player 1', score: 0, color: '#6366F1' },
  { id: 'p2', name: 'Player 2', score: 0, color: '#EC4899' },
  { id: 'p3', name: 'Player 3', score: 0, color: '#10B981' },
  { id: 'p4', name: 'Player 4', score: 0, color: '#F59E0B' },
];

export default function ScoreboardTool({ app }: { app: PromoApp }) {
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [playerCount, setPlayerCount] = useState(2);

  const visiblePlayers = players.slice(0, playerCount);
  const topScore = Math.max(...visiblePlayers.map((p) => p.score));

  const updateScore = (id: string, delta: number) => {
    setPlayers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, score: p.score + delta } : p))
    );
  };

  const updateName = (id: string, name: string) => {
    setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, name } : p)));
  };

  const resetAll = () => {
    setPlayers((prev) => prev.map((p) => ({ ...p, score: 0 })));
  };

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Live Game Scoreboard</h2>
      <p className={styles.sectionDesc}>
        Fast, high-contrast score tracker for board games, card nights, and friendly matches.
      </p>

      <div className={styles.btnRow} style={{ marginTop: 0, marginBottom: '1rem' }}>
        {[2, 3, 4].map((count) => (
          <button
            key={count}
            type="button"
            className={styles.chip}
            aria-pressed={playerCount === count}
            onClick={() => setPlayerCount(count)}
          >
            {count} Players
          </button>
        ))}
        <button type="button" className={styles.btnSecondary} onClick={resetAll}>
          <FiRotateCcw aria-hidden="true" />
          Reset Scores
        </button>
      </div>

      <div className={styles.scoreGrid}>
        {visiblePlayers.map((p) => {
          const isLeader = topScore > 0 && p.score === topScore;
          return (
            <div
              key={p.id}
              className={styles.scoreCard}
              style={{ borderTop: `4px solid ${p.color}` }}
            >
              <div className={styles.inlineRow} style={{ justifyContent: 'space-between' }}>
                <input
                  aria-label={`Name for ${p.id}`}
                  type="text"
                  className={styles.input}
                  style={{ padding: '0.35rem 0.6rem', minBlockSize: 34, fontSize: '0.88rem' }}
                  value={p.name}
                  onChange={(e) => updateName(p.id, e.target.value)}
                />
                {isLeader && <span className={styles.leaderBadge}>Lead</span>}
              </div>

              <div className={styles.scoreValue}>{p.score}</div>

              <div className={styles.btnRow} style={{ justifyContent: 'center', marginTop: 0 }}>
                <button
                  type="button"
                  className={styles.btnSecondary}
                  aria-label={`Decrease ${p.name} by 1`}
                  onClick={() => updateScore(p.id, -1)}
                >
                  <FiMinus aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.btnPrimary}
                  aria-label={`Increase ${p.name} by 1`}
                  onClick={() => updateScore(p.id, 1)}
                >
                  <FiPlus aria-hidden="true" />1
                </button>
                <button
                  type="button"
                  className={styles.btnSecondary}
                  aria-label={`Increase ${p.name} by 5`}
                  onClick={() => updateScore(p.id, 5)}
                >
                  +5
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <AppPromoBanner
        app={app}
        pitch="Save match history, add unlimited players, and customize win rules in Score Counter."
        perks={['Game History', 'Unlimited Players', 'Custom Rules']}
      />
    </div>
  );
}
