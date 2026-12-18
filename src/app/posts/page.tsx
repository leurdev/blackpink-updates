import { allPosts } from '@/lib/posts';
import PostsList from '@/components/PostsList';

export const metadata = { title: 'Posts | BLACKPINK Updates' };

export default function PostsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold mb-6">All posts</h1>
      <PostsList posts={allPosts} />
    </div>
  );
}
