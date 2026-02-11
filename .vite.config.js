// Vite configuration to work around Windows file locking issues
import { defineConfig } from 'vite';

export default defineConfig({
  cacheDir: 'node_modules/.vite',
  server: {
    watch: {
      usePolling: true,
      interval: 2000
    }
  },
  optimizeDeps: {
    force: false
  }
});
