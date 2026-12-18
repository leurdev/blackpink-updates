'use client';
import { useMemo } from 'react';
import Link from 'next/link';
import { formatDate, type Post } from '@/lib/posts';

export default function TimelineList({ posts }: { posts: Post[] }) {
  const groups = useMemo(() => {
    const map = new Map<string, Post[]>();
    posts.forEach((p) => {
      const year = new Date(p.publishedAt).getFullYear().toString();
      if (!map.has(year)) map.set(year, []);
      map.get(year)!.push(p);
    });
    return Array.from(map.entries());
  }, [posts]);

  const years = groups.map(([y]) => y);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {years.map((y) => (
          <a
            key={y}
            href={`#year-${y}`}
            className="rounded-full border border-border px-4 py-2 text-sm hover:bg-accent/10 hover:text-accent min-h-[44px] inline-flex items-center"
          >
            {y}
          </a>
        ))}
      </div>
      <div className="space-y-10">
        {groups.map(([year, items]) => (
          <section key={year} id={`year-${year}`} className="scroll-mt-24">
            <h2 className="sticky top-16 z-10 mb-4 inline-block rounded bg-background/90 px-2 py-1 font-display text-2xl font-bold backdrop-blur">
              {year}
            </h2>
            <div className="relative ml-4 border-l-2 border-border pl-6">
              {items.map((p) => (
                <div key={p.slug} className="relative mb-6">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background" />
                  <div className="text-xs text-muted mb-1">
                    {new Date(p.publishedAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                  <Link href={`/posts/${p.slug}`} className="font-medium hover:text-accent inline-block py-1 min-h-[44px]">
                    {p.title}
                  </Link>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
