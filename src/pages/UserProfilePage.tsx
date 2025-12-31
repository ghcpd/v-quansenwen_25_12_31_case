import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getUserById, getCurrentUser } from '../data/mockUsers';
import { getPostsByAuthor } from '../data/mockPosts';
import { ProfileHeader } from '../components/user/ProfileHeader';
import { PostGrid } from '../components/post/PostGrid';
import { EmptyState } from '../components/common/EmptyState';
import { Button } from '../components/common/Button';
import { PostWithAuthor } from '../types';

export const UserProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('posts');
  const currentUser = getCurrentUser();

  const user = useMemo(() => getUserById(id!), [id]);
  const isOwnProfile = user?.id === currentUser.id;

  const userPosts = useMemo(() => {
    if (!user) return [];
    
    const posts = getPostsByAuthor(user.id);
    return posts.map(post => ({
      ...post,
      author: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        avatar: user.avatar,
      },
    })) as PostWithAuthor[];
  }, [user]);

  if (!user) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-neutral-900 mb-4">User not found</h1>
        <p className="text-neutral-600 mb-6">The user you're looking for doesn't exist.</p>
        <Button onClick={() => window.location.href = '/'}>
          Go back to home
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ProfileHeader user={user} isOwnProfile={isOwnProfile} />

      {isOwnProfile && (
        <div className="bg-white rounded-lg shadow-card">
          <div className="flex border-b border-neutral-200">
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'posts'
                  ? 'text-primary-500 border-b-2 border-primary-500'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Posts ({userPosts.length})
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'saved'
                  ? 'text-primary-500 border-b-2 border-primary-500'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Saved (0)
            </button>
          </div>
        </div>
      )}

      <div>
        {activeTab === 'posts' ? (
          userPosts.length > 0 ? (
            <PostGrid posts={userPosts} />
          ) : (
            <EmptyState
              icon={
                <svg className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              }
              title={isOwnProfile ? "You haven't posted anything yet" : `${user.displayName} hasn't posted anything yet`}
              description={isOwnProfile ? 'Share your first story with the community!' : undefined}
              action={
                isOwnProfile ? (
                  <Button onClick={() => window.location.href = '/create'}>
                    Create Your First Post
                  </Button>
                ) : undefined
              }
            />
          )
        ) : (
          <EmptyState
            icon={
              <svg className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                />
              </svg>
            }
            title="No saved posts yet"
            description="Posts you save will appear here"
          />
        )}
      </div>
    </div>
  );
};
