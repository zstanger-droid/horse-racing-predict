#!/usr/bin/env node

const chalk = {
  green: (text) => `\x1b[32m${text}\x1b[0m`,
  yellow: (text) => `\x1b[33m${text}\x1b[0m`,
  blue: (text) => `\x1b[34m${text}\x1b[0m`,
  bold: (text) => `\x1b[1m${text}\x1b[0m`,
  cyan: (text) => `\x1b[36m${text}\x1b[0m`
};

console.log('\n');
console.log(chalk.bold('┌─────────────────────────────────────────────────────────┐'));
console.log(chalk.bold('│  🏇  Horse Racing AI Predictor - Startup Instructions  │'));
console.log(chalk.bold('└─────────────────────────────────────────────────────────┘'));
console.log('\n');

console.log(chalk.yellow('⚠️  IMPORTANT: Before using the app, start the proxy server!'));
console.log('\n');

console.log(chalk.bold('Step 1:'), 'Open a', chalk.cyan('NEW terminal window'));
console.log(chalk.bold('Step 2:'), 'Run this command:');
console.log('\n');
console.log('        ' + chalk.green(chalk.bold('node proxy-server.js')));
console.log('\n');
console.log(chalk.bold('Step 3:'), 'Keep that terminal open while using the app');
console.log('\n');

console.log(chalk.blue('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
console.log('\n');

console.log(chalk.bold('What to expect:'));
console.log('  • Proxy starts on http://localhost:3001');
console.log('  • You\'ll see: "🚀 Racing API Proxy Server"');
console.log('  • The app will auto-detect the running proxy');
console.log('\n');

console.log(chalk.blue('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
console.log('\n');

console.log(chalk.bold('Once running:'));
console.log('  1. Go to the "API Test" tab');
console.log('  2. Click "Run API Connection Tests"');
console.log('  3. All tests should pass ✓');
console.log('\n');

console.log(chalk.blue('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
console.log('\n');

console.log('📖 Help & Documentation:');
console.log('  • START_HERE.md - Quick reference guide');
console.log('  • README.md - Full documentation');
console.log('  • PROXY_SETUP.md - Detailed troubleshooting');
console.log('\n');

console.log(chalk.green('✨ Happy Racing! 🏇'));
console.log('\n');
