import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { allPosts, getPost, formatDate } from '@/lib/posts';
import { categoryName, MEMBERS } from '@/lib/categories';
import ShareButtons from '@/components/ShareButtons';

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

  const index = allPosts.findIndex((p) => p.slug === slug);
  const newer = index > 0 ? allPosts[index - 1] : null;
  const older = index < allPosts.length - 1 ? allPosts[index + 1] : null;

  const related = allPosts
    .filter((p) => p.slug !== post.slug)
    .filter((p) => p.categories.some((c) => post.categories.includes(c)) || p.members.some((m) => post.members.includes(m)))
    .slice(0, 4);

  const memberName = (slug: string) => MEMBERS.find((m) => m.slug === slug)?.name ?? slug;

  const primaryCategory = post.categories[0];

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
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="text-sm text-muted mb-4" aria-label="Breadcrumb">
                    <Link href="/" className="hover:text-accent inline-block py-2 min-h-[44px]">Home</Link>
        {primaryCategory && (
          <>
            <span className="mx-2">›</span>
            <Link href={`/category/${primaryCategory}`} className="hover:text-accent inline-block py-2 min-h-[44px]">
              {categoryName(primaryCategory)}
            </Link>
          </>
        )}
        <span className="mx-2">›</span>
        <span className="text-foreground">{post.title}</span>
      </nav>

      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-accent/5 mb-6">
        {post.featuredImage ? (
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/10 to-accent/30 text-accent font-display text-3xl">
            BLACKPINK Updates
          </div>
        )}
      </div>

      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">{post.title}</h1>
        <div className="text-sm text-muted mb-4">
          {formatDate(post.publishedAt)} · {post.author}
          {post.modifiedAt && post.modifiedAt !== post.publishedAt && (
            <span> · Updated {formatDate(post.modifiedAt)}</span>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {post.categories.map((c) => (
            <Link
              key={c}
              href={`/category/${c}`}
              className="rounded-full bg-accent/10 px-3 py-2 text-xs font-medium text-accent hover:bg-accent/20 min-h-[44px] inline-flex items-center"
            >
              {categoryName(c)}
            </Link>
          ))}
          {post.members.map((m) => (
            <Link
              key={m}
              href={`/members/${m}`}
              className="rounded-full border border-accent/30 px-3 py-2 text-xs font-medium text-accent hover:bg-accent/10 min-h-[44px] inline-flex items-center"
            >
              {memberName(m)}
            </Link>
          ))}
        </div>

        <div
          className="prose prose-lg max-w-none leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        {post.sourceUrls.length > 0 && (
          <div className="mt-8 rounded-xl border border-border bg-card p-4">
            <div className="text-sm font-medium mb-1">Source</div>
            <div className="text-sm text-muted">
              {post.sourceCredit.replace(/^Source:\\s*/i, '') || 'Official source'}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {post.sourceUrls.map((u, i) => (
                <a
                  key={i}
                  href={u}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-accent hover:underline inline-block py-2 min-h-[44px]"
                >
                  {new URL(u).hostname}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          <ShareButtons url={`/posts/${post.slug}`} title={post.title} />
        </div>

        <div className="mt-8 flex justify-between gap-4 text-sm">
          {newer ? (
            <Link href={`/posts/${newer.slug}`} className="text-accent hover:underline inline-block py-2 min-h-[44px]">
              ← {newer.title}
            </Link>
          ) : (
            <span />
          )}
          {older ? (
            <Link href={`/posts/${older.slug}`} className="text-accent hover:underline text-right inline-block py-2 min-h-[44px]">
              {older.title} →
            </Link>
          ) : (
            <span />
          )}
        </div>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-xl font-bold mb-4">Related posts</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/posts/${p.slug}`}
                  className="rounded-lg border border-border bg-card p-3 hover:shadow-sm"
                >
                  <div className="text-sm font-medium line-clamp-2">{p.title}</div>
                  <div className="text-xs text-muted mt-1">{formatDate(p.publishedAt)}</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-8 text-xs text-muted">
          Fan-made content. Not affiliated with YG Entertainment or BLACKPINK.
        </div>
      </div>
    </article>
  );
}
