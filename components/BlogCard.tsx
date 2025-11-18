import React from 'react';
import { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
  compact?: boolean;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, compact = false }) => {
  return (
    <div className="group h-full flex flex-col bg-navy-800 rounded-lg overflow-hidden border border-navy-700 hover:border-accent-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-navy-900/50 hover:-translate-y-2">
      <div className={`overflow-hidden ${compact ? 'h-40' : 'h-56'}`}>
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-bold text-accent-400 uppercase tracking-widest">
            {post.category}
          </span>
          <span className="text-xs text-light-300">{post.date}</span>
        </div>
        <h3 className={`font-serif font-bold text-light-50 mb-3 group-hover:text-accent-400 transition-colors ${compact ? 'text-lg' : 'text-2xl'}`}>
          {post.title}
        </h3>
        <p className="text-light-200 text-sm mb-4 line-clamp-3 flex-grow">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-navy-700">
          <span className="text-sm font-medium text-light-100">{post.author}</span>
          <span className="text-xs text-light-300">{post.readTime}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;