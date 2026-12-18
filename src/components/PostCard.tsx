import Link from 'next/link';
import Image from 'next/image';
import { formatDate, type Post } from '@/lib/posts';
import { categoryName } from '@/lib/categories';

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link href={`/posts/${post.slug}`} className="block">
        <div className="relative aspect-video w-full overflow-hidden bg-accent/5">
          {post.featuredImage ? (
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/10 to-accent/30 text-accent font-display text-lg">
              BLACKPINK Updates
            </div>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center gap-2 text-xs">
          {post.categories[0] && (
            <Link
              href={`/category/${post.categories[0]}`}
              className="rounded-full bg-accent/10 px-3 py-2 font-medium text-accent hover:bg-accent/20 min-h-[44px] inline-flex items-center"
            >
              {categoryName(post.categories[0])}
            </Link>
          )}
          <span className="text-muted">{formatDate(post.publishedAt)}</span>
        </div>
        <h2 className="font-display text-lg font-semibold leading-tight mb-2">
          <Link href={`/posts/${post.slug}`} className="hover:text-accent inline-block min-h-[44px]">
            {post.title}
          </Link>
        </h2>
        <p className="text-sm text-muted line-clamp-3">{post.excerpt}</p>
      </div>
    </article>
  );
}
