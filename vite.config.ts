import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Strips legacy .woff and .ttf @font-face fallbacks from KaTeX CSS so only .woff2
 * assets are emitted (target is es2020; all supported browsers handle woff2).
 */
function stripLegacyKatexFonts(): Plugin {
  return {
    name: 'strip-legacy-katex-fonts',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('katex') || !id.endsWith('.css')) return null;
      const cleaned = code.replace(
        /src:\s*url\([^)]+\.woff2\)\s*format\(["']woff2["']\)\s*,\s*url\([^)]+\.woff\)\s*format\(["']woff["']\)\s*,\s*url\([^)]+\.ttf\)\s*format\(["']truetype["']\)/g,
        (match) => {
          const woff2 = match.match(/url\([^)]+\.woff2\)\s*format\(["']woff2["']\)/);
          return woff2 ? `src:${woff2[0]}` : match;
        }
      );
      return cleaned === code ? null : { code: cleaned, map: null };
    },
  };
}

export default defineConfig({
  plugins: [stripLegacyKatexFonts(), react(), tailwindcss()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/katex') || id.includes('node_modules\\katex')) {
            return 'katex';
          }
          if (
            id.includes('node_modules/recharts') ||
            id.includes('node_modules\\recharts') ||
            id.includes('node_modules/d3-') ||
            id.includes('node_modules\\d3-')
          ) {
            return 'recharts';
          }
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) {
            return 'react';
          }
        },
      },
    },
  },
});
