import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CATEGORIES, categoryName } from '@/lib/categories';
import { getPostsByCategory } from '@/lib/posts';
import PostCard from '@/components/PostCard';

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
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
      {posts.length === 0 && <p>No posts yet.</p>}
    </div>
  );
}
