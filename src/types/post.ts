export interface Post {
  id: string;
  authorId: string;
  title: string;
  content: string;
  images: string[];
  tags: string[];
  likeCount: number;
  commentCount: number;
  saveCount: number;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface PostWithAuthor extends Post {
  author: {
    id: string;
    username: string;
    displayName: string;
    avatar: string;
  };
}

export interface CreatePostInput {
  title: string;
  content: string;
  images: string[];
  tags: string[];
}

export interface UpdatePostInput {
  title?: string;
  content?: string;
  images?: string[];
  tags?: string[];
}

export type PostSortOption = 'latest' | 'popular' | 'trending';

export interface PostFilters {
  tag?: string;
  authorId?: string;
  sortBy?: PostSortOption;
  search?: string;
}
