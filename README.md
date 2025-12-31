# Life-Sharing Content Platform

A modern, visual-first platform for sharing real-life experiences, from daily routines and travel notes to food exploration and personal growth stories.

## 🚀 Features

- **User System**: Sign up, login, and customizable profiles
- **Content Creation**: Create posts with text and multiple images
- **Interactive Feed**: Card-style grid layout with infinite scroll
- **Social Features**: Like, comment, save, and share posts
- **Discovery**: Browse by topics, search, and explore trending content
- **Responsive Design**: Mobile-first, works seamlessly on all devices

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: React Context + Hooks

## 📦 Installation

1. Clone the repository
```bash
git clone <repository-url>
cd project
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── common/      # Buttons, inputs, avatars
│   ├── layout/      # Header, footer, layout
│   ├── post/        # Post-related components
│   ├── user/        # User-related components
│   ├── comment/     # Comment components
│   ├── form/        # Form components
│   └── discovery/   # Discovery/search components
├── pages/           # Page components
├── hooks/           # Custom React hooks
├── context/         # React context providers
├── data/            # Mock data
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
├── styles/          # Global styles
├── App.tsx          # Root component
└── main.tsx         # Entry point
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design Principles

- **Visual First**: Images are the hero element
- **Clean & Modern**: Generous whitespace, no clutter
- **Mobile First**: Optimized for mobile, enhanced for desktop
- **Authentic**: Real experiences, not curated perfection

## 📄 Documentation

For detailed product information, see [PRODUCT_OVERVIEW.md](PRODUCT_OVERVIEW.md)

## 🔑 Default Test User

For testing, you can use any of the mock users in the system. The platform includes pre-populated mock data with various users, posts, and comments.

## 🤝 Contributing

This is an MVP demonstration project. Feel free to extend it with additional features!

## 📜 License

MIT
