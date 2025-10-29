import path from "path"
import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    preact(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    lib: {
      entry: './src/widget.ts',
      name: 'NaijaTaxWidget',
      fileName: 'widget',
      formats: ['umd', 'es'],
    },
    rollupOptions: {
      output: {
        globals: {
          preact: 'Preact',
        },
      },
    },
  },
});
