
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// If deploying to https://<username>.github.io/<repo-name>/, set base: '/<repo-name>/'
// For custom domains or root user pages (https://<username>.github.io/), keep base: './' or '/'
export default defineConfig({
  plugins: [react()],
  base: './',
});
