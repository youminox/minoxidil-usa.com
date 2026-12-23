import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';

function safeDate(dateStr?: string, fallback = '2026-11-02'): Date {
  if (!dateStr) return new Date(`${fallback}T09:00:00Z`);
  const parsed = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T09:00:00Z`);
  return isNaN(parsed.getTime()) ? new Date(`${fallback}T09:00:00Z`) : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://minoxidil-usa.com';

  const indexPath = path.join(process.cwd(), 'content', 'index.json');
  let posts: any[] = [];
  if (fs.existsSync(indexPath)) {
    posts = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
  }

  const categoriesPath = path.join(process.cwd(), 'content', 'categories.json');
  let categories: any[] = [];
  if (fs.existsSync(categoriesPath)) {
    categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
  }

  // Compute real latest modification date across all posts
  const latestSiteDateStr = posts.reduce((max: string, p: any) => {
    const d = p.updatedAt || p.date || '2026-11-02';
    return d > max ? d : max;
  }, '2026-12-11');

  const sitemapEntries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: safeDate(latestSiteDateStr),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/carlos-eden-lingan-borja/`,
      lastModified: safeDate('2026-12-23'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about/`,
      lastModified: safeDate('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/editorial-policy/`,
      lastModified: safeDate('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/author/charlie-lingan/`,
      lastModified: safeDate('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact/`,
      lastModified: safeDate('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy-policy/`,
      lastModified: safeDate('2026-11-02'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-and-conditions/`,
      lastModified: safeDate('2026-11-02'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cookies-policy/`,
      lastModified: safeDate('2026-11-02'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/legal-notice/`,
      lastModified: safeDate('2026-11-02'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  categories.forEach((cat) => {
    const catMaxDate = posts
      .filter((p) => p.category === cat.slug)
      .reduce((max: string, p: any) => {
        const d = p.updatedAt || p.date || '2026-11-02';
        return d > max ? d : max;
      }, '2026-11-02');

    sitemapEntries.push({
      url: `${baseUrl}/${cat.slug}/`,
      lastModified: safeDate(catMaxDate),
      changeFrequency: 'weekly',
      priority: 0.85,
    });
  });

  posts.forEach((post) => {
    sitemapEntries.push({
      url: `${baseUrl}/${post.category}/${post.slug}/`,
      lastModified: safeDate(post.updatedAt || post.date),
      changeFrequency: 'monthly',
      priority: post.isPowerPage ? 0.9 : 0.75,
    });
  });

  return sitemapEntries;
}
