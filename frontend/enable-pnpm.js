const { execSync } = require('child_process');

console.log('Attempting to enable pnpm...');

try {
    // Try to enable corepack
    execSync('corepack enable', { stdio: 'inherit' });
    console.log('✅ Corepack enabled successfully');
    
    // Verify pnpm is now available
    const version = execSync('pnpm --version', { encoding: 'utf8' });
    console.log(`✅ pnpm version ${version.trim()} is now available`);
    
} catch (error) {
    console.log('⚠️ Failed to enable pnpm via corepack:', error.message);
    console.log('💡 Please run: npm install -g pnpm');
    console.log('💡 Or use: npm run install-with-npm');
}