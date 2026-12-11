// Web build of the app (react-native-web) for Vercel / any static host.
// The Android app does not use this file.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import path from 'path';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

export default defineConfig({
  root: here,
  base: '/',
  plugins: [react()],
  define: {
    __DEV__: 'false',
    'process.env.NODE_ENV': JSON.stringify('production'),
    global: 'window',
  },
  resolve: {
    alias: [
      // Swap react-native for react-native-web (+ an in-page Alert dialog).
      { find: /^react-native$/, replacement: path.join(here, 'rn-shim.tsx') },
    ],
    dedupe: ['react', 'react-dom'],
    extensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.js', '.jsx', '.mjs', '.json'],
  },
  optimizeDeps: {
    esbuildOptions: {
      resolveExtensions: ['.web.js', '.js', '.ts', '.tsx'],
      loader: { '.js': 'jsx' },
    },
  },
  build: { outDir: path.join(root, 'web-dist'), emptyOutDir: true },
  server: { fs: { allow: [root] } },
});
