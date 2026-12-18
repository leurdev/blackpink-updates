import Link from 'next/link';
import Image from 'next/image';
import { allPosts, formatDate, getLatestByMember, getMilestones } from '@/lib/posts';
import { MEMBERS, categoryName } from '@/lib/categories';
import PostCard from '@/components/PostCard';

export default function Home() {
  const featured = allPosts[0];
  const latest = allPosts.slice(1, 10);
  const milestones = getMilestones(6);

  return (
    <div className="space-y-12">
      <section>
        <h1 className="font-display text-4xl font-bold mb-2">BLACKPINK Updates</h1>
        <p className="text-muted mb-6">
          Fan-made BLACKPINK news archive and timeline. Not affiliated with YG Entertainment.
        </p>
        {featured && (
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-video md:aspect-auto md:min-h-[320px]">
                {featured.featuredImage ? (
                  <Image
                    src={featured.featuredImage}
                    alt={featured.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/10 to-accent/30 text-accent font-display text-2xl">
                    BLACKPINK Updates
                  </div>
                )}
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="text-xs text-muted mb-2">{formatDate(featured.publishedAt)}</div>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                  <Link href={`/posts/${featured.slug}`} className="hover:text-accent">
                    {featured.title}
                  </Link>
                </h2>
                <p className="text-muted mb-4">{featured.excerpt}</p>
                <Link href={`/posts/${featured.slug}`} className="text-accent font-medium inline-block py-2 min-h-[44px]">
                  Read more →
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold mb-4">Latest by member</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MEMBERS.map((m) => {
            const post = getLatestByMember(m.slug);
            return (
              <Link
                key={m.slug}
                href={post ? `/posts/${post.slug}` : `/members/${m.slug}`}
                className="rounded-xl border border-border bg-card p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="font-display font-semibold text-accent mb-1">{m.name}</div>
                {post ? (
                  <>
                    <div className="text-sm font-medium line-clamp-2">{post.title}</div>
                    <div className="text-xs text-muted mt-1">{formatDate(post.publishedAt)}</div>
                  </>
                ) : (
                  <div className="text-sm text-muted">No posts yet</div>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold mb-4">Milestones</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {milestones.map((p) => (
            <Link
              key={p.slug}
              href={`/posts/${p.slug}`}
              className="min-w-[220px] rounded-xl border border-border bg-card p-4 shadow-sm transition hover:-translate-y-1"
            >
              <div className="text-xs text-muted mb-1">{formatDate(p.publishedAt)}</div>
              <div className="text-sm font-medium line-clamp-2">{p.title}</div>
              {p.categories[0] && (
                <div className="mt-2 text-xs text-accent">{categoryName(p.categories[0])}</div>
              )}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl font-bold">Latest posts</h2>
          <Link href="/posts" className="text-accent text-sm inline-block py-2 min-h-[44px]">View all →</Link>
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
