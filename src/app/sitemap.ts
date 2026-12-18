import type { MetadataRoute } from 'next';
import { allPosts } from '@/lib/posts';
import { CATEGORIES, MEMBERS } from '@/lib/categories';

const base = 'https://blackpink-updates.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/posts', '/search', '/about', '/members'].map((p) => ({
    url: base + p,
    lastModified: new Date(),
  }));
  const categoryRoutes = CATEGORIES.map((c) => ({
    url: `${base}/category/${c.slug}`,
    lastModified: new Date(),
  }));
  const memberRoutes = MEMBERS.map((m) => ({
    url: `${base}/members/${m.slug}`,
    lastModified: new Date(),
  }));
  const postRoutes = allPosts.map((p) => ({
    url: `${base}/posts/${p.slug}`,
    lastModified: new Date(p.modifiedAt),
  }));
  return [...staticRoutes, ...categoryRoutes, ...memberRoutes, ...postRoutes];
}
