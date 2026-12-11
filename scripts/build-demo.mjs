// Builds demo/vietnam-becoming-2030-demo.html: the whole experience in one offline file.
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync } from 'node:fs';

execSync('npx vite build --mode single', { stdio: 'inherit' });
const media = {};
for (const f of readdirSync('public/media')) {
  if (f.endsWith('.jpg')) media[f.replace(/\.jpg$/, '')] = 'data:image/jpeg;base64,' + readFileSync(`public/media/${f}`).toString('base64');
}
let html = readFileSync('demo-build/index.html', 'utf8');
html = html.replace('<head>', () => `<head>\n<script>window.__MEDIA=${JSON.stringify(media)}</script>`);
mkdirSync('demo', { recursive: true });
writeFileSync('demo/vietnam-becoming-2030-demo.html', html);
rmSync('demo-build', { recursive: true, force: true });
console.log(`demo/vietnam-becoming-2030-demo.html  ${(html.length / 1e6).toFixed(1)} MB`);
