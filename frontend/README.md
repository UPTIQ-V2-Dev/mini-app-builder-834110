# Small React App

A complete React application built with React 19, TypeScript, Vite, shadcn/ui, and Tailwind CSS.

## 🚀 Quick Start

### Option 1: Automatic Setup (Recommended)
```bash
# Make setup script executable and run it
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Setup with pnpm
```bash
# Install pnpm if not already installed
npm install -g pnpm

# Install dependencies
pnpm install

# Start development server
pnpm run dev
```

### Option 3: Use npm instead of pnpm
```bash
# Install dependencies with npm
npm run install-with-npm

# Start development server
npm run dev
```

### Option 4: Use yarn
```bash
# Remove pnpm-lock.yaml first
rm pnpm-lock.yaml

# Install with yarn
yarn install

# Start development server
yarn dev
```

## 🔧 Fixing the "spawn pnpm ENOENT" Error

This error occurs when `pnpm` is not installed on your system. Here are the solutions:

### Solution 1: Install pnpm globally
```bash
npm install -g pnpm
```

### Solution 2: Use npx to run pnpm without installing
```bash
npx pnpm install
npx pnpm run dev
```

### Solution 3: Switch to npm
```bash
# Delete pnpm-lock.yaml
rm pnpm-lock.yaml

# Use npm instead
npm install
npm run dev
```

## 📱 Features

✅ **Authentication System**
- Login and registration forms
- Protected routes with role-based access
- JWT token management with refresh tokens

✅ **Dashboard**
- User statistics and account information
- Quick action buttons for common tasks
- Role-based feature visibility

✅ **User Management** (Admin Only)
- Complete user table with search and filters
- Individual user profile pages
- User CRUD operations

✅ **Settings Page**
- Profile information management
- Password change functionality
- Theme and notification preferences

✅ **Error Handling**
- Custom 404 page
- Global error boundary
- Loading states and error messages

## 🛠 Technology Stack

- **React 19** - Latest React with concurrent features
- **TypeScript** - Full type safety
- **Vite** - Fast build tool and dev server
- **shadcn/ui** - Modern component library
- **Tailwind CSS v4** - Utility-first CSS framework
- **React Router v7** - Client-side routing
- **TanStack Query** - Server state management
- **Axios** - HTTP client
- **Zod** - Schema validation

## 📄 Available Scripts

```bash
# Development
pnpm run dev          # Start development server
npm run dev           # Alternative with npm

# Building
pnpm run build        # Build for production
npm run build         # Alternative with npm

# Preview
pnpm run preview      # Preview production build
npm run preview       # Alternative with npm

# Code Quality
pnpm run eslint       # Run ESLint with auto-fix
pnpm run prettier     # Format code with Prettier

# Testing
pnpm run test         # Run tests
pnpm run test:ui      # Run tests with UI
pnpm run test:coverage # Run tests with coverage

# Setup
pnpm run setup        # Run automatic setup script
npm run install-with-npm # Install with npm instead of pnpm
```

## 🚦 Getting Started

1. **Install dependencies** using one of the methods above
2. **Start the development server**: `pnpm run dev` or `npm run dev`
3. **Open your browser** to `http://localhost:5173`
4. **Register a new account** or use mock data for testing

## 🔐 Default Users (Mock Data)

When `VITE_USE_MOCK_DATA=true` (default for development):

- **Regular User**: `user@example.com` / `password123`
- **Admin User**: `admin@example.com` / `password123`

## 🌐 Environment Variables

Create a `.env` file in the root directory:

```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api
VITE_USE_MOCK_DATA=true

# Optional: Custom configurations
VITE_APP_NAME="Small React App"
```

## 🏗 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── auth/        # Authentication components
│   ├── common/      # Common components
│   └── ui/          # shadcn/ui components
├── hooks/           # Custom React hooks
├── lib/             # Utility libraries
├── pages/           # Page components
├── providers/       # Context providers
├── services/        # API services
├── styles/          # Global styles
├── types/           # TypeScript type definitions
└── data/            # Mock data
```

## 🎨 Customization

### Theme
- Light/dark mode support built-in
- Customize colors in `src/styles/index.css`
- Theme switching in Settings page

### Components
- All components use shadcn/ui design system
- Easily customizable with Tailwind CSS
- Consistent spacing and typography

## 🐛 Troubleshooting

### Common Issues

1. **"spawn pnpm ENOENT"**: pnpm is not installed
   - Solution: Install pnpm globally or use npm

2. **"Module not found"**: Dependencies not installed
   - Solution: Run `pnpm install` or `npm install`

3. **Build errors**: TypeScript or ESLint errors
   - Solution: Run `pnpm run eslint` to fix code issues

4. **Port already in use**: Development server won't start
   - Solution: Kill process on port 5173 or use different port

### Getting Help

1. Check the browser console for errors
2. Ensure all dependencies are installed
3. Verify Node.js version (16+ recommended)
4. Clear browser cache if needed

## 📝 License

This project is open source and available under the [MIT License](LICENSE).