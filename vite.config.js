import { defineConfig } from 'vite'

// GitHub Pages 项目页使用相对路径，便于直接部署到 username.github.io/repo
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
  },
})
