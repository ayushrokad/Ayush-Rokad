import type { MetadataRoute } from 'next';
import { portfolioData } from '@/data/portfolio';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: new URL('/sitemap.xml', portfolioData.meta.siteUrl).toString(),
  };
}
