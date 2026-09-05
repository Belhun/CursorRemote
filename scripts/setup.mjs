import { copyFileSync, existsSync, mkdirSync } from 'fs';
import { execSync } from 'child_process';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);

const nodeMajor = Number.parseInt(process.versions.node.split('.')[0], 10);
if (nodeMajor < 20) {
  console.error(`Error: Node.js 20+ is required (found ${process.version})`);
  process.exit(1);
}

console.log('==> CursorRemote setup');
console.log();
console.log('==> Installing dependencies');
execSync('npm install', { stdio: 'inherit' });

console.log('==> Creating data directories');
mkdirSync(join(root, 'data'), { recursive: true });
mkdirSync(join(root, 'temp'), { recursive: true });

const envPath = join(root, '.env');
if (!existsSync(envPath)) {
  console.log('==> Creating .env from .env.example');
  copyFileSync(join(root, '.env.example'), envPath);
} else {
  console.log('==> .env already exists (skipped)');
}

console.log();
console.log('Setup complete.');
console.log();
console.log('Next steps:');
console.log('  1. Launch Cursor with CDP enabled:');
console.log('       cursor --remote-debugging-port=9222');
console.log('  2. Start the relay server:');
console.log('       npm run dev');
console.log('  3. Open the web client:');
console.log('       http://localhost:3000');
console.log();
console.log('Optional — build and install the VS Code extension:');
console.log('       npm run build:ext');
console.log('       cursor --install-extension releases/cursor-remote-*.vsix');
