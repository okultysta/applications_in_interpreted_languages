import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    // wszystko co nie jest plikiem, przekieruj na index.html
    historyApiFallback: true
  }
})