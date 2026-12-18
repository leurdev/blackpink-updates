import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { allPosts, getPost, formatDate } from '@/lib/posts';
import { categoryName } from '@/lib/categories';

export function generateStaticParams() {
  return allPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | BLACKPINK Updates`,
    description: post.description,
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    datePublished: post.publishedAt,
    dateModified: post.modifiedAt,
    author: { '@type': 'Person', name: post.author },
    description: post.description,
    image: post.featuredImage || undefined,
  };

  return (
    <article className="max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <div className="text-sm text-gray-500 mb-4">
        {formatDate(post.publishedAt)} · {post.author}
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {post.categories.map((c) => (
          <Link
            key={c}
            href={`/category/${c}`}
            className="text-xs bg-pink-50 text-pink-700 px-2 py-1 rounded"
          >
            {categoryName(c)}
          </Link>
        ))}
      </div>
      {post.featuredImage && (
        <Image
          src={post.featuredImage}
          alt={post.title}
          width={900}
          height={506}
          className="w-full h-auto rounded mb-6"
          unoptimized
        />
      )}
      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
      {post.sourceUrls.length > 0 && (
        <div className="mt-6 text-sm text-gray-600">
          <strong>Source:</strong>{' '}
          {post.sourceUrls.map((u, i) => (
            <a key={i} href={u} className="text-pink-600" target="_blank" rel="noopener noreferrer">
              {u}
            </a>
          ))}
          {post.sourceUrls.length > 1 ? '' : ''}
        </div>
      )}
      <div className="mt-4 text-xs text-gray-500">{post.sourceCredit}</div>
      {post.members.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {post.members.map((m) => (
            <Link
              key={m}
              href={`/members/${m}`}
              className="text-xs border border-pink-200 px-2 py-1 rounded hover:bg-pink-50"
            >
              {m}
            </Link>
          ))}
        </div>
      )}
      {post.originalUrl && (
        <div className="mt-4 text-xs text-gray-400">
          Archived from {post.originalUrl}
        </div>
      )}
    </article>
  );
}
