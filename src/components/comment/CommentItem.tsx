import React, { useState } from 'react';
import { CommentWithAuthor } from '../../types';
import { Avatar } from '../common/Avatar';
import { formatDate } from '../../utils/formatDate';
import { CommentForm } from './CommentForm';

interface CommentItemProps {
  comment: CommentWithAuthor;
  onReply?: (commentId: string, content: string) => void;
  depth?: number;
}

export const CommentItem: React.FC<CommentItemProps> = ({ comment, onReply, depth = 0 }) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(comment.likeCount);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleReply = (content: string) => {
    onReply?.(comment.id, content);
    setShowReplyForm(false);
  };

  return (
    <div className="flex gap-3">
      <Avatar src={comment.author.avatar} alt={comment.author.displayName} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="bg-neutral-50 rounded-lg px-4 py-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-sm text-neutral-900">
              {comment.author.displayName}
            </span>
            <span className="text-xs text-neutral-500">{formatDate(comment.createdAt)}</span>
          </div>
          <p className="text-sm text-neutral-700 whitespace-pre-wrap break-words">
            {comment.content}
          </p>
        </div>

        <div className="flex items-center gap-4 mt-2 text-sm">
          <button
            onClick={handleLike}
            className={`flex items-center gap-1 font-medium transition-colors ${
              liked ? 'text-red-500' : 'text-neutral-600 hover:text-red-500'
            }`}
          >
            <svg
              className="w-4 h-4"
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
            {likeCount > 0 && <span>{likeCount}</span>}
          </button>

          {depth < 2 && (
            <button
              onClick={() => setShowReplyForm(!showReplyForm)}
              className="font-medium text-neutral-600 hover:text-primary-500 transition-colors"
            >
              Reply
            </button>
          )}
        </div>

        {showReplyForm && (
          <div className="mt-3">
            <CommentForm
              onSubmit={handleReply}
              placeholder={`Reply to ${comment.author.displayName}...`}
              autoFocus
            />
          </div>
        )}

        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-4 space-y-4">
            {comment.replies.map((reply) => (
              <CommentItem key={reply.id} comment={reply} onReply={onReply} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
