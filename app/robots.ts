import type { MetadataRoute } from 'next';
import { SITE } from '@/app/lib/site';

export default function robots(): MetadataRoute.Robots {
  const disallowed = ['/edu-runner/', '/finger-challenge/'];
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: [
          'OAI-SearchBot',
          'ChatGPT-User',
          'GPTBot',
          'ClaudeBot',
          'Claude-SearchBot',
          'PerplexityBot',
          'Perplexity-User',
          'Google-Extended',
          'Applebot',
          'Applebot-Extended',
          'Bingbot',
        ],
        allow: '/',
        disallow: disallowed,
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
