import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the build can be dropped on any static host or opened from a kiosk file server.
export default defineConfig({ base: './', plugins: [react()] });
