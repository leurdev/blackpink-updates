import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CATEGORIES, categoryName } from '@/lib/categories';
import { getPostsByCategory } from '@/lib/posts';
import PostsList from '@/components/PostsList';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `${cat.name} | BLACKPINK Updates`,
    description: cat.description,
  };
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();
  const posts = getPostsByCategory(slug);
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">{cat.name}</h1>
      <p className="text-gray-600 mb-6">{cat.description}</p>
      <PostsList posts={posts} />
      {posts.length === 0 && <p>No posts yet.</p>}
    </div>
  );
}
