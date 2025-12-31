import React from 'react';
import { PostWithAuthor } from '../../types';
import { PostCard } from './PostCard';
import { PostCardSkeleton } from '../common/Skeleton';

interface PostGridProps {
  posts: PostWithAuthor[];
  loading?: boolean;
}

export const PostGrid: React.FC<PostGridProps> = ({ posts, loading = false }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {loading
        ? Array.from({ length: 6 }).map((_, index) => (
            <PostCardSkeleton key={index} />
          ))
        : posts.map((post) => <PostCard key={post.id} post={post} />)}
    </div>
  );
};
