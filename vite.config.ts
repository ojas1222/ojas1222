import { defineConfig } from 'vite';

// Formats the current build date as "Dec 2026"
const buildDate = new Date().toLocaleDateString('en-US', {
  month: 'short',
  year: 'numeric',
});

export default defineConfig({
  base: '/ojas1222/',
  define: {
    __LAST_UPDATED__: JSON.stringify(buildDate),
  },
});