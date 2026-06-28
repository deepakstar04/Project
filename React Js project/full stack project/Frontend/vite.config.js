import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // This forces the app to use only one copy of React
      react: path.resolve('./node_modules/react'),
    },
  },
})
