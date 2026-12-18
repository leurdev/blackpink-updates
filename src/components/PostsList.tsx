'use client';
import { useState } from 'react';
import PostCard from './PostCard';
import type { Post } from '@/lib/posts';

export default function PostsList({ posts }: { posts: Post[] }) {
  const [count, setCount] = useState(12);
  const shown = posts.slice(0, count);
  return (
    <div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
      {count < posts.length && (
        <div className="text-center mt-8">
          <button
            onClick={() => setCount((c) => c + 12)}
            className="px-6 py-3 bg-accent text-white rounded hover:bg-accent-hover min-h-[44px]"
          >
            Load more
          </button>
        </div>
      )}
    </div>
  );
}
