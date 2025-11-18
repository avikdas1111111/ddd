import { BlogPost, Category, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Trending', href: '#trending' },
  { label: 'Categories', href: '#categories' },
  { label: 'About', href: '#about' },
];

export const FEATURED_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of Digital Minimalism',
    excerpt: 'In a world of constant connection, finding solitude is a revolutionary act. Learn how to reclaim your attention.',
    author: 'Elena Fisher',
    category: 'Mindset',
    readTime: '6 min read',
    date: 'Oct 24, 2023',
    image: 'https://picsum.photos/800/600?random=1'
  },
  {
    id: '2',
    title: 'Systems Thinking for Creatives',
    excerpt: 'Creativity isn\'t just chaos. Applying structured systems can actually liberate your artistic flow.',
    author: 'Marcus Thorne',
    category: 'Creativity',
    readTime: '8 min read',
    date: 'Oct 28, 2023',
    image: 'https://picsum.photos/800/600?random=2'
  },
  {
    id: '3',
    title: 'The Future of React Server Components',
    excerpt: 'A deep dive into how server components are changing the landscape of modern web development.',
    author: 'Sarah Jenkins',
    category: 'Tech',
    readTime: '12 min read',
    date: 'Nov 02, 2023',
    image: 'https://picsum.photos/800/600?random=3'
  }
];

export const TRENDING_POSTS: BlogPost[] = [
  {
    id: '4',
    title: 'Mastering the Flow State',
    excerpt: 'Psychological triggers to enter the zone instantly.',
    author: 'Alex Rivera',
    category: 'Productivity',
    readTime: '5 min',
    date: 'Nov 10',
    image: 'https://picsum.photos/400/300?random=4'
  },
  {
    id: '5',
    title: 'Designing for Accessibility',
    excerpt: 'Why inclusive design builds better products for everyone.',
    author: 'Priya Patel',
    category: 'Design',
    readTime: '7 min',
    date: 'Nov 12',
    image: 'https://picsum.photos/400/300?random=5'
  },
  {
    id: '6',
    title: 'The Zettelkasten Method',
    excerpt: 'How to take smart notes that generate new ideas.',
    author: 'David Chen',
    category: 'Tools',
    readTime: '9 min',
    date: 'Nov 14',
    image: 'https://picsum.photos/400/300?random=6'
  },
  {
    id: '7',
    title: 'Rust vs Go in 2024',
    excerpt: 'A comparative analysis for backend engineers.',
    author: 'Mike Ross',
    category: 'Tech',
    readTime: '10 min',
    date: 'Nov 15',
    image: 'https://picsum.photos/400/300?random=7'
  },
];

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Productivity', description: 'Optimize your workflow.', count: 42 },
  { id: '2', name: 'Tech', description: 'Latest in code & hardware.', count: 128 },
  { id: '3', name: 'Creativity', description: 'Unlock your imagination.', count: 64 },
  { id: '4', name: 'Mindset', description: 'Mental models for success.', count: 35 },
  { id: '5', name: 'Tools', description: 'Software & gear reviews.', count: 21 },
];