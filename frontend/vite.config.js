import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // If you need HMR over network (e.g. multiple devices), you can add:
    // host: true,
    // hmr: { host: 'localhost' }
  },
  // Optional: make imports work with .jsx without extra extension
  resolve: {
    extensions: ['.js', '.jsx', '.json']
  }
})
