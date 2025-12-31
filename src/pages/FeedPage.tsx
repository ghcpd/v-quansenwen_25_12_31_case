import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PostGrid } from '../components/post/PostGrid';
import { TopicFilter } from '../components/discovery/TopicFilter';
import { EmptyState } from '../components/common/EmptyState';
import { Button } from '../components/common/Button';
import { mockPosts, getAllTags, getPostsByTag, searchPosts } from '../data/mockPosts';
import { getUserById } from '../data/mockUsers';
import { PostWithAuthor } from '../types';

export const FeedPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const activeTag = searchParams.get('tag');
  const searchQuery = searchParams.get('search');
  const [displayCount, setDisplayCount] = useState(12);

  const postsWithAuthors: PostWithAuthor[] = useMemo(() => {
    return mockPosts.map(post => {
      const author = getUserById(post.authorId)!;
      return {
        ...post,
        author: {
          id: author.id,
          username: author.username,
          displayName: author.displayName,
          avatar: author.avatar,
        },
      };
    });
  }, []);

  const filteredPosts = useMemo(() => {
    let filtered = postsWithAuthors;

    if (searchQuery) {
      const searchResults = searchPosts(searchQuery);
      const searchIds = new Set(searchResults.map(p => p.id));
      filtered = filtered.filter(p => searchIds.has(p.id));
    } else if (activeTag) {
      const tagResults = getPostsByTag(activeTag);
      const tagIds = new Set(tagResults.map(p => p.id));
      filtered = filtered.filter(p => tagIds.has(p.id));
    }

    return filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }, [postsWithAuthors, activeTag, searchQuery]);

  const displayedPosts = filteredPosts.slice(0, displayCount);
  const hasMore = displayCount < filteredPosts.length;

  const allTags = useMemo(() => getAllTags(), []);

  return (
    <div>
      <TopicFilter topics={allTags} />

      {searchQuery && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">
            Search results for "{searchQuery}"
          </h2>
          <p className="text-neutral-600 mt-1">
            Found {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'}
          </p>
        </div>
      )}

      {activeTag && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">#{activeTag}</h2>
          <p className="text-neutral-600 mt-1">
            {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'}
          </p>
        </div>
      )}

      {filteredPosts.length === 0 ? (
        <EmptyState
          icon={
            <svg className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          }
          title={searchQuery ? 'No posts found' : `No posts in #${activeTag}`}
          description={
            searchQuery
              ? 'Try different keywords or browse all posts'
              : 'Be the first to share something about this topic!'
          }
          action={
            <Button onClick={() => window.location.href = '/'}>
              Browse All Posts
            </Button>
          }
        />
      ) : (
        <>
          <PostGrid posts={displayedPosts} />
          {hasMore && (
            <div className="flex justify-center mt-8">
              <Button onClick={() => setDisplayCount(prev => prev + 12)}>
                Load More
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
