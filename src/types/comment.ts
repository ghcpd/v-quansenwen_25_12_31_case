export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  parentId: string | null;
  likeCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CommentWithAuthor extends Comment {
  author: {
    id: string;
    username: string;
    displayName: string;
    avatar: string;
  };
  replies?: CommentWithAuthor[];
}

export interface CreateCommentInput {
  postId: string;
  content: string;
  parentId?: string | null;
}

export interface UpdateCommentInput {
  content: string;
}
