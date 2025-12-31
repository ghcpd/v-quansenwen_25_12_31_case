import { Post } from '../types';

export const mockPosts: Post[] = [
  {
    id: 'post-1',
    authorId: 'user-1',
    title: 'Morning at the Hidden Waterfall Café',
    content: 'Discovered this amazing hidden gem during my trip to Bali! The café is literally built next to a waterfall. The sound of rushing water while sipping coffee is incredibly peaceful. They serve amazing avocado toast and fresh tropical smoothies. Highly recommend visiting early morning to avoid crowds!',
    images: [
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800',
    ],
    tags: ['Travel', 'Food', 'Bali', 'Café'],
    likeCount: 234,
    commentCount: 18,
    saveCount: 89,
    viewCount: 1243,
    createdAt: new Date('2024-12-28T08:30:00'),
    updatedAt: new Date('2024-12-28T08:30:00'),
  },
  {
    id: 'post-2',
    authorId: 'user-2',
    title: 'My Productive Morning Routine (5AM Club)',
    content: 'Been waking up at 5AM for the past 3 months and it completely changed my life! Here\'s my routine: 5:00 - Wake up & hydrate, 5:15 - 20min meditation, 5:35 - Exercise (run or gym), 6:30 - Cold shower, 6:45 - Healthy breakfast, 7:15 - Deep work session. The key is going to bed by 9:30PM. Game changer for productivity!',
    images: [
      'https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=800',
    ],
    tags: ['Productivity', 'Morning', 'Lifestyle', 'Health'],
    likeCount: 412,
    commentCount: 34,
    saveCount: 267,
    viewCount: 2341,
    createdAt: new Date('2024-12-27T19:15:00'),
    updatedAt: new Date('2024-12-27T19:15:00'),
  },
  {
    id: 'post-3',
    authorId: 'user-3',
    title: 'My Minimal Skincare Routine That Actually Works',
    content: 'Simplified my skincare from 10 products to just 4 essentials and my skin has never been better! Morning: gentle cleanser + vitamin C serum + SPF 50. Evening: oil cleanser + retinol + moisturizer. That\'s it! Less is truly more. Remember: consistency > complexity.',
    images: [
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800',
    ],
    tags: ['Wellness', 'Skincare', 'Beauty', 'Minimalism'],
    likeCount: 189,
    commentCount: 23,
    saveCount: 145,
    viewCount: 987,
    createdAt: new Date('2024-12-27T14:20:00'),
    updatedAt: new Date('2024-12-27T14:20:00'),
  },
  {
    id: 'post-4',
    authorId: 'user-4',
    title: '15-Minute Pasta That Tastes Like Restaurant Quality',
    content: 'This creamy garlic mushroom pasta is my go-to weeknight dinner! Ingredients: pasta, mushrooms, garlic, cream, parmesan, fresh herbs. The secret? Save pasta water to create a silky sauce! Cook mushrooms until golden, add garlic, then cream and pasta water. Toss with pasta and top with parmesan and basil. Simple, delicious, restaurant-quality at home!',
    images: [
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800',
    ],
    tags: ['Food', 'Recipe', 'Cooking', 'QuickMeal'],
    likeCount: 523,
    commentCount: 67,
    saveCount: 412,
    viewCount: 3421,
    createdAt: new Date('2024-12-26T18:45:00'),
    updatedAt: new Date('2024-12-26T18:45:00'),
  },
  {
    id: 'post-5',
    authorId: 'user-5',
    title: 'How I Study 8 Hours Without Burning Out',
    content: 'Medical school taught me to study smarter, not harder. My system: 1) Pomodoro technique (25min focus, 5min break), 2) Active recall instead of re-reading, 3) Teaching concepts to rubber duck, 4) Regular breaks for walks, 5) Proper sleep (non-negotiable!), 6) Healthy snacks nearby. The key is sustainability, not intensity. Your brain needs rest to consolidate learning!',
    images: [
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800',
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800',
    ],
    tags: ['Study', 'Learning', 'Productivity', 'Tips'],
    likeCount: 678,
    commentCount: 89,
    saveCount: 523,
    viewCount: 4567,
    createdAt: new Date('2024-12-26T10:30:00'),
    updatedAt: new Date('2024-12-26T10:30:00'),
  },
  {
    id: 'post-6',
    authorId: 'user-6',
    title: 'My Minimal Desk Setup for Maximum Focus',
    content: 'Spent months perfecting my workspace. Key principles: 1) Single monitor (less distraction), 2) Plants for oxygen and aesthetics, 3) Ambient lighting (no harsh overhead), 4) Cable management (clean = clear mind), 5) Only essentials on desk. Less visual clutter = more mental clarity. Sometimes the best productivity tool is what you remove, not what you add.',
    images: [
      'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800',
    ],
    tags: ['Design', 'Workspace', 'Minimalism', 'Productivity'],
    likeCount: 345,
    commentCount: 42,
    saveCount: 234,
    viewCount: 1876,
    createdAt: new Date('2024-12-25T16:00:00'),
    updatedAt: new Date('2024-12-25T16:00:00'),
  },
  {
    id: 'post-7',
    authorId: 'user-1',
    title: 'Solo Travel Tips: What I Wish I Knew Before',
    content: 'Just completed my first solo trip across Southeast Asia! Top lessons: 1) Trust your gut instinct, 2) Stay in hostels to meet people, 3) Book first night accommodation, rest can be flexible, 4) Offline maps are lifesavers, 5) Travel insurance is non-negotiable, 6) Pack light (you\'ll thank yourself), 7) Learn basic local phrases. Solo travel is scary but SO rewarding!',
    images: [
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800',
    ],
    tags: ['Travel', 'SoloTravel', 'Adventure', 'Tips'],
    likeCount: 456,
    commentCount: 71,
    saveCount: 298,
    viewCount: 2654,
    createdAt: new Date('2024-12-25T09:20:00'),
    updatedAt: new Date('2024-12-25T09:20:00'),
  },
  {
    id: 'post-8',
    authorId: 'user-3',
    title: 'My Evening Wind-Down Routine for Better Sleep',
    content: 'Struggled with sleep for years until I built this routine: 8:00PM - No more screens, 8:30PM - Herbal tea & light reading, 9:00PM - Gentle stretching/yoga, 9:30PM - Journaling (gratitude + brain dump), 10:00PM - Sleep. The key: consistency! Your body loves routine. Also: cool room (65-68°F), blackout curtains, white noise. Been sleeping 7-8hrs consistently now!',
    images: [
      'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=800',
    ],
    tags: ['Wellness', 'Sleep', 'Routine', 'Health'],
    likeCount: 289,
    commentCount: 31,
    saveCount: 187,
    viewCount: 1432,
    createdAt: new Date('2024-12-24T20:15:00'),
    updatedAt: new Date('2024-12-24T20:15:00'),
  },
  {
    id: 'post-9',
    authorId: 'user-4',
    title: 'Meal Prep Sunday: 5 Lunches in 2 Hours',
    content: 'Here\'s my efficient meal prep strategy! Pick one protein, one grain, two veggies. This week: grilled chicken, quinoa, roasted broccoli, cherry tomatoes. Cook everything in parallel: chicken in oven, quinoa on stove, veggies roasting. Portion into glass containers. Add different sauces each day for variety. Cost: ~$20 for 5 meals. Time: 2 hours. Health: priceless!',
    images: [
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800',
      'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=800',
    ],
    tags: ['Food', 'MealPrep', 'Healthy', 'Cooking'],
    likeCount: 512,
    commentCount: 56,
    saveCount: 389,
    viewCount: 2987,
    createdAt: new Date('2024-12-24T14:30:00'),
    updatedAt: new Date('2024-12-24T14:30:00'),
  },
  {
    id: 'post-10',
    authorId: 'user-2',
    title: 'My Note-Taking System That Changed Everything',
    content: 'Switched to the Zettelkasten method and my learning retention skyrocketed! Instead of traditional notes, I create atomic notes (one idea per note) with unique IDs. Link related concepts together. Review and refine regularly. The magic happens in the connections, not the collection. Tools I use: Obsidian for digital, index cards for physical. This system makes knowledge compound over time!',
    images: [
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800',
    ],
    tags: ['Learning', 'Productivity', 'Study', 'System'],
    likeCount: 421,
    commentCount: 64,
    saveCount: 312,
    viewCount: 2345,
    createdAt: new Date('2024-12-23T11:45:00'),
    updatedAt: new Date('2024-12-23T11:45:00'),
  },
  {
    id: 'post-11',
    authorId: 'user-5',
    title: 'Budget-Friendly Study Space Makeover',
    content: 'Transformed my study corner for under $100! Thrifted desk ($30), DIY pegboard organizer ($15), plants from local nursery ($20), LED strip lights ($12), motivational prints (free printables). The difference is incredible! Good lighting and organization made studying so much more enjoyable. You don\'t need expensive furniture, just creativity and intention!',
    images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
    ],
    tags: ['Study', 'DIY', 'Budget', 'Lifestyle'],
    likeCount: 334,
    commentCount: 28,
    saveCount: 198,
    viewCount: 1654,
    createdAt: new Date('2024-12-23T08:00:00'),
    updatedAt: new Date('2024-12-23T08:00:00'),
  },
  {
    id: 'post-12',
    authorId: 'user-6',
    title: 'Color Palette Inspiration: Winter Edition',
    content: 'Been obsessed with these cozy winter color combinations! Sharing my favorite palettes perfect for this season. Palette 1: Warm neutrals (cream, camel, chocolate). Palette 2: Forest vibes (sage, emerald, gold). Palette 3: Scandinavian (white, gray, black). These work amazing for design projects, home decor, or even outfit planning. Save for later inspiration!',
    images: [
      'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800',
    ],
    tags: ['Design', 'Inspiration', 'Color', 'Creative'],
    likeCount: 267,
    commentCount: 19,
    saveCount: 223,
    viewCount: 1234,
    createdAt: new Date('2024-12-22T15:30:00'),
    updatedAt: new Date('2024-12-22T15:30:00'),
  },
];

export const getPostById = (postId: string): Post | undefined => {
  return mockPosts.find(post => post.id === postId);
};

export const getPostsByAuthor = (authorId: string): Post[] => {
  return mockPosts.filter(post => post.authorId === authorId);
};

export const getPostsByTag = (tag: string): Post[] => {
  return mockPosts.filter(post => 
    post.tags.some(t => t.toLowerCase() === tag.toLowerCase())
  );
};

export const searchPosts = (query: string): Post[] => {
  const lowerQuery = query.toLowerCase();
  return mockPosts.filter(post => 
    post.title.toLowerCase().includes(lowerQuery) ||
    post.content.toLowerCase().includes(lowerQuery) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};

export const getAllTags = (): string[] => {
  const tagSet = new Set<string>();
  mockPosts.forEach(post => {
    post.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
};
