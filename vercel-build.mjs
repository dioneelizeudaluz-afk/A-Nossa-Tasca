import { execSync } from 'child_process';

try {
  execSync('npx vite build', { stdio: 'inherit' });
} catch (error) {
  process.exit(1);
}

process.exit(0);