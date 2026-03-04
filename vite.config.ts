import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { cloudflare } from '@cloudflare/vite-plugin';
import path from 'node:path';

export default defineConfig({
  plugins: [react(), cloudflare()],
  resolve: {
    dedupe: ['react', 'react-dom', '@tanstack/react-query', '@tanstack/query-core'],
    alias: {
      'wagmi/connectors': path.resolve(__dirname, 'src/shims/wagmiConnectorsCompat.js'),
      'wagmi/dist/esm/exports/connectors.js': path.resolve(
        __dirname,
        'src/shims/wagmiConnectorsCompat.js'
      )
    }
  },
  server: {
    host: 'localhost',
    port: 4444
  },
  preview: {
    host: 'localhost',
    port: 4444
  }
});
