'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CATEGORIES, MEMBERS } from '@/lib/categories';

type MenuKey = 'cat' | 'mem' | null;

export default function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobile, setMobile] = useState(false);
  const catRef = useRef<HTMLDivElement>(null);
  const memRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as Node;
      if (catRef.current && !catRef.current.contains(target) && memRef.current && !memRef.current.contains(target)) {
        setOpenMenu(null);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpenMenu(null);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  function toggle(menu: MenuKey) {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  }

  function handleButtonKey(e: React.KeyboardEvent, menu: MenuKey) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      setOpenMenu(menu);
      setTimeout(() => {
        const ref = menu === 'cat' ? catRef : memRef;
        const first = ref.current?.querySelector<HTMLElement>('[role="menuitem"]');
        first?.focus();
      }, 0);
    }
  }

  function handleMenuKey(e: React.KeyboardEvent, menu: MenuKey) {
    const ref = menu === 'cat' ? catRef : memRef;
    const items = Array.from(ref.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    const idx = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = idx < items.length - 1 ? idx + 1 : 0;
      items[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = idx > 0 ? idx - 1 : items.length - 1;
      items[prev]?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpenMenu(null);
      const btn = ref.current?.querySelector<HTMLButtonElement>('button');
      btn?.focus();
    }
  }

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

          <div ref={catRef} className="relative">
            <button
              onClick={() => toggle('cat')}
              onKeyDown={(e) => handleButtonKey(e, 'cat')}
              aria-expanded={openMenu === 'cat'}
              aria-haspopup="true"
              className={isActive('/category') ? 'text-accent font-medium' : 'hover:text-accent'}
            >
              Categories
            </button>
            {openMenu === 'cat' && (
              <div
                role="menu"
                onKeyDown={(e) => handleMenuKey(e, 'cat')}
                className="absolute left-0 top-full mt-2 w-48 rounded-lg border border-border bg-card shadow-lg p-2"
              >
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/category/${c.slug}`}
                    role="menuitem"
                    tabIndex={0}
                    className="block px-3 py-2 rounded hover:bg-accent/10 focus:bg-accent/10 outline-none min-h-[44px] flex items-center"
                    onClick={() => setOpenMenu(null)}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div ref={memRef} className="relative">
            <button
              onClick={() => toggle('mem')}
              onKeyDown={(e) => handleButtonKey(e, 'mem')}
              aria-expanded={openMenu === 'mem'}
              aria-haspopup="true"
              className={isActive('/members') ? 'text-accent font-medium' : 'hover:text-accent'}
            >
              Members
            </button>
            {openMenu === 'mem' && (
              <div
                role="menu"
                onKeyDown={(e) => handleMenuKey(e, 'mem')}
                className="absolute left-0 top-full mt-2 w-40 rounded-lg border border-border bg-card shadow-lg p-2"
              >
                {MEMBERS.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/members/${m.slug}`}
                    role="menuitem"
                    tabIndex={0}
                    className="block px-3 py-2 rounded hover:bg-accent/10 focus:bg-accent/10 outline-none min-h-[44px] flex items-center"
                    onClick={() => setOpenMenu(null)}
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
          <Link href="/search" aria-label="Search" className="p-3 rounded hover:bg-accent/10 min-h-[44px] min-w-[44px] inline-flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </Link>
          <button
            className="md:hidden p-3 rounded hover:bg-accent/10 min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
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
          <Link href="/posts" className="block py-3 min-h-[44px] flex items-center" onClick={() => setMobile(false)}>Posts</Link>
          <div className="py-2 font-medium">Categories</div>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="block py-3 pl-4 min-h-[44px] flex items-center" onClick={() => setMobile(false)}>
              {c.name}
            </Link>
          ))}
          <div className="py-2 font-medium">Members</div>
          {MEMBERS.map((m) => (
            <Link key={m.slug} href={`/members/${m.slug}`} className="block py-3 pl-4 min-h-[44px] flex items-center" onClick={() => setMobile(false)}>
              {m.name}
            </Link>
          ))}
          <Link href="/about" className="block py-3 min-h-[44px] flex items-center" onClick={() => setMobile(false)}>About</Link>
        </div>
      )}
    </header>
  );
}
