import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/app/components/seo/JsonLd';
import { getProjects } from '@/app/lib/projects';
import { SITE } from '@/app/lib/site';
import { absoluteUrl, buildToolsJsonLd, ToolFaqItem } from '@/app/lib/seo';
import { TOOLS_CATALOG, buildToolsPromoApps } from '@/app/lib/tools-catalog';
import ToolsWorkbench from './components/ToolsWorkbench';
import styles from './tools.module.css';

const TOOLS_OG_IMAGE = absoluteUrl('/opengraph-image');

export const metadata: Metadata = {
  title: 'Free Privacy-First Web Tools',
  description:
    'Fifteen free on-device browser tools by CDev: Subscription Receipt, Blur Screenshot (ShotX), LED Banner, Secret Slang, Spin Wheel, Metro Focus, Scoreboard, Quote Card, Lucky Card, HanLingo, Baby Timer, Dose Check, AI Caption, ASO Checker, and Media Link Inspector.',
  keywords: [
    'privacy-first web tools',
    'blur screenshot online without upload',
    'subscription cost calculator',
    'subscription receipt generator',
    'fullscreen led banner online',
    'morse code teencode converter',
    'free spin wheel online',
    'CDev tools',
  ],
  alternates: {
    canonical: '/tools',
  },
  openGraph: {
    type: 'website',
    url: absoluteUrl('/tools'),
    title: `Free Privacy-First Web Tools · ${SITE.name}`,
    description:
      'Fifteen zero-upload browser utilities by CDev: Subscription Receipt, Blur Screenshot, LED Banner, Secret Slang, Spin Wheel, Metro Focus, Scoreboard, Quote Card, ASO Checker, and more.',
    images: [
      {
        url: TOOLS_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Free Privacy-First Web Tools by ${SITE.name}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Free Privacy-First Web Tools · ${SITE.name}`,
    description:
      'Fifteen zero-upload browser utilities by CDev: Subscription Receipt, Blur Screenshot, LED Banner, Secret Slang, Spin Wheel, ASO Checker, and more — 100% in your browser.',
    images: [TOOLS_OG_IMAGE],
  },
};

const TOOL_FAQS: ToolFaqItem[] = [
  {
    question: 'Are these browser tools private and processed offline?',
    answer:
      'Yes. Every tool on chuongle.dev/tools runs 100% locally in your browser using HTML5 Canvas and client-side JavaScript. Images, subscription numbers, and text never leave your device or touch a server.',
  },
  {
    question: 'How do I blur sensitive info in a screenshot without uploading it?',
    answer:
      'Open the Blur & Redact tab, paste a screenshot with Ctrl/Cmd + V or upload an image, then drag rectangles over emails, phone numbers, or API keys. Click Download Redacted PNG to save the clean image locally. For device mockups, scroll stitching, and auto blur, use our ShotX app.',
  },
  {
    question: 'How does the Subscription Receipt & Burn Check work?',
    answer:
      'Select your recurring services or add custom monthly charges to calculate your monthly, yearly, and 5-year subscription spend without linking any bank account. You can export the itemized summary as a thermal receipt PNG or track bills long-term in Subkit.',
  },
  {
    question: 'How do I display a fullscreen scrolling LED banner in my browser?',
    answer:
      'Open the LED Banner tool at chuongle.dev/tools/led-banner, type your message, pick text and background colors plus scroll speed, and toggle fullscreen. It works on phones, tablets, and laptops without installing an app—ideal for concerts, events, and airport pickups.',
  },
  {
    question: 'How can I check iOS App Store title, subtitle, and keyword field character limits?',
    answer:
      'Open the ASO Checker at chuongle.dev/tools/aso-checker to validate Apple’s 30-character title/subtitle limits and 100-character comma-separated keyword field in real time, automatically flagging duplicate words and wasted characters. For full rank tracking on macOS, use Polaris.',
  },
  {
    question: 'Can I spin a custom decision wheel or keep game scores online without signing up?',
    answer:
      'Yes. Both the Lucky Spin Wheel (chuongle.dev/tools/spin-wheel) and Live Game Scoreboard (chuongle.dev/tools/scoreboard) run instantly in your browser with zero accounts, making them fast for team raffles, party games, and board-game nights.',
  },
  {
    question: 'Are the baby feeding timer and daily medication checklist stored locally?',
    answer:
      'Yes. Both the 2-Second Baby Feed & Nap Timer (chuongle.dev/tools/baby-timer) and Daily Dose Checklist (chuongle.dev/tools/pill-checklist) run entirely on your device in the browser with zero server tracking. For persistent multi-day history and native reminders, use PumBaby or Pillary.',
  },
  {
    question: 'What is the difference between these web tools and CDev mobile or macOS apps?',
    answer:
      'The web tools are fast, zero-install browser teasers for quick one-off tasks. CDev native iOS, Android, and macOS apps (Subkit, ShotX, LED Board, Morsey, Lucky Wheel, Metro Habit, Score Counter, Daily Quote, Lucky Card, HanLingo, PumBaby, Pillary, AI Caption, Polaris, and Pouch) add offline persistence, widgets, share-sheet extensions, and full native workflows.',
  },
];

export default async function ToolsPage() {
  const projects = await getProjects();
  const apps = buildToolsPromoApps(projects);

  return (
    <div className={styles.page}>
      <JsonLd data={buildToolsJsonLd(TOOL_FAQS)} />

      <header className={styles.hero}>
        <span className={styles.eyebrow}>
          <span className={styles.pulseDot} aria-hidden="true" />
          100% On-Device · Zero Server Uploads
        </span>
        <h1 className={styles.title}>Free Privacy-First Web Tools</h1>
        <p className={styles.subtitle}>
          Instant browser utilities built by {SITE.name} ({SITE.founder}) as zero-install companions to our iOS &amp; Android apps. No accounts, no tracking, and nothing ever leaves your device.
        </p>
      </header>

      <ToolsWorkbench apps={apps} />

      <section
        className={styles.relatedSection}
        aria-labelledby="tools-directory-heading"
      >
        <div className={styles.relatedHeader}>
          <h2 id="tools-directory-heading" className={styles.relatedTitle}>
            All 15 Standalone Tool Pages
          </h2>
        </div>

        <div className={styles.relatedGrid}>
          {TOOLS_CATALOG.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className={styles.relatedCard}
            >
              <span className={styles.relatedCardTitle}>{tool.name}</span>
              <span className={styles.relatedCardDesc}>{tool.description}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.faqSection} aria-labelledby="tools-faq-heading">
        <h2 id="tools-faq-heading" className={styles.faqTitle}>
          Frequently Asked Questions
        </h2>
        <p className={styles.faqSubtitle}>
          Quick answers about privacy, local browser processing, and our native mobile apps.
        </p>

        <dl className={styles.faqGrid}>
          {TOOL_FAQS.map((faq) => (
            <div key={faq.question} className={styles.faqItem}>
              <dt className={styles.faqQuestion}>{faq.question}</dt>
              <dd className={styles.faqAnswer}>{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
