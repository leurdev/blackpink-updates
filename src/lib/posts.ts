import posts from '@/data/posts.json';

export type Post = {
  id: string;
  slug: string;
  title: string;
  originalUrl: string | null;
  publishedAt: string;
  modifiedAt: string;
  author: string;
  description: string;
  excerpt: string;
  categories: string[];
  legacyCategories: string[];
  tags: string[];
  members: string[];
  featuredImage: string | null;
  inlineImages: string[];
  contentHtml: string;
  contentText: string;
  sourceUrls: string[];
  sourceCredit: string;
  origin: 'archive' | 'update';
};

export const allPosts = (posts as Post[]).sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
);

export function getPost(slug: string) {
  return allPosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string) {
  return allPosts.filter((p) => p.categories.includes(category));
}

export function getPostsByMember(member: string) {
  return allPosts.filter((p) => p.members.includes(member));
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
