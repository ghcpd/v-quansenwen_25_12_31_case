import React from 'react';
import { Link } from 'react-router-dom';

interface TagListProps {
  tags: string[];
  className?: string;
}

export const TagList: React.FC<TagListProps> = ({ tags, className = '' }) => {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <Link
          key={tag}
          to={`/?tag=${encodeURIComponent(tag)}`}
          className="inline-block text-sm bg-primary-50 hover:bg-primary-100 text-primary-600 hover:text-primary-700 px-3 py-1 rounded-full transition-colors"
        >
          #{tag}
        </Link>
      ))}
    </div>
  );
};
