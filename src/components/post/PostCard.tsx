import React from 'react';
import { Link } from 'react-router-dom';
import { PostWithAuthor } from '../../types';
import { Avatar } from '../common/Avatar';
import { formatDate } from '../../utils/formatDate';
import { formatNumber } from '../../utils/formatNumber';

interface PostCardProps {
  post: PostWithAuthor;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <div className="bg-white rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden group cursor-pointer">
      <Link to={`/post/${post.id}`}>
        <div className="relative aspect-square overflow-hidden bg-neutral-100">
          <img
            src={post.images[0]}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {post.images.length > 1 && (
            <div className="absolute top-3 right-3 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
              {post.images.length}
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/user/${post.author.id}`} className="flex items-center gap-2 mb-3">
          <Avatar src={post.author.avatar} alt={post.author.displayName} size="sm" />
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-neutral-900 truncate">
              {post.author.displayName}
            </p>
            <p className="text-xs text-neutral-500">{formatDate(post.createdAt)}</p>
          </div>
        </Link>

        <Link to={`/post/${post.id}`}>
          <h3 className="font-semibold text-neutral-900 mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors">
            {post.title}
          </h3>
          <p className="text-sm text-neutral-600 line-clamp-2 mb-3">
            {post.content}
          </p>
        </Link>

        <div className="flex items-center gap-4 text-sm text-neutral-500 mb-3">
          <button className="flex items-center gap-1 hover:text-primary-500 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span>{formatNumber(post.likeCount)}</span>
          </button>
          <Link to={`/post/${post.id}#comments`} className="flex items-center gap-1 hover:text-primary-500 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span>{formatNumber(post.commentCount)}</span>
          </Link>
          <button className="flex items-center gap-1 hover:text-primary-500 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            <span>{formatNumber(post.saveCount)}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <Link
              key={tag}
              to={`/?tag=${encodeURIComponent(tag)}`}
              className="text-xs bg-neutral-100 hover:bg-primary-50 text-neutral-700 hover:text-primary-600 px-2 py-1 rounded-full transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
