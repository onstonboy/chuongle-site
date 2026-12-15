'use client';

import { useState } from 'react';
import { FiDownload, FiRefreshCw } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

const QUOTES = [
  { text: 'Discipline is choosing between what you want now and what you want most.', author: 'Abraham Lincoln' },
  { text: 'Simplicity is about subtracting the obvious and adding the meaningful.', author: 'John Maeda' },
  { text: 'Small daily improvements over time lead to stunning results.', author: 'Robin Sharma' },
  { text: 'Focus is saying no to a hundred good ideas.', author: 'Steve Jobs' },
  { text: 'Do the hard things first. Everything else becomes effortless.', author: 'Daily Quote' },
];

const THEMES = [
  { id: 'indigo', label: 'Midnight Indigo', bg: '#0F172A', accent: '#818CF8', text: '#F8FAFC' },
  { id: 'obsidian', label: 'Obsidian Gold', bg: '#09090B', accent: '#FBBF24', text: '#FAFAFA' },
  { id: 'emerald', label: 'Deep Forest', bg: '#052E16', accent: '#34D399', text: '#ECFDF5' },
];

export default function QuoteCardTool({ app }: { app: PromoApp }) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [customText, setCustomText] = useState(QUOTES[0].text);
  const [customAuthor, setCustomAuthor] = useState(QUOTES[0].author);
  const [themeId, setThemeId] = useState('indigo');

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];

  const nextQuote = () => {
    const next = (quoteIdx + 1) % QUOTES.length;
    setQuoteIdx(next);
    setCustomText(QUOTES[next].text);
    setCustomAuthor(QUOTES[next].author);
  };

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, 1080, 1080);

    const grad = ctx.createRadialGradient(540, 320, 60, 540, 540, 640);
    grad.addColorStop(0, `${theme.accent}33`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1080);

    ctx.fillStyle = theme.accent;
    ctx.font = 'bold 84px Georgia, serif';
    ctx.fillText('“', 110, 290);

    ctx.fillStyle = theme.text;
    ctx.font = 'bold 46px sans-serif';
    const words = customText.split(' ');
    let line = '';
    let y = 390;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > 860) {
        ctx.fillText(line, 110, y);
        line = word;
        y += 64;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 110, y);

    ctx.fillStyle = theme.accent;
    ctx.font = '28px sans-serif';
    ctx.fillText(`— ${customAuthor}`, 110, y + 84);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '22px monospace';
    ctx.fillText('chuongle.dev/tools · Daily Quote', 110, 980);

    const link = document.createElement('a');
    link.download = 'quote-card.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Daily Quote Card Studio</h2>
      <p className={styles.sectionDesc}>
        Turn a daily thought into a crisp 1080×1080 social card ready for Instagram, Threads, or X.
      </p>

      <div className={styles.gridTwo}>
        <div>
          <label htmlFor="quote-text" className={styles.label}>
            Quote text
          </label>
          <textarea
            id="quote-text"
            className={styles.textarea}
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
          />

          <label htmlFor="quote-author" className={styles.label} style={{ marginTop: '0.85rem' }}>
            Author
          </label>
          <input
            id="quote-author"
            type="text"
            className={styles.input}
            value={customAuthor}
            onChange={(e) => setCustomAuthor(e.target.value)}
          />

          <span className={styles.label} style={{ marginTop: '1rem' }}>
            Card Theme
          </span>
          <div className={styles.chipGrid}>
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={styles.chip}
                aria-pressed={themeId === t.id}
                onClick={() => setThemeId(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className={styles.btnRow}>
            <button type="button" className={styles.btnPrimary} onClick={handleDownload}>
              <FiDownload aria-hidden="true" />
              Download 1080px PNG
            </button>
            <button type="button" className={styles.btnSecondary} onClick={nextQuote}>
              <FiRefreshCw aria-hidden="true" />
              Next Quote
            </button>
          </div>
        </div>

        <div
          className={styles.quotePreview}
          style={{
            background: `radial-gradient(circle at top right, ${theme.accent}24, transparent 55%), ${theme.bg}`,
            color: theme.text,
          }}
        >
          <span style={{ fontSize: '2.5rem', lineHeight: 1, color: theme.accent }}>“</span>
          <p className={styles.quoteBody}>{customText || 'Write something inspiring...'}</p>
          <p className={styles.quoteAuthor} style={{ color: theme.accent }}>
            — {customAuthor || 'Unknown'}
          </p>
        </div>
      </div>

      <AppPromoBanner
        app={app}
        pitch="Get home screen quote widgets, 1,000+ curated quotes, and daily motivation reminders."
        perks={['Home Widgets', '1,000+ Quotes', 'Daily Reminders']}
      />
    </div>
  );
}
