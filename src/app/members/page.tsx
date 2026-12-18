import Link from 'next/link';
import { MEMBERS } from '@/lib/categories';

export default function MembersIndex() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Members</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MEMBERS.map((m) => (
          <Link key={m.slug} href={`/members/${m.slug}`} className="border rounded p-4 hover:shadow">
            <div className="font-semibold">{m.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
