import React from 'react';
import { User } from '../../types';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { formatNumber } from '../../utils/formatNumber';

interface ProfileHeaderProps {
  user: User;
  isOwnProfile?: boolean;
  onEditProfile?: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  user,
  isOwnProfile = false,
  onEditProfile,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-card p-6">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        <Avatar src={user.avatar} alt={user.displayName} size="xl" />
        
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-3">
            <div>
              <h1 className="text-2xl font-bold text-neutral-900">{user.displayName}</h1>
              <p className="text-neutral-500">@{user.username}</p>
            </div>
            
            {isOwnProfile ? (
              <Button variant="secondary" onClick={onEditProfile}>
                Edit Profile
              </Button>
            ) : (
              <Button>Follow</Button>
            )}
          </div>

          {user.bio && (
            <p className="text-neutral-700 mb-4 max-w-2xl">{user.bio}</p>
          )}

          <div className="flex items-center gap-6 text-sm">
            <div>
              <span className="font-semibold text-neutral-900">
                {formatNumber(user.postCount)}
              </span>
              <span className="text-neutral-500 ml-1">posts</span>
            </div>
            <div>
              <span className="font-semibold text-neutral-900">
                {formatNumber(user.followerCount)}
              </span>
              <span className="text-neutral-500 ml-1">followers</span>
            </div>
            <div>
              <span className="font-semibold text-neutral-900">
                {formatNumber(user.followingCount)}
              </span>
              <span className="text-neutral-500 ml-1">following</span>
            </div>
          </div>

          {user.interests && user.interests.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {user.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 bg-primary-50 text-primary-600 text-sm rounded-full"
                >
                  {interest}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
