import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // The demo renders the library straight from ../src, whose imports
    // resolve against the library's own node_modules. Deduping makes both
    // sides share the demo app's single copy of React.
    dedupe: ['react', 'react-dom'],
  },
});
