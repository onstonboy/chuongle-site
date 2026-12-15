'use client';

import { useState, useMemo } from 'react';
import { FiCopy, FiCheck, FiRepeat } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

type SlangMode = 'teencode' | 'morse' | 'cipher';

const TEENCODE_MAP: Record<string, string> = {
  a: '4', A: '4',
  e: '3', E: '3',
  i: 'j', I: 'J',
  o: '0', O: '0',
  s: '5', S: '5',
  t: '7', T: '7',
  b: '8', B: '8',
  g: '9', G: '9',
  k: '|<', K: '|<',
};

const MORSE_MAP: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.',
  G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..',
  M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..', '0': '-----', '1': '.----', '2': '..---',
  '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
  '8': '---..', '9': '----.', ' ': '/',
};

const REVERSE_MORSE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_MAP).map(([k, v]) => [v, k])
);

function xorCipher(text: string, key: string): string {
  if (!key) return text;
  const bytes = new TextEncoder().encode(text);
  const keyBytes = new TextEncoder().encode(key);
  const out = bytes.map((b, i) => b ^ keyBytes[i % keyBytes.length]);
  let bin = '';
  out.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

function xorDecipher(encoded: string, key: string): string {
  if (!key) return encoded;
  try {
    const bin = atob(encoded.trim());
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const keyBytes = new TextEncoder().encode(key);
    const out = bytes.map((b, i) => b ^ keyBytes[i % keyBytes.length]);
    return new TextDecoder().decode(out);
  } catch {
    return 'Unable to decode — check your secret phrase or encoded text.';
  }
}

export default function SecretSlangTool({ app }: { app: PromoApp }) {
  const [mode, setMode] = useState<SlangMode>('teencode');
  const [direction, setDirection] = useState<'encode' | 'decode'>('encode');
  const [input, setInput] = useState('Meet me at the coffee shop at 8pm');
  const [passphrase, setPassphrase] = useState('cdev2026');
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    if (!input) return '';
    if (mode === 'teencode') {
      if (direction === 'encode') {
        return input
          .split('')
          .map((ch) => TEENCODE_MAP[ch] ?? ch)
          .join('');
      }
      return input
        .replace(/\|</g, 'k')
        .replace(/4/g, 'a')
        .replace(/3/g, 'e')
        .replace(/0/g, 'o')
        .replace(/5/g, 's')
        .replace(/7/g, 't')
        .replace(/8/g, 'b')
        .replace(/9/g, 'g');
    }

    if (mode === 'morse') {
      if (direction === 'encode') {
        return input
          .toUpperCase()
          .split('')
          .map((ch) => MORSE_MAP[ch] ?? ch)
          .join(' ');
      }
      return input
        .trim()
        .split(/\s+/)
        .map((code) => REVERSE_MORSE[code] ?? code)
        .join('');
    }

    return direction === 'encode'
      ? xorCipher(input, passphrase)
      : xorDecipher(input, passphrase);
  }, [input, mode, direction, passphrase]);

  const handleSwap = () => {
    setInput(output);
    setDirection((d) => (d === 'encode' ? 'decode' : 'encode'));
  };

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Secret Slang &amp; Cipher</h2>
      <p className={styles.sectionDesc}>
        Turn everyday messages into nostalgic 2004 teencode, Morse code, or phrase-locked ciphers only your friends can decode.
      </p>

      <div className={styles.chipGrid}>
        <button
          type="button"
          className={styles.chip}
          aria-pressed={mode === 'teencode'}
          onClick={() => setMode('teencode')}
        >
          2004 Teencode
        </button>
        <button
          type="button"
          className={styles.chip}
          aria-pressed={mode === 'morse'}
          onClick={() => setMode('morse')}
        >
          Morse Code
        </button>
        <button
          type="button"
          className={styles.chip}
          aria-pressed={mode === 'cipher'}
          onClick={() => setMode('cipher')}
        >
          Phrase-Locked Cipher
        </button>
      </div>

      {mode === 'cipher' && (
        <div style={{ marginBottom: '1rem', maxWidth: 360 }}>
          <label htmlFor="cipher-passphrase" className={styles.label}>
            Secret Passphrase
          </label>
          <input
            id="cipher-passphrase"
            type="text"
            className={styles.input}
            value={passphrase}
            onChange={(e) => setPassphrase(e.target.value)}
            placeholder="Enter shared secret phrase"
          />
        </div>
      )}

      <div className={styles.gridTwo}>
        <div>
          <label htmlFor="slang-input" className={styles.label}>
            {direction === 'encode' ? 'Plain Text' : 'Encoded Text'}
          </label>
          <textarea
            id="slang-input"
            className={styles.textarea}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="slang-output" className={styles.label}>
            {direction === 'encode' ? 'Transformed Output' : 'Decoded Output'}
          </label>
          <textarea
            id="slang-output"
            className={styles.textarea}
            value={output}
            readOnly
          />
        </div>
      </div>

      <div className={styles.btnRow}>
        <button type="button" className={styles.btnPrimary} onClick={handleCopy}>
          {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
          {copied ? 'Copied!' : 'Copy Output'}
        </button>
        <button type="button" className={styles.btnSecondary} onClick={handleSwap}>
          <FiRepeat aria-hidden="true" />
          Swap ({direction === 'encode' ? 'Switch to Decode' : 'Switch to Encode'})
        </button>
        <button
          type="button"
          className={styles.chip}
          onClick={() => {
            setDirection('encode');
            setInput('Secret coffee meetup tonight at 9');
          }}
        >
          Sample Phrase
        </button>
      </div>

      <AppPromoBanner
        app={app}
        pitch="Unlock custom slang dictionaries, keyboard extensions, and instant phrase-locked sharing with Morsey."
        perks={['Custom Slang Packs', 'Keyboard Extension', 'Instant Share']}
      />
    </div>
  );
}
