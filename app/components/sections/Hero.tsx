'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/app/lib/site';
import type { Project } from '@/app/lib/types';
import styles from './Hero.module.css';

interface HeroProps {
  projectIcons?: Pick<Project, 'id' | 'name' | 'imageUrl'>[];
}

export default function Hero({ projectIcons = [] }: HeroProps) {
  const [active, setActive] = useState('');
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroWrapper}>
        <div className={styles.inner}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>
              {SITE.founder} · {SITE.tagline}
            </p>

            <h1 className={styles.headline}>{SITE.headline}</h1>
            <p className={styles.description}>{SITE.description}</p>

            <div className={styles.actions}>
              <Link href="#projects" className={styles.primaryBtn}>
                Browse apps
              </Link>
              <Link href="/tools" className={styles.secondaryBtn}>
                Free Web Tools
              </Link>
              <a
                href={SITE.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryBtn}
              >
                App Store
              </a>
              <a
                href={SITE.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryBtn}
              >
                Google Play
              </a>
            </div>

          </div>
          {projectIcons.length > 0 && (
            <nav aria-label="Explore apps" className={styles.shelf}>
              <div className={styles.grid}>
                {projectIcons.map(({ id, name, imageUrl }, index) => (
                  <Link
                    href={`/apps/${id}`}
                    key={id}
                    prefetch={false}
                    aria-label={name}
                    onMouseEnter={() => setActive(name)}
                    onMouseLeave={() => setActive('')}
                    onFocus={() => setActive(name)}
                    onBlur={() => setActive('')}
                    style={{ animationDelay: `${index * 32}ms` }}
                  >
                    <Image src={imageUrl} alt="" width={88} height={88} />
                  </Link>
                ))}
              </div>
              <span>{active || `Explore all ${projectIcons.length} apps`}</span>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
