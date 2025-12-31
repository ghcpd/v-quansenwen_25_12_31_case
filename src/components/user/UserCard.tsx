import React from 'react';
import { Link } from 'react-router-dom';
import { User } from '../../types';
import { Avatar } from '../common/Avatar';
import { formatNumber } from '../../utils/formatNumber';

interface UserCardProps {
  user: User;
  showBio?: boolean;
  showStats?: boolean;
}

export const UserCard: React.FC<UserCardProps> = ({ user, showBio = false, showStats = true }) => {
  return (
    <Link
      to={`/user/${user.id}`}
      className="flex items-center gap-4 p-4 rounded-lg hover:bg-neutral-50 transition-colors"
    >
      <Avatar src={user.avatar} alt={user.displayName} size="lg" />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-neutral-900">{user.displayName}</h3>
        <p className="text-sm text-neutral-500">@{user.username}</p>
        {showBio && user.bio && (
          <p className="text-sm text-neutral-600 mt-1 line-clamp-2">{user.bio}</p>
        )}
        {showStats && (
          <div className="flex items-center gap-4 mt-2 text-sm text-neutral-500">
            <span>{formatNumber(user.postCount)} posts</span>
            <span>{formatNumber(user.followerCount)} followers</span>
          </div>
        )}
      </div>
    </Link>
  );
};
