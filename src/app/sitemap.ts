import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://staging.aiso-learn.com';

// Canonical list of routes that get emitted per locale. Matches
// Brands/AISO Learn/Website/2026-04-20-phase2-site-plan.md §1.
const ROUTES: string[] = [
  '',
  '/services',
  '/services/team-engagement',
  '/services/public-cohorts',
  '/services/enterprise',
  '/services/compare',
  '/scorecard',
  '/scorecard/result',
  '/about',
  '/resources',
  '/resources/ai-act',
  '/resources/ai-act/article-4-ai-literacy',
  '/resources/ai-act/plain-english',
  '/resources/checklist',
  '/resources/curriculum-templates',
  '/resources/blog',
  '/case-studies',
  '/pricing',
  '/contact',
  '/legal/privacy',
  '/legal/terms',
  '/legal/imprint',
  '/legal/cookies',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of routing.locales) {
    for (const route of ROUTES) {
      entries.push({
        url: `${SITE_URL}/${locale}${route}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: route === '' ? 1 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((l) => [l, `${SITE_URL}/${l}${route}`])
          ),
        },
      });
    }
  }
  return entries;
}
