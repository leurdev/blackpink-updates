import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'BLACKPINK Updates',
  description: 'Fan-made BLACKPINK news, music, tour, members, photos, solos, brand deals and awards.',
  metadataBase: new URL('https://blackpink-updates.vercel.app'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'BLACKPINK Updates',
              url: 'https://blackpink-updates.vercel.app',
            }),
          }}
        />
        <header className="border-b border-pink-100 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-pink-600">BLACKPINK Updates</Link>
            <nav className="flex gap-4 text-sm">
              <Link href="/posts" className="hover:text-pink-600">Posts</Link>
              <Link href="/category/news" className="hover:text-pink-600">Categories</Link>
              <Link href="/members/jisoo" className="hover:text-pink-600">Members</Link>
              <Link href="/search" className="hover:text-pink-600">Search</Link>
              <Link href="/about" className="hover:text-pink-600">About</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="border-t border-pink-100 mt-12">
          <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-500">
            Fan-made site. Not affiliated with YG Entertainment or BLACKPINK.
          </div>
        </footer>
      </body>
    </html>
  );
}
