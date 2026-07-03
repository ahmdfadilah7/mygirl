import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 8000,
  },
  resolve: {
    alias: {
      '@images': fileURLToPath(new URL('./images', import.meta.url)),
      '@music': fileURLToPath(new URL('./music', import.meta.url)),
    },
  },
  assetsInclude: ['**/*.mp4', '**/*.mp3'],
})
