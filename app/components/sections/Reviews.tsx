'use client';

import { useRef } from 'react';
import { FaStar } from 'react-icons/fa';
import SectionHeader from '@/app/components/ui/SectionHeader';
import { AppReview } from '@/app/lib/reviews';
import styles from './Reviews.module.css';

interface ReviewsProps {
  reviews: AppReview[];
}

export default function Reviews({ reviews }: ReviewsProps) {
  const track = useRef<HTMLDivElement>(null);
  function step(direction: number) {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * ((el.firstElementChild?.clientWidth || 0) + 18) });
  }
  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          eyebrow="Reviews"
          title="What users say"
          description="Real reviews from Google Play across our apps."
        />

        <div className={styles.controls}>
          <button aria-label="Previous review" onClick={() => step(-1)}>←</button>
          <button aria-label="Next review" onClick={() => step(1)}>→</button>
        </div>
        <div ref={track} tabIndex={0} className={styles.grid}>
          {reviews.map((review, index) => (
            <figure key={index} className={styles.card}>
              <div
                className={styles.stars}
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, i) => (
                  <FaStar key={i} aria-hidden="true" />
                ))}
              </div>
              <blockquote className={styles.quote}>
                {review.content}
              </blockquote>
              <div className={styles.meta}>
                <span className={styles.appName}>{review.appName}</span>
                {review.author && (
                  <span className={styles.author}>— {review.author}</span>
                )}
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
