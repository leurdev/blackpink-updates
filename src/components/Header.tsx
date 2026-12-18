'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CATEGORIES, MEMBERS } from '@/lib/categories';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="font-display text-xl font-bold text-accent">
          BLACKPINK Updates
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/posts" className={isActive('/posts') ? 'text-accent font-medium' : 'hover:text-accent'}>
            Posts
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setOpen('cat')}
            onMouseLeave={() => setOpen(null)}
          >
            <button className={isActive('/category') ? 'text-accent font-medium' : 'hover:text-accent'}>
              Categories
            </button>
            {open === 'cat' && (
              <div className="absolute left-0 top-full mt-2 w-48 rounded-lg border border-border bg-card shadow-lg p-2">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/category/${c.slug}`}
                    className="block px-3 py-2 rounded hover:bg-accent/10"
                    onClick={() => setOpen(null)}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div
            className="relative"
            onMouseEnter={() => setOpen('mem')}
            onMouseLeave={() => setOpen(null)}
          >
            <button className={isActive('/members') ? 'text-accent font-medium' : 'hover:text-accent'}>
              Members
            </button>
            {open === 'mem' && (
              <div className="absolute left-0 top-full mt-2 w-40 rounded-lg border border-border bg-card shadow-lg p-2">
                {MEMBERS.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/members/${m.slug}`}
                    className="block px-3 py-2 rounded hover:bg-accent/10"
                    onClick={() => setOpen(null)}
                  >
                    {m.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/about" className={isActive('/about') ? 'text-accent font-medium' : 'hover:text-accent'}>
            About
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/search" aria-label="Search" className="p-2 rounded hover:bg-accent/10">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </Link>
          <button
            className="md:hidden p-2 rounded hover:bg-accent/10"
            onClick={() => setMobile((v) => !v)}
            aria-label="Menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>
      {mobile && (
        <div className="md:hidden border-t border-border bg-background px-4 py-3 space-y-2">
          <Link href="/posts" className="block py-2" onClick={() => setMobile(false)}>Posts</Link>
          <div className="py-2 font-medium">Categories</div>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="block py-1 pl-4" onClick={() => setMobile(false)}>
              {c.name}
            </Link>
          ))}
          <div className="py-2 font-medium">Members</div>
          {MEMBERS.map((m) => (
            <Link key={m.slug} href={`/members/${m.slug}`} className="block py-1 pl-4" onClick={() => setMobile(false)}>
              {m.name}
            </Link>
          ))}
          <Link href="/about" className="block py-2" onClick={() => setMobile(false)}>About</Link>
        </div>
      )}
    </header>
  );
}
