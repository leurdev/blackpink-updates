import { allPosts } from '@/lib/posts';
import TimelineList from '@/components/TimelineList';

export const metadata = { title: 'Posts | BLACKPINK Updates' };

export default function PostsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold mb-6">Timeline</h1>
      <TimelineList posts={allPosts} />
    </div>
  );
}
