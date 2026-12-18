import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MEMBERS } from '@/lib/categories';
import { getPostsByMember } from '@/lib/posts';
import MemberTabs from '@/components/MemberTabs';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = MEMBERS.find((m) => m.slug === slug);
  if (!member) return {};
  return {
    title: `${member.name} | BLACKPINK Updates`,
    description: member.bio,
  };
}

export function generateStaticParams() {
  return MEMBERS.map((m) => ({ slug: m.slug }));
}

export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = MEMBERS.find((m) => m.slug === slug);
  if (!member) notFound();
  const posts = getPostsByMember(slug);

  return (
    <div>
      <header className="mb-8 flex flex-col sm:flex-row gap-6 items-start">
        <div className="h-32 w-32 rounded-full bg-gradient-to-br from-accent/20 to-accent/40 flex items-center justify-center text-accent font-display text-3xl shrink-0">
          {member.name.charAt(0)}
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold mb-2">{member.name}</h1>
          <p className="text-muted mb-3">{member.bio}</p>
          <div className="flex flex-wrap gap-3">
            {member.socials.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent hover:underline"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </header>
      <MemberTabs posts={posts} />
    </div>
  );
}
