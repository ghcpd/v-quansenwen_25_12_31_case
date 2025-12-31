# Life-Sharing Content Platform - Product Overview

## 🎯 Target Users

- **Young professionals** (ages 22-35) seeking work-life balance inspiration
- **Students** looking for study tips, productivity hacks, and personal growth content
- **Lifestyle enthusiasts** passionate about sharing daily experiences and discoveries
- **Travel and food explorers** documenting their journeys
- **Self-improvement seekers** interested in learning from others' experiences

## 💡 Core Value Proposition

**"Share Your Life, Discover Stories"**

A visual-first platform where people authentically share their real-life experiences through engaging posts combining images and stories. Unlike social media focused on perfection, this platform celebrates genuine daily moments, practical tips, and personal growth journeys.

### Key Differentiators:
- **Authenticity over perfection**: Real experiences, not curated perfection
- **Topic-driven discovery**: Find content by interests, not just followers
- **Visual storytelling**: Image + narrative format for engaging content
- **Learning-focused**: Practical tips and experiences you can apply

## 📖 Example Usage Scenarios

1. **Morning Routine Share**
   - User posts their productive morning routine with photos
   - Tags: #Productivity #Morning #Wellness
   - Others discover, save for inspiration, and comment with their own tips

2. **Travel Discovery**
   - User documents a hidden local café with photos and review
   - Tags: #Travel #Food #HiddenGems
   - Community engages with recommendations and questions

3. **Study Session**
   - Student shares their study setup and techniques
   - Tags: #Study #Learning #Productivity
   - Others bookmark for exam season inspiration

4. **Recipe Experiment**
   - User posts cooking experiment with step photos
   - Tags: #Food #Cooking #Recipe
   - Community tries it and shares results in comments

---

## ✨ Feature List

### Core Features (MVP)

#### User System
- ✅ Sign up / Login (email-based)
- ✅ User profile page (avatar, bio, interests, post count)
- ✅ Edit profile
- ✅ View other users' profiles

#### Content Creation
- ✅ Create posts with text + multiple images
- ✅ Add tags/topics to posts
- ✅ Image preview before posting
- ✅ Draft auto-save (local storage)

#### Content Feed
- ✅ Card-style grid layout
- ✅ Image-first design with text overlay/preview
- ✅ Infinite scroll
- ✅ Filter by tags/topics
- ✅ Sort by: Latest, Popular, Trending

#### Post Interaction
- ✅ Like posts
- ✅ Comment on posts
- ✅ Reply to comments
- ✅ Save/bookmark posts
- ✅ Share post (copy link)

#### Discovery
- ✅ Browse by topics/tags
- ✅ Popular posts section
- ✅ Related posts on detail page
- ✅ Search by keywords and tags

### Nice-to-Have Future Features

- 🔮 Follow users
- 🔮 Personalized feed based on interests
- 🔮 Notifications system
- 🔮 Collections (organize saved posts)
- 🔮 Multi-image carousel in posts
- 🔮 Video support
- 🔮 Mentions (@username)
- 🔮 Hashtag autocomplete
- 🔮 Dark mode
- 🔮 Advanced search filters
- 🔮 User analytics (post views, engagement)
- 🔮 Report/moderation system

---

## 📄 Page Structure

### 1. Home / Feed Page (`/`)
**Purpose**: Main discovery page with post feed

**Layout**:
- Header with logo, search, create post button, profile menu
- Topic filter bar (tabs for different topics)
- Post grid (2-3 columns on desktop, 1 on mobile)
- Infinite scroll or Load More button

**Components**: Header, TopicFilter, PostCard, FeedGrid

### 2. Post Detail Page (`/post/:id`)
**Purpose**: View full post with all interactions

**Layout**:
- Full post content (all images, full text)
- Post metadata (author, date, tags, likes, saves)
- Action bar (like, save, share, follow author)
- Comments section
- Related posts section

**Components**: PostDetail, CommentList, CommentForm, RelatedPosts, UserCard

### 3. Create Post Page (`/create`)
**Purpose**: Create new post

**Layout**:
- Image upload area (drag & drop or click)
- Image preview with reorder/remove
- Title input
- Content textarea
- Tag selector/input
- Preview mode toggle
- Publish button

**Components**: ImageUploader, TagInput, PostPreview, PublishButton

### 4. User Profile Page (`/user/:id`)
**Purpose**: View user's profile and posts

**Layout**:
- Profile header (avatar, name, bio, stats)
- Edit profile button (if own profile)
- User's posts grid
- Tabs: Posts, Saved (if own profile)

**Components**: ProfileHeader, ProfileStats, PostGrid, TabNavigation

### 5. Search/Explore Page (`/explore`)
**Purpose**: Discover content by topic

**Layout**:
- Search bar
- Topic cards (visual browsing)
- Trending tags
- Popular posts by topic

**Components**: SearchBar, TopicCard, TrendingTags, PostGrid

---

## 🧩 UI Component Breakdown

### Component Tree

```
App
├── Header
│   ├── Logo
│   ├── SearchBar
│   ├── CreateButton
│   └── UserMenu
│       └── Avatar
├── Router
│   ├── FeedPage
│   │   ├── TopicFilter
│   │   └── PostGrid
│   │       └── PostCard (repeated)
│   │           ├── PostImage
│   │           ├── PostMeta
│   │           └── ActionBar
│   ├── PostDetailPage
│   │   ├── PostDetail
│   │   │   ├── ImageGallery
│   │   │   ├── PostContent
│   │   │   ├── TagList
│   │   │   └── PostActions
│   │   ├── CommentSection
│   │   │   ├── CommentForm
│   │   │   └── CommentList
│   │   │       └── CommentItem (repeated)
│   │   └── RelatedPosts
│   ├── CreatePostPage
│   │   ├── ImageUploader
│   │   ├── FormInput (title, content)
│   │   ├── TagInput
│   │   └── PostPreview
│   └── UserProfilePage
│       ├── ProfileHeader
│       │   ├── Avatar
│       │   └── ProfileStats
│       ├── TabNavigation
│       └── PostGrid
└── Footer (optional)
```

### Component Responsibilities

#### Layout Components
- **Header**: Navigation, search, user actions, global UI
- **Footer**: Links, copyright, social (optional)
- **Layout**: Wraps pages with consistent structure

#### Content Components
- **PostCard**: Displays post preview in grid/feed
- **PostDetail**: Full post view with all content
- **PostGrid**: Grid layout container for post cards
- **ImageGallery**: Multi-image viewer with navigation

#### Form Components
- **ImageUploader**: Drag-drop or click to upload images
- **TagInput**: Add/remove tags with suggestions
- **CommentForm**: Submit new comments
- **FormInput**: Reusable text/textarea input
- **Button**: Reusable button with variants

#### User Components
- **Avatar**: User profile image with fallback
- **UserCard**: Compact user info display
- **ProfileHeader**: Full profile header with stats
- **ProfileStats**: Follower count, posts, etc.
- **UserMenu**: Dropdown menu with user actions

#### Interaction Components
- **ActionBar**: Like, comment, save, share buttons
- **CommentList**: List of comments with nested replies
- **CommentItem**: Single comment with actions
- **LikeButton**: Toggle like with animation
- **SaveButton**: Toggle bookmark with animation

#### Discovery Components
- **TopicFilter**: Filter/navigate by topics
- **TagList**: Display post tags
- **TopicCard**: Visual topic browser
- **SearchBar**: Search input with suggestions
- **TrendingTags**: Popular tags list

#### Utility Components
- **Modal**: Reusable modal dialog
- **Dropdown**: Reusable dropdown menu
- **Skeleton**: Loading placeholders
- **EmptyState**: No content placeholder
- **ErrorBoundary**: Error handling wrapper

---

## 📂 Project Structure

```
project/
├── public/
│   ├── index.html
│   └── images/
│       └── placeholder.jpg
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   └── EmptyState.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   ├── post/
│   │   │   ├── PostCard.tsx
│   │   │   ├── PostDetail.tsx
│   │   │   ├── PostGrid.tsx
│   │   │   ├── ImageGallery.tsx
│   │   │   ├── ActionBar.tsx
│   │   │   └── TagList.tsx
│   │   ├── user/
│   │   │   ├── UserCard.tsx
│   │   │   ├── ProfileHeader.tsx
│   │   │   ├── ProfileStats.tsx
│   │   │   └── UserMenu.tsx
│   │   ├── comment/
│   │   │   ├── CommentForm.tsx
│   │   │   ├── CommentList.tsx
│   │   │   └── CommentItem.tsx
│   │   ├── form/
│   │   │   ├── ImageUploader.tsx
│   │   │   ├── TagInput.tsx
│   │   │   └── FormInput.tsx
│   │   └── discovery/
│   │       ├── TopicFilter.tsx
│   │       ├── SearchBar.tsx
│   │       ├── TopicCard.tsx
│   │       └── TrendingTags.tsx
│   ├── pages/
│   │   ├── FeedPage.tsx
│   │   ├── PostDetailPage.tsx
│   │   ├── CreatePostPage.tsx
│   │   ├── UserProfilePage.tsx
│   │   └── ExplorePage.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── usePosts.ts
│   │   ├── useComments.ts
│   │   ├── useLocalStorage.ts
│   │   └── useInfiniteScroll.ts
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   └── AppContext.tsx
│   ├── data/
│   │   ├── mockUsers.ts
│   │   ├── mockPosts.ts
│   │   └── mockComments.ts
│   ├── types/
│   │   ├── user.ts
│   │   ├── post.ts
│   │   ├── comment.ts
│   │   └── index.ts
│   ├── utils/
│   │   ├── formatDate.ts
│   │   ├── formatNumber.ts
│   │   └── generateId.ts
│   ├── styles/
│   │   ├── globals.css
│   │   └── variables.css
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 🎨 Design Principles

1. **Visual First**: Images are the hero, text supports
2. **Clean & Spacious**: Generous whitespace, no clutter
3. **Mobile First**: Optimize for mobile, enhance for desktop
4. **Consistency**: Reusable components, consistent spacing/colors
5. **Performance**: Lazy loading, optimized images, efficient rendering
6. **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

---

## 🚀 Getting Started

See [README.md](README.md) for installation and development instructions.
