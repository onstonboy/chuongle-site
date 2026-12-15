import Link from 'next/link';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import styles from '../tools.module.css';

export interface PromoApp {
  id: string;
  name: string;
  tagline: string;
  imageUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
}

interface AppPromoBannerProps {
  app: PromoApp;
  pitch: string;
  perks?: string[];
}

export default function AppPromoBanner({ app, pitch, perks = [] }: AppPromoBannerProps) {
  return (
    <aside className={styles.promoCard} aria-label={`Recommended app: ${app.name}`}>
      <div className={styles.promoInfo}>
        {app.imageUrl && (
          <img
            src={app.imageUrl}
            alt=""
            className={styles.promoIcon}
            loading="lazy"
          />
        )}
        <div>
          <span className={styles.promoBadge}>Built by CDev · Full Native App</span>
          <h3 className={styles.promoTitle}>{app.name}</h3>
          <p className={styles.promoDesc}>{pitch}</p>
          {perks.length > 0 && (
            <div className={styles.promoPerks}>
              {perks.map((perk) => (
                <span key={perk} className={styles.promoPerk}>
                  + {perk}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={styles.promoActions}>
        {app.appStoreUrl && (
          <a
            href={app.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnPrimary}
          >
            <FaApple aria-hidden="true" />
            App Store
          </a>
        )}
        {app.playStoreUrl && (
          <a
            href={app.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnSecondary}
          >
            <FaGooglePlay aria-hidden="true" />
            Google Play
          </a>
        )}
        <Link href={`/apps/${app.id}`} className={styles.btnSecondary}>
          Details
        </Link>
      </div>
    </aside>
  );
}
