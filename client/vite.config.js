import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  build: {
    // Increase chunk warning limit
    chunkSizeWarningLimit: 1000,

    // ✅ Split vendor code into separate cached chunks
    // Browsers cache vendor chunks separately — users only re-download app code on update
    rollupOptions: {
      output: {
        manualChunks: {
          // React core — almost never changes
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // UI libraries
          'vendor-ui': ['bootstrap', 'react-icons'],
          // Carousel libs (large — isolate so other chunks stay small)
          'vendor-carousel': ['react-responsive-carousel', 'react-slick', 'slick-carousel'],
          // Toast notifications
          'vendor-toast': ['react-toastify'],
          // HTTP client
          'vendor-axios': ['axios'],
        },
        // Consistent hashed filenames for long-term caching
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      }
    },

    // Generate source maps only in development
    sourcemap: false,

    // Minify with esbuild (default, very fast)
    minify: 'esbuild',

    // Target modern browsers — smaller output, no polyfill bloat
    target: 'es2020',
  },

  // ✅ Preview server settings (for `npm run preview`)
  preview: {
    port: 4173,
    host: true,
  },

  // ✅ Dev server settings
  server: {
    port: 5173,
    host: true,
    // Proxy API calls to backend during development — avoids CORS issues locally
    proxy: {
      '/admin': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/sthapathi': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
