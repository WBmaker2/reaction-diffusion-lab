import { defineConfig } from 'vite';

// 하위 경로 배포 안전: 상대 기준 자산 경로
export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    outDir: 'dist',
  },
  worker: {
    format: 'es',
  },
});
