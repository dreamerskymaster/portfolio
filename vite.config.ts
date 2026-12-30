import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    target: 'esnext',
    minify: 'oxc',
    reportCompressedSize: false,
    chunkSizeWarningLimit: 3000,
    sourcemap: false,
    rollupOptions: {
      output: {
        // Only the always-needed runtime is pinned into named chunks. There is
        // deliberately no catch-all: everything else (three.js, the markdown
        // pipeline, icons) is split by importer, so it loads only on the pages
        // that use it instead of being modulepreloaded on every route.
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom|react-helmet-async)\//.test(id)) return 'vendor';
          if (/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(id)) return 'animations';
          if (/node_modules\/three\//.test(id)) return 'three';
          // One small icon chunk instead of dozens of sub-kilobyte requests.
          if (/node_modules\/lucide-react\//.test(id)) return 'icons';
        },
      },
      // Cache settings should be handled by Rolldown automatically or via specific cache plugins if needed
    },
    // Speed up build by avoiding some disk writes if possible
    emptyOutDir: true,
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'framer-motion',
      'lucide-react',
      'react-vertical-timeline-component',
      'unified',
      'remark-parse',
      'remark-gfm',
      'remark-rehype',
      'rehype-slug',
      'rehype-stringify',
      '@vercel/analytics/react'
    ],
  },
  // Development server configuration
  server: {
    port: 5173,
    open: true,
    watch: {
      usePolling: true,
      interval: 100,
    },
  },
  // Preview server configuration
  preview: {
    port: 4173,
    open: true,
  },
});