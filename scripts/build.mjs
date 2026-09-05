import { execSync } from 'child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, rmSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);

execSync('tsc', { stdio: 'inherit' });

const clientDir = join(root, 'dist', 'client');
rmSync(clientDir, { recursive: true, force: true });
cpSync(join(root, 'src', 'client'), clientDir, { recursive: true });

const socketIo = join(root, 'node_modules', 'socket.io', 'client-dist');
copyFileSync(
  join(socketIo, 'socket.io.min.js'),
  join(clientDir, 'vendor-socket.io.min.js'),
);
copyFileSync(
  join(socketIo, 'socket.io.min.js.map'),
  join(clientDir, 'vendor-socket.io.min.js.map'),
);

console.log('[build] Server and client assets ready');
