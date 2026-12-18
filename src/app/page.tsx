import Link from 'next/link';
import Image from 'next/image';
import { allPosts, formatDate } from '@/lib/posts';
import PostCard from '@/components/PostCard';

export default function Home() {
  const featured = allPosts[0];
  const latest = allPosts.slice(1, 13);

  return (
    <div>
      <section className="mb-10">
        <h1 className="text-3xl font-bold mb-4">BLACKPINK Updates</h1>
        <p className="text-gray-600 mb-6">
          Fan-made BLACKPINK news archive and timeline. Not affiliated with YG Entertainment.
        </p>
        {featured && (
          <div className="grid md:grid-cols-2 gap-6 border border-pink-100 rounded-lg overflow-hidden">
            {featured.featuredImage ? (
              <Image
                src={featured.featuredImage}
                alt={featured.title}
                width={800}
                height={450}
                className="w-full h-64 md:h-full object-cover"
                unoptimized
              />
            ) : (
              <div className="w-full h-64 bg-pink-50 flex items-center justify-center text-pink-400">
                BLACKPINK Updates
              </div>
            )}
            <div className="p-6">
              <div className="text-xs text-gray-500 mb-2">{formatDate(featured.publishedAt)}</div>
              <h2 className="text-2xl font-bold mb-3">
                <Link href={`/posts/${featured.slug}`} className="hover:text-pink-600">
                  {featured.title}
                </Link>
              </h2>
              <p className="text-gray-600 mb-4">{featured.excerpt}</p>
              <Link href={`/posts/${featured.slug}`} className="text-pink-600 font-medium">
                Read more
              </Link>
            </div>
          </div>
        )}
      </section>
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Latest posts</h2>
          <Link href="/posts" className="text-pink-600 text-sm">View all</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {latest.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
