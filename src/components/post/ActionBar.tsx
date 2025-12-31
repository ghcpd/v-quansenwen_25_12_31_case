import React, { useState } from 'react';
import { formatNumber } from '../../utils/formatNumber';

interface ActionBarProps {
  likeCount: number;
  commentCount: number;
  saveCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  onLike?: () => void;
  onComment?: () => void;
  onSave?: () => void;
  onShare?: () => void;
}

export const ActionBar: React.FC<ActionBarProps> = ({
  likeCount,
  commentCount,
  saveCount,
  isLiked = false,
  isSaved = false,
  onLike,
  onComment,
  onSave,
  onShare,
}) => {
  const [liked, setLiked] = useState(isLiked);
  const [saved, setSaved] = useState(isSaved);
  const [currentLikes, setCurrentLikes] = useState(likeCount);
  const [currentSaves, setCurrentSaves] = useState(saveCount);

  const handleLike = () => {
    setLiked(!liked);
    setCurrentLikes(liked ? currentLikes - 1 : currentLikes + 1);
    onLike?.();
  };

  const handleSave = () => {
    setSaved(!saved);
    setCurrentSaves(saved ? currentSaves - 1 : currentSaves + 1);
    onSave?.();
  };

  return (
    <div className="flex items-center gap-6 py-4 border-y border-neutral-200">
      <button
        onClick={handleLike}
        className={`flex items-center gap-2 transition-colors ${
          liked ? 'text-red-500' : 'text-neutral-600 hover:text-red-500'
        }`}
      >
        <svg
          className="w-6 h-6"
          fill={liked ? 'currentColor' : 'none'}
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
        <span className="font-medium">{formatNumber(currentLikes)}</span>
      </button>

      <button
        onClick={onComment}
        className="flex items-center gap-2 text-neutral-600 hover:text-primary-500 transition-colors"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
        <span className="font-medium">{formatNumber(commentCount)}</span>
      </button>

      <button
        onClick={handleSave}
        className={`flex items-center gap-2 transition-colors ${
          saved ? 'text-primary-500' : 'text-neutral-600 hover:text-primary-500'
        }`}
      >
        <svg
          className="w-6 h-6"
          fill={saved ? 'currentColor' : 'none'}
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
          />
        </svg>
        <span className="font-medium">{formatNumber(currentSaves)}</span>
      </button>

      <button
        onClick={onShare}
        className="flex items-center gap-2 text-neutral-600 hover:text-primary-500 transition-colors ml-auto"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          />
        </svg>
        <span className="font-medium">Share</span>
      </button>
    </div>
  );
};
