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
  {
    slug: 'jisoo',
    name: 'Jisoo',
    bio: 'BLACKPINK vocalist and actress. Known for calm, elegant visuals and solo acting work.',
    socials: [{ label: 'Instagram', url: 'https://www.instagram.com/sooyaaa__/' }],
  },
  {
    slug: 'jennie',
    name: 'Jennie',
    bio: 'BLACKPINK rapper and vocalist. Solo artist and global brand ambassador.',
    socials: [{ label: 'Instagram', url: 'https://www.instagram.com/jennierubyjane/' }],
  },
  {
    slug: 'rose',
    name: 'Rosé',
    bio: 'BLACKPINK vocalist and guitarist. Solo singer-songwriter.',
    socials: [{ label: 'Instagram', url: 'https://www.instagram.com/roses_are_rosie/' }],
  },
  {
    slug: 'lisa',
    name: 'Lisa',
    bio: 'BLACKPINK main dancer and rapper. Solo performer and global star.',
    socials: [{ label: 'Instagram', url: 'https://www.instagram.com/lalalalisa_m/' }],
  },
];

export function categoryName(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}
