'use client';

import { useState, useMemo } from 'react';
import { FiCopy, FiCheck } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

const VIBES: Record<string, { label: string; templates: string[]; tags: string }> = {
  travel: {
    label: 'Travel',
    templates: [
      'Collecting moments in {topic}, one flight at a time.',
      'Left my routine behind — found {topic} instead.',
      'Golden hour hits different around {topic}.',
    ],
    tags: '#travelgram #wanderlust #exploremore #cityscape',
  },
  coffee: {
    label: 'Coffee & Chill',
    templates: [
      'Powered by {topic} and quiet mornings.',
      'First sip of {topic}, then we ship.',
      'Slowing down for a moment with {topic}.',
    ],
    tags: '#coffeetime #morningritual #slowliving #cafevibes',
  },
  indie: {
    label: 'Indie & Tech',
    templates: [
      'Late night build session: {topic} is coming together.',
      'Shipping {topic} — simple tools, zero bloat.',
      'Behind the scenes working on {topic}.',
    ],
    tags: '#buildinpublic #indiedev #minimalsetup #productdesign',
  },
};

export default function CaptionHelperTool({ app }: { app: PromoApp }) {
  const [vibe, setVibe] = useState<'travel' | 'coffee' | 'indie'>('coffee');
  const [topic, setTopic] = useState('iced latte');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const pack = VIBES[vibe];
  const captions = useMemo(
    () =>
      pack.templates.map(
        (tpl) => `${tpl.replace('{topic}', topic.trim() || 'today')}\n\n${pack.tags}`
      ),
    [pack, topic]
  );

  const copyOne = async (text: string, idx: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  };

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Social Caption &amp; Hashtag Styler</h2>
      <p className={styles.sectionDesc}>
        Pick a mood and enter a keyword to generate ready-to-post captions with curated hashtags.
      </p>

      <div className={styles.chipGrid}>
        {(['coffee', 'travel', 'indie'] as const).map((key) => (
          <button
            key={key}
            type="button"
            className={styles.chip}
            aria-pressed={vibe === key}
            onClick={() => setVibe(key)}
          >
            {VIBES[key].label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 420, marginBottom: '1rem' }}>
        <label htmlFor="caption-topic" className={styles.label}>
          Photo subject or keyword
        </label>
        <input
          id="caption-topic"
          type="text"
          className={styles.input}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. sunset, Tokyo, desk setup"
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {captions.map((cap, idx) => (
          <div key={idx} className={styles.faqItem} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center' }}>
            <pre style={{ fontFamily: 'inherit', whiteSpace: 'pre-wrap', fontSize: '0.9rem', margin: 0 }}>
              {cap}
            </pre>
            <button
              type="button"
              className={styles.btnSecondary}
              onClick={() => copyOne(cap, idx)}
            >
              {copiedIdx === idx ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              {copiedIdx === idx ? 'Copied' : 'Copy'}
            </button>
          </div>
        ))}
      </div>

      <AppPromoBanner
        app={app}
        pitch="Let Gemini AI analyze your actual photos and craft tailored captions in 30+ languages with AI Caption."
        perks={['Gemini AI Vision', 'Photo Mood Match', '30+ Languages']}
      />
    </div>
  );
}
