import { Comment } from '../types';

export const mockComments: Comment[] = [
  {
    id: 'comment-1',
    postId: 'post-1',
    authorId: 'user-2',
    content: 'This looks absolutely amazing! Adding to my Bali bucket list 📝',
    parentId: null,
    likeCount: 12,
    createdAt: new Date('2024-12-28T09:15:00'),
    updatedAt: new Date('2024-12-28T09:15:00'),
  },
  {
    id: 'comment-2',
    postId: 'post-1',
    authorId: 'user-1',
    content: 'You definitely should! It\'s near Ubud, easy to reach by scooter 🛵',
    parentId: 'comment-1',
    likeCount: 5,
    createdAt: new Date('2024-12-28T09:45:00'),
    updatedAt: new Date('2024-12-28T09:45:00'),
  },
  {
    id: 'comment-3',
    postId: 'post-1',
    authorId: 'user-4',
    content: 'The avocado toast looks incredible! What did they serve it with?',
    parentId: null,
    likeCount: 8,
    createdAt: new Date('2024-12-28T10:20:00'),
    updatedAt: new Date('2024-12-28T10:20:00'),
  },
  {
    id: 'comment-4',
    postId: 'post-2',
    authorId: 'user-3',
    content: 'Love this! The 5AM club really does work. Been doing it for a year now 💪',
    parentId: null,
    likeCount: 23,
    createdAt: new Date('2024-12-27T20:30:00'),
    updatedAt: new Date('2024-12-27T20:30:00'),
  },
  {
    id: 'comment-5',
    postId: 'post-2',
    authorId: 'user-5',
    content: 'How do you deal with the initial struggle of waking up so early?',
    parentId: null,
    likeCount: 15,
    createdAt: new Date('2024-12-27T21:00:00'),
    updatedAt: new Date('2024-12-27T21:00:00'),
  },
  {
    id: 'comment-6',
    postId: 'post-2',
    authorId: 'user-2',
    content: 'First week is tough! But if you stick to the 9:30PM bedtime, it gets easier. Also, put your alarm across the room so you have to get up!',
    parentId: 'comment-5',
    likeCount: 19,
    createdAt: new Date('2024-12-27T21:30:00'),
    updatedAt: new Date('2024-12-27T21:30:00'),
  },
  {
    id: 'comment-7',
    postId: 'post-3',
    authorId: 'user-1',
    content: 'Been looking to simplify my routine! Which vitamin C serum do you recommend?',
    parentId: null,
    likeCount: 7,
    createdAt: new Date('2024-12-27T15:30:00'),
    updatedAt: new Date('2024-12-27T15:30:00'),
  },
  {
    id: 'comment-8',
    postId: 'post-4',
    authorId: 'user-2',
    content: 'Making this tonight! Quick question: fresh or dried herbs?',
    parentId: null,
    likeCount: 11,
    createdAt: new Date('2024-12-26T19:15:00'),
    updatedAt: new Date('2024-12-26T19:15:00'),
  },
  {
    id: 'comment-9',
    postId: 'post-4',
    authorId: 'user-4',
    content: 'Fresh basil is best! But dried works too if that\'s what you have 🌿',
    parentId: 'comment-8',
    likeCount: 6,
    createdAt: new Date('2024-12-26T19:45:00'),
    updatedAt: new Date('2024-12-26T19:45:00'),
  },
  {
    id: 'comment-10',
    postId: 'post-5',
    authorId: 'user-6',
    content: 'The rubber duck method is genius! I explain concepts to my plants 🪴😂',
    parentId: null,
    likeCount: 34,
    createdAt: new Date('2024-12-26T11:20:00'),
    updatedAt: new Date('2024-12-26T11:20:00'),
  },
  {
    id: 'comment-11',
    postId: 'post-5',
    authorId: 'user-2',
    content: 'Active recall changed my learning game! Way more effective than highlighting',
    parentId: null,
    likeCount: 21,
    createdAt: new Date('2024-12-26T12:00:00'),
    updatedAt: new Date('2024-12-26T12:00:00'),
  },
  {
    id: 'comment-12',
    postId: 'post-6',
    authorId: 'user-5',
    content: 'This is so clean! Where did you get that desk lamp?',
    parentId: null,
    likeCount: 9,
    createdAt: new Date('2024-12-25T17:30:00'),
    updatedAt: new Date('2024-12-25T17:30:00'),
  },
];

export const getCommentsByPost = (postId: string): Comment[] => {
  return mockComments.filter(comment => comment.postId === postId);
};

export const getCommentById = (commentId: string): Comment | undefined => {
  return mockComments.find(comment => comment.id === commentId);
};

export const getReplies = (commentId: string): Comment[] => {
  return mockComments.filter(comment => comment.parentId === commentId);
};
