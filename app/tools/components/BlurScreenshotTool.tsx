'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { FiDownload, FiRotateCcw, FiTrash2, FiUpload } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

interface RedactBox {
  x: number;
  y: number;
  w: number;
  h: number;
  mode: 'blur' | 'blackout';
}

export default function BlurScreenshotTool({ app }: { app: PromoApp }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasImage, setHasImage] = useState(false);
  const [mode, setMode] = useState<'blur' | 'blackout'>('blur');
  const [boxes, setBoxes] = useState<RedactBox[]>([]);
  const [draftBox, setDraftBox] = useState<RedactBox | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const startPoint = useRef<{ x: number; y: number } | null>(null);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const allBoxes = draftBox ? [...boxes, draftBox] : boxes;
    for (const box of allBoxes) {
      const rx = box.w < 0 ? box.x + box.w : box.x;
      const ry = box.h < 0 ? box.y + box.h : box.y;
      const rw = Math.abs(box.w);
      const rh = Math.abs(box.h);
      if (rw < 2 || rh < 2) continue;

      if (box.mode === 'blackout') {
        ctx.fillStyle = '#09090B';
        ctx.fillRect(rx, ry, rw, rh);
      } else {
        ctx.save();
        ctx.beginPath();
        ctx.rect(rx, ry, rw, rh);
        ctx.clip();
        ctx.filter = 'blur(14px)';
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        ctx.restore();
      }
    }

    if (draftBox) {
      const rx = draftBox.w < 0 ? draftBox.x + draftBox.w : draftBox.x;
      const ry = draftBox.h < 0 ? draftBox.y + draftBox.h : draftBox.y;
      ctx.save();
      ctx.strokeStyle = '#818CF8';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(rx, ry, Math.abs(draftBox.w), Math.abs(draftBox.h));
      ctx.restore();
    }
  }, [boxes, draftBox]);

  useEffect(() => {
    if (hasImage) redraw();
  }, [hasImage, redraw]);

  const loadImageSrc = (src: string) => {
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      const canvas = canvasRef.current;
      if (canvas) {
        const maxW = 960;
        const scale = img.width > maxW ? maxW / img.width : 1;
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
      }
      setBoxes([]);
      setDraftBox(null);
      setHasImage(true);
    };
    img.src = src;
  };

  const loadFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') loadImageSrc(reader.result);
    };
    reader.readAsDataURL(file);
  }, []);

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const item = Array.from(e.clipboardData?.items ?? []).find((i) =>
        i.type.startsWith('image/')
      );
      const file = item?.getAsFile();
      if (file) loadFile(file);
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [loadFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) loadFile(file);
  };

  const loadSampleImage = () => {
    const sample = document.createElement('canvas');
    sample.width = 720;
    sample.height = 420;
    const ctx = sample.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#18181B';
    ctx.fillRect(0, 0, 720, 420);
    ctx.fillStyle = '#27272A';
    ctx.fillRect(36, 36, 648, 348);
    ctx.fillStyle = '#FAFAFA';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Order Confirmation #9842-SECRET', 64, 96);
    ctx.fillStyle = '#A1A1AA';
    ctx.font = '18px monospace';
    ctx.fillText('Email: founder.private@example.com', 64, 160);
    ctx.fillText('API Key: sk-live-9876543210-hidden', 64, 210);
    ctx.fillText('Phone: +1 (415) 555-0199', 64, 260);
    ctx.fillStyle = '#818CF8';
    ctx.fillText('Drag across any sensitive line to blur or blackout', 64, 330);
    loadImageSrc(sample.toDataURL('image/png'));
  };

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!hasImage) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getCoords(e);
    startPoint.current = pt;
    setDraftBox({ x: pt.x, y: pt.y, w: 0, h: 0, mode });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!startPoint.current) return;
    const pt = getCoords(e);
    setDraftBox({
      x: startPoint.current.x,
      y: startPoint.current.y,
      w: pt.x - startPoint.current.x,
      h: pt.y - startPoint.current.y,
      mode,
    });
  };

  const handlePointerUp = () => {
    if (draftBox && (Math.abs(draftBox.w) > 4 || Math.abs(draftBox.h) > 4)) {
      setBoxes((prev) => [...prev, draftBox]);
    }
    startPoint.current = null;
    setDraftBox(null);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'redacted-screenshot.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Blur &amp; Redact Screenshot</h2>
      <p className={styles.sectionDesc}>
        Hide emails, API keys, or faces before posting online. Processed 100% locally on your device — your image never leaves your browser.
      </p>

      <div className={styles.btnRow} style={{ marginTop: 0, marginBottom: '1rem' }}>
        <label className={styles.btnPrimary} style={{ cursor: 'pointer' }}>
          <FiUpload aria-hidden="true" />
          Choose Image
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
        </label>
        <button type="button" className={styles.btnSecondary} onClick={loadSampleImage}>
          Try Sample Image
        </button>
        <button
          type="button"
          className={styles.chip}
          aria-pressed={mode === 'blur'}
          onClick={() => setMode('blur')}
        >
          Blur
        </button>
        <button
          type="button"
          className={styles.chip}
          aria-pressed={mode === 'blackout'}
          onClick={() => setMode('blackout')}
        >
          Blackout
        </button>
      </div>

      {!hasImage && (
        <div
          className={`${styles.dropzone} ${isDraggingFile ? styles.dropzoneActive : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDraggingFile(true);
          }}
          onDragLeave={() => setIsDraggingFile(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDraggingFile(false);
            const file = e.dataTransfer.files?.[0];
            if (file) loadFile(file);
          }}
        >
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Drop an image, paste a screenshot (<strong>Ctrl/Cmd + V</strong>), or click <strong>Try Sample Image</strong>.
          </p>
        </div>
      )}

      <div className={styles.canvasWrap} style={{ display: hasImage ? 'flex' : 'none' }}>
        <canvas
          ref={canvasRef}
          className={styles.redactCanvas}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        />
      </div>

      {hasImage && (
        <div className={styles.btnRow}>
          <button
            type="button"
            className={styles.btnPrimary}
            onClick={handleDownload}
          >
            <FiDownload aria-hidden="true" />
            Download Redacted PNG
          </button>
          <button
            type="button"
            className={styles.btnSecondary}
            disabled={boxes.length === 0}
            onClick={() => setBoxes((prev) => prev.slice(0, -1))}
          >
            <FiRotateCcw aria-hidden="true" />
            Undo
          </button>
          <button
            type="button"
            className={styles.btnSecondary}
            disabled={boxes.length === 0}
            onClick={() => setBoxes([])}
          >
            <FiTrash2 aria-hidden="true" />
            Clear All
          </button>
        </div>
      )}

      <AppPromoBanner
        app={app}
        pitch="Auto-detect & hide sensitive text, emails, and faces in 1 tap from your iPhone or Android share sheet."
        perks={['Auto OCR Detection', 'Face Blur', 'Share Sheet']}
      />
    </div>
  );
}
