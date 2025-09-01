// 中文注释：Vite 配置，使用 tsconfig 路径别名与代理以规避浏览器 CORS
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// 中文注释：使用 vite-tsconfig-paths 直接读取 tsconfig 中的 paths，避免在此手写重复别名
import tsconfigPaths from 'vite-tsconfig-paths';

// 中文注释：不再需要计算 __dirname，也不再手写 alias，统一由 tsconfig.paths 提供

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  server: {
    port: 5173,
    open: true,
    proxy: {
      // 中文注释：将 /tushare 代理到 Tushare API，解决 CORS
      '/tushare': {
        target: 'https://api.tushare.pro',
        changeOrigin: true,
        secure: true,
        // 中文注释：保留路径（客户端将 baseUrl 设置为 /tushare）
        rewrite: (p) => p.replace(/^\/tushare/, ''),
      },
    },
  },
});
