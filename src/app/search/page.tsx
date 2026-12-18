import { allPosts } from '@/lib/posts';
import SearchBox from '@/components/SearchBox';

export const metadata = { title: 'Search | BLACKPINK Updates' };

export default function SearchPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Search</h1>
      <SearchBox posts={allPosts} />
    </div>
  );
}
