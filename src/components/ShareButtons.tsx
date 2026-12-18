'use client';
import { useState } from 'react';

export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const fullUrl = typeof window !== 'undefined' ? window.location.href : url;

  async function copy() {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(fullUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-border px-4 py-2 text-sm hover:bg-accent/10 min-h-[44px] inline-flex items-center"
      >
        Share on X
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-border px-4 py-2 text-sm hover:bg-accent/10 min-h-[44px] inline-flex items-center"
      >
        Facebook
      </a>
      <button
        onClick={copy}
        className="rounded-full border border-border px-4 py-2 text-sm hover:bg-accent/10 min-h-[44px] inline-flex items-center"
      >
        {copied ? 'Copied' : 'Copy link'}
      </button>
    </div>
  );
}
