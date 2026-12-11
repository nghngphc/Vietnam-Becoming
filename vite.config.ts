import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// base './' so the build can be dropped on any static host or opened from a kiosk file server.
// `--mode single` (npm run demo) inlines JS, CSS and fonts into one HTML file; scripts/build-demo.mjs
// then embeds the photos so the file works offline, straight from disk.
export default defineConfig(({ mode }) =>
  mode === 'single'
    ? { base: './', publicDir: false, plugins: [react(), viteSingleFile()], build: { outDir: 'demo-build', assetsInlineLimit: 100_000_000 } }
    : { base: './', plugins: [react()] },
);
