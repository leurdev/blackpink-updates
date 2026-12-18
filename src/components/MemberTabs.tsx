'use client';
import { useState } from 'react';
import PostsList from './PostsList';
import type { Post } from '@/lib/posts';

const TABS = [
  { key: 'all', label: 'Posts', filter: () => true },
  { key: 'music', label: 'Music', filter: (p: Post) => p.categories.includes('music') },
  { key: 'brand', label: 'Brand deals', filter: (p: Post) => p.categories.includes('brand-deals') },
  { key: 'awards', label: 'Awards', filter: (p: Post) => p.categories.includes('awards') },
];

export default function MemberTabs({ posts }: { posts: Post[] }) {
  const [tab, setTab] = useState('all');
  const active = TABS.find((t) => t.key === tab)!;
  const filtered = posts.filter(active.filter);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2 border-b border-border">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-3 text-sm font-medium border-b-2 -mb-px min-h-[44px] ${
              tab === t.key
                ? 'border-accent text-accent'
                : 'border-transparent text-muted hover:text-foreground'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <PostsList posts={filtered} />
    </div>
  );
}
