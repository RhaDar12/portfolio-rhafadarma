import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        { src: 'assets/clouds', dest: 'assets' },
        { src: 'assets/dive', dest: 'assets' },
        { src: 'assets/dive-m', dest: 'assets' },
        { src: 'assets/tech', dest: 'assets' },
        { src: 'assets/social', dest: 'assets' },
        { src: 'assets/Armor.png', dest: 'assets' },
        { src: 'assets/ArmorMuka.png', dest: 'assets' }
      ]
    })
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'build',
    chunkSizeWarningLimit: 700
  }
});
