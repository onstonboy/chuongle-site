import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import JsonLd from '@/app/components/seo/JsonLd';
import { getProjects } from '@/app/lib/projects';
import { absoluteUrl, buildSingleToolJsonLd } from '@/app/lib/seo';
import { SITE } from '@/app/lib/site';
import {
  TOOLS_CATALOG,
  buildToolsPromoApps,
  getRelatedTools,
  getToolBySlug,
} from '@/app/lib/tools-catalog';
import SingleToolRenderer from '../components/SingleToolRenderer';
import styles from '../tools.module.css';

export const revalidate = 3600;

interface ToolPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return TOOLS_CATALOG.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const tool = getToolBySlug(params.slug);
  if (!tool) return {};

  const ogImage = absoluteUrl('/opengraph-image');
  const url = absoluteUrl(`/tools/${tool.slug}`);

  return {
    title: tool.seoTitle,
    description: tool.description,
    keywords: [...tool.keywords, 'CDev tools', 'privacy-first browser tool'],
    alternates: {
      canonical: `/tools/${tool.slug}`,
    },
    openGraph: {
      type: 'website',
      url,
      title: `${tool.seoTitle} · ${SITE.name}`,
      description: tool.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${tool.name} by ${SITE.name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tool.seoTitle} · ${SITE.name}`,
      description: tool.description,
      images: [ogImage],
    },
  };
}

export default async function SingleToolPage({ params }: ToolPageProps) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();

  const projects = await getProjects();
  const promoApps = buildToolsPromoApps(projects);
  const relatedTools = getRelatedTools(tool.slug, 4);

  return (
    <div className={styles.page}>
      <JsonLd data={buildSingleToolJsonLd(tool)} />

      <nav className={styles.toolBreadcrumb} aria-label="Tool navigation">
        <Link href="/tools" className={styles.breadcrumbLink}>
          <FiArrowLeft aria-hidden="true" />
          <span>All 15 Free Web Tools</span>
        </Link>
        <Link
          href={`/apps/${tool.companionAppSlug}`}
          className={styles.breadcrumbCompanion}
        >
          <span>Companion App: {tool.companionAppName}</span>
          <FiArrowUpRight aria-hidden="true" />
        </Link>
      </nav>

      <header className={styles.hero}>
        <span className={styles.eyebrow}>
          <span className={styles.pulseDot} aria-hidden="true" />
          100% On-Device · Zero Server Uploads
        </span>
        <h1 className={styles.title}>{tool.name}</h1>
        <p className={styles.subtitle}>{tool.quickAnswer}</p>
      </header>

      <SingleToolRenderer toolId={tool.id} app={promoApps[tool.appKey]} />

      <section
        className={styles.faqSection}
        aria-labelledby="single-tool-faq-heading"
      >
        <h2 id="single-tool-faq-heading" className={styles.faqTitle}>
          Frequently Asked Questions about {tool.name}
        </h2>
        <p className={styles.faqSubtitle}>
          Direct answers on privacy, local processing, and how this browser utility connects with {tool.companionAppName}.
        </p>

        <div className={styles.faqGrid}>
          {tool.faqs.map((faq) => (
            <article key={faq.question} className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>{faq.question}</h3>
              <p className={styles.faqAnswer}>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.relatedSection}
        aria-labelledby="related-tools-heading"
      >
        <div className={styles.relatedHeader}>
          <h2 id="related-tools-heading" className={styles.relatedTitle}>
            More Free Privacy-First Tools
          </h2>
          <Link href="/tools" className={styles.breadcrumbLink}>
            View all 15 tools →
          </Link>
        </div>

        <div className={styles.relatedGrid}>
          {relatedTools.map((item) => (
            <Link
              key={item.slug}
              href={`/tools/${item.slug}`}
              className={styles.relatedCard}
            >
              <span className={styles.relatedCardTitle}>{item.name}</span>
              <span className={styles.relatedCardDesc}>{item.description}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
