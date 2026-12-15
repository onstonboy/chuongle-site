'use client';

import { useState } from 'react';
import { FiVolume2, FiChevronRight } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

const CARDS = [
  {
    hanzi: '知己知彼，百战不殆',
    pinyin: 'Zhī jǐ zhī bǐ, bǎi zhàn bù dài',
    meaning: 'Know yourself and know your enemy; in a hundred battles you will never be defeated.',
    source: 'The Art of War (孙子兵法)',
  },
  {
    hanzi: '千里之行，始于足下',
    pinyin: 'Qiān lǐ zhī xíng, shǐ yú zú xià',
    meaning: 'A journey of a thousand miles begins with a single step.',
    source: 'Dao De Jing (道德经)',
  },
  {
    hanzi: '请给我一杯冰美式',
    pinyin: 'Qǐng gěi wǒ yì bēi bīng měishì',
    meaning: 'Please give me an iced Americano.',
    source: 'Daily Café Mandarin',
  },
  {
    hanzi: '我们什么时候开会？',
    pinyin: 'Wǒmen shénme shíhou kāihuì?',
    meaning: 'When are we having the meeting?',
    source: 'Business Chinese',
  },
];

export default function HanLingoTool({ app }: { app: PromoApp }) {
  const [idx, setIdx] = useState(0);
  const [slow, setSlow] = useState(true);
  const card = CARDS[idx];

  const speak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(card.hanzi);
    utter.lang = 'zh-CN';
    utter.rate = slow ? 0.65 : 1.0;
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Mandarin Story Flashcards</h2>
      <p className={styles.sectionDesc}>
        Practice real-life phrases and classic Chinese wisdom with slow-speed pronunciation.
      </p>

      <div className={styles.flashcard}>
        <span className={styles.promoBadge}>{card.source}</span>
        <div className={styles.hanziText} lang="zh-CN">
          {card.hanzi}
        </div>
        <div className={styles.pinyinText}>{card.pinyin}</div>
        <p style={{ color: 'var(--color-text-secondary)', maxWidth: '52ch', margin: '0 auto' }}>
          {card.meaning}
        </p>

        <div className={styles.btnRow} style={{ justifyContent: 'center' }}>
          <button type="button" className={styles.btnPrimary} onClick={speak}>
            <FiVolume2 aria-hidden="true" />
            Listen ({slow ? '0.65× Slow' : '1.0× Normal'})
          </button>
          <button
            type="button"
            className={styles.chip}
            aria-pressed={slow}
            onClick={() => setSlow((s) => !s)}
          >
            Slow Audio: {slow ? 'On' : 'Off'}
          </button>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={() => setIdx((i) => (i + 1) % CARDS.length)}
          >
            Next Card
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <AppPromoBanner
        app={app}
        pitch="Learn Mandarin from hello to HSK 6 through Journey to the West, Liaozhai, and business dialogs."
        perks={['HSK 1–6 Stories', 'Native Slow Audio', 'Spaced Repetition']}
      />
    </div>
  );
}
