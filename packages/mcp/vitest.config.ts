// 中文注释：Vitest 测试配置
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // 中文注释：启用 TypeScript 支持
    globals: true,
    environment: 'node',
    
    // 中文注释：测试文件匹配模式
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts}'],
    exclude: ['node_modules', 'dist'],
    
    // 中文注释：覆盖率配置
    coverage: {
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/__tests__/',
        'dist/',
        '*.config.*',
        'src/cli.ts', // CLI 入口文件跳过覆盖率
      ],
    },
    
    // 中文注释：超时配置
    testTimeout: 10000,
    hookTimeout: 10000,
    
    // 中文注释：并发执行
    pool: 'threads',
    poolOptions: {
      threads: {
        singleThread: false,
      },
    },
  },
  
  // 中文注释：解析配置
  resolve: {
    alias: {
      '@': new URL('./src', import.meta.url).pathname,
    },
  },
});
