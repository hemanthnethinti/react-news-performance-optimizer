import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: 'stats.html',
      template: 'treemap',
      gzipSize: true,
      brotliSize: true,
      open: false
    })
  ],
  server: {
    host: '0.0.0.0',
    port: Number(process.env.PORT || 3000)
  },
  preview: {
    host: '0.0.0.0',
    port: Number(process.env.PORT || 3000)
  }
});
