import React, { useState } from 'react';
import { Button } from '../common/Button';
import { Textarea } from '../common/Input';
import { Avatar } from '../common/Avatar';
import { getCurrentUser } from '../../data/mockUsers';

interface CommentFormProps {
  onSubmit: (content: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export const CommentForm: React.FC<CommentFormProps> = ({
  onSubmit,
  placeholder = 'Write a comment...',
  autoFocus = false,
}) => {
  const [content, setContent] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const currentUser = getCurrentUser();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onSubmit(content);
      setContent('');
      setIsFocused(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <Avatar src={currentUser.avatar} alt={currentUser.displayName} size="sm" />
      <div className="flex-1">
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          rows={isFocused ? 3 : 1}
          className="resize-none"
        />
        {isFocused && (
          <div className="flex gap-2 mt-2">
            <Button type="submit" size="sm" disabled={!content.trim()}>
              Comment
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setContent('');
                setIsFocused(false);
              }}
            >
              Cancel
            </Button>
          </div>
        )}
      </div>
    </form>
  );
};
