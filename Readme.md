# 🔍 GitHub Repository Search & Bookmark Manager

A modern, high-performance React application for searching and bookmarking GitHub repositories. Built with TypeScript, featuring real-time search, persistent storage, and an elegant glassmorphic UI inspired by Vercel and Linear.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://your-demo-url.vercel.app)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2-61dafb)](https://reactjs.org/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## ✨ Features

### Core Functionality
- **⚡ Real-time Search** - Debounced search (300ms) with GitHub's public API
- **⭐ Smart Bookmarking** - Persistent localStorage with full repository data
- **🔍 Advanced Filtering** - Filter bookmarks by name, language, or description
- **📊 Dynamic Statistics** - Context-aware bookmark counts
- **🎨 Modern UI** - Glassmorphism with smooth animations and transitions
- **♿ Accessible** - ARIA labels and keyboard navigation support
- **📱 Responsive** - Mobile-first design that works on all devices

### Technical Highlights
- **Zero Dependencies** - No external state management libraries
- **Performance Optimized** - React.memo, useCallback, useMemo throughout
- **Type Safe** - Full TypeScript coverage with strict mode
- **Error Handling** - Graceful error states and fallbacks
- **Clean Architecture** - Custom hooks for separation of concerns

##  Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn/pnpm installed
- Modern browser with ES2020 support

### Installation & Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/github-repo-search.git
cd github-repo-search

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173 in your browser