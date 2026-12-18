import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/posts';
import type { Post } from '@/lib/posts';

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition">
      {post.featuredImage ? (
        <Image
          src={post.featuredImage}
          alt={post.title}
          width={640}
          height={360}
          className="w-full h-44 object-cover"
          unoptimized
        />
      ) : (
        <div className="w-full h-44 bg-pink-50 flex items-center justify-center text-pink-400 text-sm">
          BLACKPINK Updates
        </div>
      )}
      <div className="p-4">
        <div className="text-xs text-gray-500 mb-1">{formatDate(post.publishedAt)}</div>
        <h2 className="font-semibold text-lg leading-tight mb-2">
          <Link href={`/posts/${post.slug}`} className="hover:text-pink-600">
            {post.title}
          </Link>
        </h2>
        <p className="text-sm text-gray-600 line-clamp-3">{post.excerpt}</p>
      </div>
    </article>
  );
}
