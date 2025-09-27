import { defineConfig } from 'vite';
import { resolve } from 'path';
import twig from 'vite-plugin-twig';
import autoprefixer from 'autoprefixer';
import { siteData } from './src/data/content.js';

export default defineConfig({
  plugins: [
    // Twig templating support (for future use with components)
    twig({
      namespaces: {
        'templates': resolve(process.cwd(), 'src/templates'),
        'components': resolve(process.cwd(), 'src/templates/components'),
        'layouts': resolve(process.cwd(), 'src/templates/layouts')
      },
      functions: {
        asset: (file) => `/src/assets/${file}`,
      },
      globals: siteData
    })
  ],
  
  // Build configuration
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext)) {
            return `assets/images/[name]-[hash][extname]`;
          } else if (/woff2?|eot|ttf|otf/i.test(ext)) {
            return `assets/fonts/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
    },
  },
  
  // Development server configuration
  server: {
    port: 3000,
    open: true,
    host: true,
    cors: true,
    hmr: {
      port: 3001
    }
  },
  
  // Preview server configuration
  preview: {
    port: 3000,
    host: true,
    cors: true
  },
  
  // CSS configuration
  css: {
    postcss: {
      plugins: [
        autoprefixer
      ]
    },
    devSourcemap: true
  },
  
  // Asset optimization
  assetsInclude: ['**/*.woff', '**/*.woff2', '**/*.eot', '**/*.ttf', '**/*.otf'],
  
  // Define global constants
  define: {
    __DEV__: JSON.stringify(process.env.NODE_ENV === 'development'),
    __PROD__: JSON.stringify(process.env.NODE_ENV === 'production')
  },
  
  // Resolve configuration
  resolve: {
    alias: {
      '@': resolve(process.cwd(), 'src'),
      '@assets': resolve(process.cwd(), 'src/assets'),
      '@styles': resolve(process.cwd(), 'src/assets/styles'),
      '@scripts': resolve(process.cwd(), 'src/assets/scripts'),
      '@images': resolve(process.cwd(), 'src/assets/images'),
      '@templates': resolve(process.cwd(), 'src/templates'),
      '@components': resolve(process.cwd(), 'src/templates/components'),
      '@layouts': resolve(process.cwd(), 'src/templates/layouts')
    }
  }
});