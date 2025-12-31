import React, { useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getPostById } from '../data/mockPosts';
import { getUserById } from '../data/mockUsers';
import { getCommentsByPost, getReplies } from '../data/mockComments';
import { ImageGallery } from '../components/post/ImageGallery';
import { ActionBar } from '../components/post/ActionBar';
import { TagList } from '../components/post/TagList';
import { Avatar } from '../components/common/Avatar';
import { CommentForm } from '../components/comment/CommentForm';
import { CommentList } from '../components/comment/CommentList';
import { PostGrid } from '../components/post/PostGrid';
import { formatDate, formatFullDate } from '../utils/formatDate';
import { PostWithAuthor, CommentWithAuthor } from '../types';
import { mockPosts } from '../data/mockPosts';

export const PostDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [comments, setComments] = useState<CommentWithAuthor[]>([]);

  const post = useMemo(() => {
    const postData = getPostById(id!);
    if (!postData) return null;

    const author = getUserById(postData.authorId)!;
    return {
      ...postData,
      author: {
        id: author.id,
        username: author.username,
        displayName: author.displayName,
        avatar: author.avatar,
      },
    } as PostWithAuthor;
  }, [id]);

  const postComments = useMemo(() => {
    if (!post) return [];
    
    const rawComments = getCommentsByPost(post.id);
    const commentsWithAuthors: CommentWithAuthor[] = rawComments
      .filter(c => !c.parentId)
      .map(comment => {
        const author = getUserById(comment.authorId)!;
        const replies = getReplies(comment.id).map(reply => {
          const replyAuthor = getUserById(reply.authorId)!;
          return {
            ...reply,
            author: {
              id: replyAuthor.id,
              username: replyAuthor.username,
              displayName: replyAuthor.displayName,
              avatar: replyAuthor.avatar,
            },
          };
        });

        return {
          ...comment,
          author: {
            id: author.id,
            username: author.username,
            displayName: author.displayName,
            avatar: author.avatar,
          },
          replies,
        };
      });

    return [...commentsWithAuthors, ...comments];
  }, [post, comments]);

  const relatedPosts = useMemo(() => {
    if (!post) return [];

    const related = mockPosts
      .filter(p => p.id !== post.id && p.tags.some(tag => post.tags.includes(tag)))
      .slice(0, 3)
      .map(p => {
        const author = getUserById(p.authorId)!;
        return {
          ...p,
          author: {
            id: author.id,
            username: author.username,
            displayName: author.displayName,
            avatar: author.avatar,
          },
        } as PostWithAuthor;
      });

    return related;
  }, [post]);

  if (!post) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-neutral-900 mb-4">Post not found</h1>
        <p className="text-neutral-600 mb-6">The post you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate('/')}
          className="text-primary-500 hover:text-primary-600"
        >
          Go back to home
        </button>
      </div>
    );
  }

  const handleComment = (content: string) => {
    const newComment: CommentWithAuthor = {
      id: `comment-temp-${Date.now()}`,
      postId: post.id,
      authorId: 'user-1',
      content,
      parentId: null,
      likeCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      author: {
        id: 'user-1',
        username: 'emma_explores',
        displayName: 'Emma Wilson',
        avatar: 'https://i.pravatar.cc/150?img=1',
      },
    };
    setComments([newComment, ...comments]);
  };

  const handleReply = (commentId: string, content: string) => {
    console.log('Reply to', commentId, ':', content);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 mb-6 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      <div className="bg-white rounded-lg shadow-card p-6 md:p-8 mb-6">
        <Link to={`/user/${post.author.id}`} className="flex items-center gap-3 mb-6">
          <Avatar src={post.author.avatar} alt={post.author.displayName} size="md" />
          <div>
            <p className="font-semibold text-neutral-900">{post.author.displayName}</p>
            <p className="text-sm text-neutral-500">{formatDate(post.createdAt)}</p>
          </div>
        </Link>

        <h1 className="text-3xl font-bold text-neutral-900 mb-4">{post.title}</h1>

        <ImageGallery images={post.images} alt={post.title} />

        <div className="mt-6">
          <p className="text-neutral-700 text-lg leading-relaxed whitespace-pre-wrap">
            {post.content}
          </p>
        </div>

        <TagList tags={post.tags} className="mt-6" />

        <div className="mt-4 text-sm text-neutral-500">
          Posted on {formatFullDate(post.createdAt)}
        </div>

        <ActionBar
          likeCount={post.likeCount}
          commentCount={post.commentCount}
          saveCount={post.saveCount}
          onShare={handleShare}
        />
      </div>

      <div id="comments" className="bg-white rounded-lg shadow-card p-6 md:p-8 mb-6">
        <h2 className="text-2xl font-bold text-neutral-900 mb-6">
          Comments ({postComments.length})
        </h2>

        <div className="mb-6">
          <CommentForm onSubmit={handleComment} />
        </div>

        <CommentList comments={postComments} onReply={handleReply} />
      </div>

      {relatedPosts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Related Posts</h2>
          <PostGrid posts={relatedPosts} />
        </div>
      )}
    </div>
  );
};
