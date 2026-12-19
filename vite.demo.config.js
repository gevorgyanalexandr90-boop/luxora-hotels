import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Builds ONE self-contained HTML file (demo/LUXORA-Hotels.html) that opens with a double-click,
// no server or npm needed. Uses hash routing (#/search) so it works from file://.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  define: { 'import.meta.env.VITE_ROUTER': JSON.stringify('hash') },
  base: './',
  build: { outDir: 'demo', emptyOutDir: true },
});
