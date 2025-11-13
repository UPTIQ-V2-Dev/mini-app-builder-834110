#!/bin/bash

echo "Setting up the React application..."

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "pnpm not found. Installing pnpm..."
    
    # Try to install pnpm using npm
    if command -v npm &> /dev/null; then
        echo "Installing pnpm using npm..."
        npm install -g pnpm
    elif command -v yarn &> /dev/null; then
        echo "Installing pnpm using yarn..."
        yarn global add pnpm
    else
        echo "Neither npm nor yarn found. Installing pnpm using curl..."
        curl -fsSL https://get.pnpm.io/install.sh | sh -
        
        # Source the shell profile to make pnpm available
        export PNPM_HOME="$HOME/.local/share/pnpm"
        export PATH="$PNPM_HOME:$PATH"
        source ~/.bashrc 2>/dev/null || source ~/.zshrc 2>/dev/null || true
    fi
fi

# Verify pnpm is now available
if command -v pnpm &> /dev/null; then
    echo "pnpm is now available. Installing project dependencies..."
    pnpm install
    
    echo "Building the project..."
    pnpm run build
    
    echo "✅ Setup complete! You can now run:"
    echo "  pnpm run dev    # Start development server"
    echo "  pnpm run build  # Build for production"
    echo "  pnpm run preview # Preview production build"
else
    echo "❌ Failed to install pnpm. Please install it manually:"
    echo "  npm install -g pnpm"
    echo "  or visit: https://pnpm.io/installation"
    exit 1
fi