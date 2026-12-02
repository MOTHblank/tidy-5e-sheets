import react from '@vitejs/plugin-react';
import crypto from 'node:crypto';
import path from 'node:path';
import { type PluginOption, defineConfig } from 'vite';

const MIME_TO_EXT: Record<string, string> = {
  'font/woff2': 'woff2',
  'font/woff': 'woff',
  'font/ttf': 'ttf',
  'font/otf': 'otf',
  'image/webp': 'webp',
  'image/png': 'png',
  'image/jpeg': 'jpg',
};

/**
 * Vite library mode forces `assetsInlineLimit` to `Infinity`, which inlines
 * `@font-face` `.woff2`/`.ttf` files as `data:font/...` URIs (blocked by Electron's
 * strict `default-src 'self'` CSP in `projeto_rpg`) and bloats the CSS bundle
 * with megabytes of base64 textures/banners.
 *
 * This post-plugin extracts all inlined font data URIs (always) and binary
 * raster images into real files under `dist-projeto-rpg/assets/` and rewrites
 * their CSS `url(...)` references to `./assets/<file>`.
 */
function externalizeCssAssetsForCspPlugin(): PluginOption {
  const DATA_ASSET_RE =
    /url\((['"]?)data:(font\/(?:woff2|woff|ttf|otf)|image\/(?:webp|png|jpeg));base64,([A-Za-z0-9+/=]+)\1\)/g;

  return {
    name: 'tidy5e-externalize-css-assets-for-csp',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const emitted = new Set<string>();
      for (const item of Object.values(bundle)) {
        if (item.type !== 'asset' || !item.fileName.endsWith('.css')) continue;
        const css =
          typeof item.source === 'string'
            ? item.source
            : Buffer.from(item.source).toString('utf8');
        const nextCss = css.replace(
          DATA_ASSET_RE,
          (_match, _quote, mime: string, b64: string) => {
            const ext = MIME_TO_EXT[mime] ?? 'bin';
            const buf = Buffer.from(b64, 'base64');
            const hash = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
            const prefix = mime.startsWith('font/') ? 'font' : 'img';
            const fileName = `assets/${prefix}-${hash}.${ext}`;
            if (!emitted.has(fileName)) {
              emitted.add(fileName);
              this.emitFile({ type: 'asset', fileName, source: buf });
            }
            return `url(./${fileName})`;
          },
        );
        item.source = nextCss;
      }
    },
  };
}

/**
 * Library build configuration for the `projeto_rpg` React Quadrone adaptation.
 *
 * Produces:
 * - `dist-projeto-rpg/tidy-5e-projeto-rpg.js` (ESM bundle, React externalized)
 * - `dist-projeto-rpg/tidy-5e-projeto-rpg.css` (bundled Quadrone + foundry-bridge CSS)
 * - `dist-projeto-rpg/assets/*` (externalized fonts & raster images for strict Electron CSP)
 */
export default defineConfig({
  plugins: [react(), externalizeCssAssetsForCspPlugin()],
  publicDir: false,
  resolve: {
    alias: [
      {
        find: /^(?:\.\.\/)+modules\/tidy5e-sheet\/(.*)$/,
        replacement: `${path.resolve(import.meta.dirname, 'public').replaceAll('\\', '/')}/$1`,
      },
      {
        find: 'src',
        replacement: path.resolve(import.meta.dirname, 'src'),
      },
    ],
  },
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist-projeto-rpg'),
    emptyOutDir: true,
    target: 'es2022',
    sourcemap: true,
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/projeto-rpg/index.ts'),
      formats: ['es'],
      fileName: () => 'tidy-5e-projeto-rpg.js',
      cssFileName: 'tidy-5e-projeto-rpg',
    },
    rolldownOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
});
