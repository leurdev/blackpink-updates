import { notFound } from 'next/navigation';
import { MEMBERS } from '@/lib/categories';
import { getPostsByMember } from '@/lib/posts';
import PostCard from '@/components/PostCard';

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
      <h1 className="text-3xl font-bold mb-6">{member.name}</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </div>
  );
}
