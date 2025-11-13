#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting installation and build process...');

try {
    // Check if pnpm is available
    try {
        execSync('pnpm --version', { stdio: 'ignore' });
        console.log('✅ pnpm is available, using pnpm...');
        
        console.log('📦 Installing dependencies with pnpm...');
        execSync('pnpm install', { stdio: 'inherit' });
        
        console.log('🏗️ Building project with pnpm...');
        execSync('pnpm run build', { stdio: 'inherit' });
        
    } catch (error) {
        console.log('⚠️ pnpm not available, trying to enable corepack...');
        
        try {
            execSync('corepack enable', { stdio: 'inherit' });
            console.log('✅ Corepack enabled, trying pnpm again...');
            
            execSync('pnpm install', { stdio: 'inherit' });
            execSync('pnpm run build', { stdio: 'inherit' });
            
        } catch (corepackError) {
            console.log('⚠️ Corepack approach failed, falling back to npm...');
            
            // Remove pnpm-lock.yaml to avoid conflicts
            const lockFile = path.join(__dirname, 'pnpm-lock.yaml');
            if (fs.existsSync(lockFile)) {
                console.log('🗑️ Removing pnpm-lock.yaml to avoid conflicts...');
                fs.unlinkSync(lockFile);
            }
            
            console.log('📦 Installing dependencies with npm...');
            execSync('npm install', { stdio: 'inherit' });
            
            console.log('🏗️ Building project with npm...');
            execSync('npm run build', { stdio: 'inherit' });
        }
    }
    
    console.log('✅ Installation and build completed successfully!');
    console.log('🎉 Your React application is ready!');
    
} catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
}