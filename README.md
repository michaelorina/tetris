# 🎮 Tetris Game - AI Hackathon Challenge Week 3

A stunning, full-screen Tetris game built with Next.js 14, TypeScript, and modern web technologies. This project showcases advanced React patterns, beautiful UI design, and immersive gameplay for the AI Hackathon Challenge Week 3.

[![Next.js](https://img.shields.io/badge/Next.js-14.0.4-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.0-38B2AC)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.16.16-0055FF)](https://www.framer.com/motion/)

## ✨ Features

### 🎮 **Immersive Gameplay**
- **Full-screen experience** - Utilizes entire viewport for maximum immersion
- **Complete Tetris mechanics** - All classic features implemented
- **7 piece types** (I, O, T, S, Z, J, L) with authentic behavior
- **Smart line clearing** with score calculation and level progression
- **Smooth piece movement** and rotation with collision detection

### 🎨 **Beautiful Design**
- **Dark theme** with gradient backgrounds
- **Glassmorphism effects** throughout the UI
- **Neon-colored pieces** with glowing effects
- **Responsive design** - Perfect on mobile, tablet, and desktop
- **Animated floating pieces** in the background

### ⚡ **Modern Technology**
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for smooth animations
- **Shadcn/UI** components
- **Custom React hooks** for game logic

### 📱 **Mobile Optimized**
- **Touch-friendly controls** and interface
- **Responsive grid layouts**
- **Mobile-specific quick start panel**
- **Optimized performance** on all devices

## Controls

- **Arrow Keys**: Move pieces left/right/down
- **Up Arrow**: Rotate piece
- **Spacebar**: Drop piece instantly
- **P**: Pause/Resume game
- **R**: Reset game

## Getting Started

### Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Production Build

1. Build the project:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build Output

The build creates an optimized production build in the `.next` folder with:
- Static page generation
- Code splitting
- Image optimization
- CSS optimization
- JavaScript minification

## Technology Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for smooth transitions
- **Custom Hooks** - Clean separation of game logic

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main game page
├── components/
│   ├── GameBoard.tsx        # Main game board component
│   ├── GameControls.tsx     # Control buttons and instructions
│   ├── GameInfo.tsx         # Score, level, and lines display
│   ├── GameOverModal.tsx    # Game over screen
│   └── NextPiece.tsx        # Next piece preview
├── hooks/
│   └── useTetris.ts         # Main game logic hook
├── types/
│   └── tetris.ts            # TypeScript type definitions
└── tailwind.config.js       # Tailwind CSS configuration
```

## Game Logic

The game logic is implemented in the `useTetris` hook, which manages:
- Game state (board, current piece, score, etc.)
- Piece movement and rotation
- Line clearing and scoring
- Game loop with requestAnimationFrame
- Keyboard event handling

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/michaelorina/tetris.git
cd tetris

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Production Build
```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🎯 Game Features

### Core Mechanics
- **Piece Movement**: Arrow keys for left/right/down movement
- **Piece Rotation**: Up arrow to rotate pieces
- **Instant Drop**: Spacebar for quick piece placement
- **Pause/Resume**: P key to pause the game
- **Reset**: R key to restart the game

### Scoring System
- **Line Clearing**: 100 points per line × level
- **Level Progression**: Every 10 lines cleared
- **Speed Increase**: Faster drop rate with each level
- **High Score**: Persistent score tracking

## 🏗️ Architecture

### Component Structure
```
app/
├── globals.css          # Global styles & Tailwind config
├── layout.tsx           # Root layout with metadata
├── page.tsx             # Main game page with landing
└── favicon.svg          # Custom Tetris-themed favicon

components/
├── ui/                  # Shadcn/UI components
│   ├── button.tsx       # Custom button variants
│   └── card.tsx         # Glassmorphism cards
├── GameBoard.tsx        # Main game board
├── GameControls.tsx     # Control buttons & instructions
├── GameInfo.tsx         # Score, level, lines display
├── GameOverModal.tsx    # Game over screen
└── NextPiece.tsx        # Next piece preview

hooks/
└── useTetris.ts         # Core game logic hook

types/
└── tetris.ts            # TypeScript definitions
```

### Game Logic
The `useTetris` hook manages:
- **Game State**: Board, current piece, score, level
- **Piece Movement**: Collision detection and validation
- **Line Clearing**: Detection and removal of completed lines
- **Game Loop**: 60fps animation loop with requestAnimationFrame
- **Keyboard Events**: Responsive control handling

## 🎨 Design Philosophy

### Personal Story
This Tetris game represents more than just a coding challenge. Growing up, Tetris was a digital puzzle that taught valuable life lessons about organization, patience, and the satisfaction of completing tasks. The game's simple yet profound mechanics created a meditative experience where time seemed to stand still, and each falling block was a lesson in strategy and focus.

### UI/UX Principles
- **Immersive Experience**: Full-screen gameplay for maximum engagement
- **Visual Hierarchy**: Clear information architecture
- **Responsive Design**: Seamless experience across all devices
- **Accessibility**: Keyboard controls and clear visual feedback
- **Performance**: Optimized animations and smooth 60fps gameplay

## 📊 Performance

### Build Metrics
- **Bundle Size**: 128 kB (First Load JS)
- **Build Time**: ~3-5 seconds
- **Static Pages**: 5 pages generated
- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices)

### Optimization Features
- ✅ Static page generation
- ✅ Code splitting
- ✅ Image optimization
- ✅ CSS optimization
- ✅ JavaScript minification
- ✅ Tree shaking
- ✅ Bundle analysis

## 🛠️ Development

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript 5.0
- **Styling**: Tailwind CSS 3.3.0
- **Animations**: Framer Motion 10.16.16
- **UI Components**: Shadcn/UI
- **State Management**: Custom React hooks
- **Build Tool**: Webpack (Next.js)

### Development Patterns
- **Custom Hooks**: Clean separation of game logic
- **TypeScript**: Full type safety throughout
- **Component Composition**: Reusable UI components
- **Responsive Design**: Mobile-first approach
- **Performance**: Optimized animations and rendering

## 🚀 Deployment

### Supported Platforms
- **Vercel** (Recommended)
- **Netlify**
- **Docker**
- **Static Export**
- **Any Node.js hosting**

### Environment Variables
No environment variables required for basic functionality.

## 🤝 Contributing

This project was created for the AI Hackathon Challenge Week 3. Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Share your high scores!

## 📄 License

This project is created for the AI Hackathon Challenge Week 3.

---

**Built with ❤️ for the AI Hackathon Challenge Week 3**

*Experience the magic of Tetris on a grand scale!* 🎮✨
