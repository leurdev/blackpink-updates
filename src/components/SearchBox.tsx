'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { formatDate } from '@/lib/posts';
import type { Post } from '@/lib/posts';

export default function SearchBox({ posts }: { posts: Post[] }) {
  const [q, setQ] = useState('');
  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.contentText.toLowerCase().includes(query)
    ).slice(0, 50);
  }, [q, posts]);

  return (
    <div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search posts..."
                 className="w-full border rounded px-4 py-3 mb-6 min-h-[44px]"
      />
      <div className="space-y-4">
        {results.map((p) => (
          <div key={p.slug} className="border-b pb-3">
            <Link href={`/posts/${p.slug}`} className="font-semibold hover:text-pink-600">
              {p.title}
            </Link>
            <div className="text-xs text-gray-500">{formatDate(p.publishedAt)}</div>
            <p className="text-sm text-gray-600">{p.excerpt}</p>
          </div>
        ))}
        {q && results.length === 0 && <p>No results.</p>}
      </div>
    </div>
  );
}
