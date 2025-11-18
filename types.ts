export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  count: number;
}

export interface NavLink {
  label: string;
  href: string;
}