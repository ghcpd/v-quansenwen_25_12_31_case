# 🚀 Quick Start Guide

Get your Life-Sharing Platform up and running in 5 minutes!

## Prerequisites

- Node.js 16+ installed ([Download here](https://nodejs.org/))
- A code editor (VS Code recommended)
- Terminal/Command Prompt

## Installation Steps

### 1. Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages (~2-3 minutes).

### 2. Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 3. Open in Browser

Navigate to `http://localhost:5173` in your browser.

🎉 **That's it!** The app should now be running.

---

## 🎯 What You'll See

### Home Page (Feed)
- Grid of 12 sample posts
- Topic filter bar at the top
- Search functionality
- Click any post to view details

### Test Features

1. **Browse Posts**
   - Click topic filters (Travel, Food, etc.)
   - Scroll through the feed
   - Click "Load More" to see more posts

2. **View Post Details**
   - Click any post card
   - Navigate through multiple images
   - Read full content
   - View comments

3. **Create Post**
   - Click the "Create" button in header
   - Add image URLs (use Unsplash examples)
   - Fill in title, content, and tags
   - Click "Publish Post"

4. **View Profiles**
   - Click on any user's avatar
   - View their profile and posts
   - See profile stats

5. **Interact**
   - Like posts and comments
   - Add comments
   - Reply to comments
   - Save posts

---

## 📝 Sample Image URLs for Testing

When creating posts, use these Unsplash URLs:

```
https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800
https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800
https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=800
https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800
```

---

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🔍 Project Structure at a Glance

```
project/
├── src/
│   ├── components/     # UI components
│   ├── pages/          # Page components
│   ├── data/           # Mock data
│   ├── types/          # TypeScript types
│   ├── utils/          # Helper functions
│   └── styles/         # Global CSS
├── public/             # Static assets
├── index.html          # HTML entry
└── package.json        # Dependencies
```

---

## 🎨 Key Features

✅ User profiles with avatars and stats  
✅ Create posts with multiple images  
✅ Comment and reply system  
✅ Like and save functionality  
✅ Search and filter by tags  
✅ Responsive mobile-first design  
✅ Clean, modern UI  
✅ Full TypeScript support  

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill -9
```

### Installation Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
- Restart VS Code
- Run `npm install` again
- Check that you're using Node 16+

---

## 📚 Next Steps

1. **Explore the code**: Start with `src/App.tsx`
2. **Read documentation**: Check `PRODUCT_OVERVIEW.md` and `IMPLEMENTATION_GUIDE.md`
3. **Customize**: Modify colors in `tailwind.config.js`
4. **Extend**: Add new features using existing patterns

---

## 💡 Tips

- **Hot Reload**: Changes auto-refresh in browser
- **TypeScript**: VS Code shows type errors inline
- **Tailwind**: Use IntelliSense for class suggestions
- **Components**: All components are in `src/components/`
- **Mock Data**: Modify in `src/data/` files

---

## 🎓 Learning Path

1. **Day 1**: Explore the UI and features
2. **Day 2**: Read the component code
3. **Day 3**: Modify existing components
4. **Day 4**: Add a new feature
5. **Day 5**: Connect to a real API

---

## ✨ Demo Users

The app comes with 6 pre-populated users:
- Emma Wilson (@emma_explores) - Travel enthusiast
- Alex Chen (@alex_codes) - Software engineer
- Sarah Mitchell (@sarah_wellness) - Wellness coach
- Marcus Johnson (@marcus_foodie) - Home chef
- Lily Park (@lily_studies) - Medical student
- David Martinez (@david_designs) - UI/UX Designer

---

## 🚀 Ready to Build?

You now have a fully functional Life-Sharing Platform!

**Happy Coding!** 🎉

For detailed documentation, see:
- [PRODUCT_OVERVIEW.md](PRODUCT_OVERVIEW.md) - Product details
- [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) - Technical guide
- [README.md](README.md) - Project overview
