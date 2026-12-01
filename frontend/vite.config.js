
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/employee-task-dashboard/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
