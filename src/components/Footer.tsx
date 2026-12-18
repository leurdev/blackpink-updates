import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-border mt-16 bg-card">
      <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="font-display font-bold text-accent mb-2">BLACKPINK Updates</div>
          <p className="text-muted">
            Fan-made site. Not affiliated with YG Entertainment or BLACKPINK.
          </p>
        </div>
        <div>
          <div className="font-medium mb-2">Site</div>
          <ul className="space-y-1 text-muted">
            <li><Link href="/about" className="hover:text-accent">About</Link></li>
            <li><Link href="/posts" className="hover:text-accent">All posts</Link></li>
            <li><Link href="/search" className="hover:text-accent">Search</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Archive</div>
          <p className="text-muted">
            Original fansite run by Annie Park (blackpinkupdate.com), 2017-2022.
          </p>
          <p className="text-muted mt-2">
            Contact: <a href="mailto:hello@blackpinkupdates.example" className="text-accent">hello@blackpinkupdates.example</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
