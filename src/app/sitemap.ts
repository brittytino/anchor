import type { MetadataRoute } from 'next';
import { appUrl, siteOnly } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  if (siteOnly()) return ['', '/crisis'].map((path) => ({ url: `${appUrl()}${path}` }));
  return ['', '/features', '/crisis', '/faq', '/about', '/community', '/contact', '/docs', '/privacy', '/terms', '/security'].map(
    (path) => ({ url: `${appUrl()}${path}` }),
  );
}
