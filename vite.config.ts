import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/6-thinking-hats/', // IMPORTANT: Replace 'six-thinking-hats-app' with your repo name
})
