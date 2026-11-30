# BookReels 📚🎬

**BookReels** is a premium mobile application designed to transform the way users discover, read, and engage with books. Combining the immersive experience of short-form social media with the depth of literature, BookReels offers a unique "reel-style" book discovery and reading interface.

---

## ✨ Key Features

- **📖 Reel-Style Reading**: Experience books in a modern, vertical scroll format optimized for mobile engagement.
- **🔍 Discover Feed**: Explore new titles through a curated discovery engine.
- **📚 Digital Library**: Manage your collection of books and track your reading progress.
- **📝 Social Interactions**: View and participate in discussions with a dedicated comments system.
- **🔖 Personal Notes & Bookmarks**: Save your favorite passages and jot down thoughts as you read.
- **🧠 Interactive Quizzes**: Test your knowledge of the books you've read with built-in quizzes and track your results.
- **👤 Personalized Profile**: Showcase your reading habits and library.

## 🛠 Tech Stack

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Navigation**: [React Navigation](https://reactnavigation.org/) (Stack & Bottom Tabs)
- **Icons**: [Expo Vector Icons](https://docs.expo.dev/guides/icons/)
- **Styling**: Custom theme system with modular components
- **Environment**: JavaScript (ES6+)

## 📂 Project Structure

```text
BR/
├── assets/             # Images, fonts, and static assets
├── src/
│   ├── components/     # Reusable UI components (BookCard, CustomButton, etc.)
│   ├── constants/      # App-wide constants and theme definitions
│   ├── navigation/     # Navigation configurations (Root & Tab Navigators)
│   └── screens/        # Main application screens
├── App.js              # Entry point
└── app.json            # Expo configuration
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or newer)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/client) app on your mobile device (to test on physical hardware)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd BR
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npx expo start
   ```

4. Open the app:
   - Scan the QR code with **Expo Go** (Android/iOS).
   - Press `i` for iOS simulator.
   - Press `a` for Android emulator.
   - Press `w` for Web.

## 🎨 Design Philosophy

BookReels features a **"Dark Mode First"** aesthetic, utilizing a premium color palette (Red, Slate, and Dark Greys) to provide a high-end, cinematic feel. The typography is carefully chosen to balance legibility for long-form reading with modern display styles for UI elements.

- **Primary Color**: `#EA2831` (Vibrant Red)
- **Background**: `#121212` (Deep Charcoal)
- **Typography**: Plus Jakarta Sans, Lora, and Public Sans.

---

## 📄 License

This project is private and for demonstration purposes.
