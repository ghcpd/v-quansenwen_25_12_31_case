import React from 'react';
import { CommentWithAuthor } from '../../types';
import { CommentItem } from './CommentItem';
import { EmptyState } from '../common/EmptyState';

interface CommentListProps {
  comments: CommentWithAuthor[];
  onReply?: (commentId: string, content: string) => void;
}

export const CommentList: React.FC<CommentListProps> = ({ comments, onReply }) => {
  if (comments.length === 0) {
    return (
      <EmptyState
        icon={
          <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        }
        title="No comments yet"
        description="Be the first to share your thoughts!"
      />
    );
  }

  return (
    <div className="space-y-6">
      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} onReply={onReply} />
      ))}
    </div>
  );
};
