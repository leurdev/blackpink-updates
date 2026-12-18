export const CATEGORIES = [
  { slug: 'news', name: 'News', description: 'BLACKPINK news and updates.' },
  { slug: 'music', name: 'Music', description: 'Albums, singles and music news.' },
  { slug: 'tour', name: 'Tour', description: 'Concerts and world tours.' },
  { slug: 'members', name: 'Members', description: 'Member-focused stories.' },
  { slug: 'photos', name: 'Photos', description: 'Photoshoots and photo updates.' },
  { slug: 'solos', name: 'Solos', description: 'Solo releases and activities.' },
  { slug: 'brand-deals', name: 'Brand Deals', description: 'Endorsements and brand collaborations.' },
  { slug: 'awards', name: 'Awards', description: 'Awards and achievements.' },
];

export const MEMBERS = [
  { slug: 'jisoo', name: 'Jisoo' },
  { slug: 'jennie', name: 'Jennie' },
  { slug: 'rose', name: 'Rosé' },
  { slug: 'lisa', name: 'Lisa' },
];

export function categoryName(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}
