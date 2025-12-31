import { User } from '../types';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    username: 'emma_explores',
    displayName: 'Emma Wilson',
    email: 'emma@example.com',
    avatar: 'https://i.pravatar.cc/150?img=1',
    bio: 'Travel enthusiast 🌍 | Coffee lover ☕ | Sharing my journey one post at a time',
    interests: ['Travel', 'Photography', 'Food'],
    postCount: 24,
    followerCount: 1245,
    followingCount: 432,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'user-2',
    username: 'alex_codes',
    displayName: 'Alex Chen',
    email: 'alex@example.com',
    avatar: 'https://i.pravatar.cc/150?img=2',
    bio: 'Software engineer | Productivity nerd 💻 | Building in public',
    interests: ['Tech', 'Productivity', 'Learning'],
    postCount: 18,
    followerCount: 892,
    followingCount: 267,
    createdAt: new Date('2024-02-20'),
  },
  {
    id: 'user-3',
    username: 'sarah_wellness',
    displayName: 'Sarah Mitchell',
    email: 'sarah@example.com',
    avatar: 'https://i.pravatar.cc/150?img=3',
    bio: 'Wellness coach 🧘‍♀️ | Plant-based living | Morning routine enthusiast',
    interests: ['Wellness', 'Fitness', 'Lifestyle'],
    postCount: 31,
    followerCount: 2134,
    followingCount: 521,
    createdAt: new Date('2023-11-10'),
  },
  {
    id: 'user-4',
    username: 'marcus_foodie',
    displayName: 'Marcus Johnson',
    email: 'marcus@example.com',
    avatar: 'https://i.pravatar.cc/150?img=4',
    bio: 'Home chef 👨‍🍳 | Recipe creator | Making cooking simple and fun',
    interests: ['Food', 'Cooking', 'Recipe'],
    postCount: 42,
    followerCount: 3421,
    followingCount: 612,
    createdAt: new Date('2023-09-05'),
  },
  {
    id: 'user-5',
    username: 'lily_studies',
    displayName: 'Lily Park',
    email: 'lily@example.com',
    avatar: 'https://i.pravatar.cc/150?img=5',
    bio: 'Medical student 📚 | Study tips | Balancing life and learning',
    interests: ['Study', 'Learning', 'Productivity'],
    postCount: 15,
    followerCount: 678,
    followingCount: 234,
    createdAt: new Date('2024-03-12'),
  },
  {
    id: 'user-6',
    username: 'david_designs',
    displayName: 'David Martinez',
    email: 'david@example.com',
    avatar: 'https://i.pravatar.cc/150?img=6',
    bio: 'UI/UX Designer | Minimalist | Sharing design inspiration daily',
    interests: ['Design', 'Art', 'Creativity'],
    postCount: 27,
    followerCount: 1567,
    followingCount: 423,
    createdAt: new Date('2024-01-28'),
  },
];

export const getCurrentUser = (): User => mockUsers[0];

export const getUserById = (userId: string): User | undefined => {
  return mockUsers.find(user => user.id === userId);
};

export const getUserByUsername = (username: string): User | undefined => {
  return mockUsers.find(user => user.username === username);
};
