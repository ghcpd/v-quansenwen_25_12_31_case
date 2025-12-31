export interface User {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatar: string;
  bio: string;
  interests: string[];
  postCount: number;
  followerCount: number;
  followingCount: number;
  createdAt: Date;
}

export interface UserProfile extends User {
  savedPosts: string[];
  likedPosts: string[];
}

export interface CreateUserInput {
  username: string;
  displayName: string;
  email: string;
  password: string;
  avatar?: string;
  bio?: string;
  interests?: string[];
}

export interface UpdateUserInput {
  displayName?: string;
  avatar?: string;
  bio?: string;
  interests?: string[];
}
