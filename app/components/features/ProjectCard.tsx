'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { Project } from '@/app/lib/types';
import { formatDownloads, formatRating } from '@/app/lib/format-metrics';
import { getStoreLinks } from '@/app/lib/store-links';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project }: { project: Project }) {
  const { id, name, imageUrl, tagline, screenshots, features, technologies } = project;
  const stores = getStoreLinks(project);
  const downloads = formatDownloads(project.downloads ?? 0);
  const rating = formatRating(project.rating ?? 0);
  const route = `/apps/${id}`;
  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <Image src={imageUrl} alt="" width={62} height={62} />
        <div>
          <small>{project.category === 'macos' ? 'macOS' : 'Mobile'}
            {project.isRecommended ? ' · Recommended' : project.isSpotlight ? ' · Spotlight' : ''}
          </small>
          <h3><Link href={route}>{name}</Link></h3>
        </div>
        <div className={styles.stores}>
          {stores.apple && <a href={stores.apple} aria-label={name + ' on App Store'}><FaApple /></a>}
          {stores.google && <a href={stores.google} aria-label={name + ' on Google Play'}><FaGooglePlay /></a>}
        </div>
      </div>
      <p>{tagline}</p>
      <details>
        <summary>Preview &amp; details</summary>
        {screenshots?.length ? (
          <div className={styles.shots} tabIndex={0} aria-label={name + ' screenshots'}>
            {screenshots.map((src, i) => (
              <img key={src} loading="lazy" src={src} alt={name + ' screen ' + (i+1)} />
            ))}
          </div>
        ) : null}
        <p>{project.description}</p>
        <ul>{features.slice(0, 3).map(feature => <li key={feature}>{feature}</li>)}</ul>
        <small>{technologies.join(' · ')}</small>
      </details>
      <div className={styles.bottom}>
        <span>{[downloads && downloads + ' downloads', rating && '★ ' + rating].filter(Boolean).join('  ·  ')}</span>
        <Link href={route}>View app ↗</Link>
      </div>
    </article>
  );
}
