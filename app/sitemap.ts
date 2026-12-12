import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

const ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/solutions', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/seo-audit', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/meta-ads', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/google-ads', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/data-multicanal', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/etudes-de-cas', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/agence', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/a-propos', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/carrieres', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/mentions-legales', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/confidentialite', changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ROUTES.map((route) => ({
    url: route.path === '/' ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
