// 中文注释：Vitest 配置（为 monorepo 提供路径别名，直接指向源码，避免构建）
import { defineConfig } from 'vitest/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// 中文注释：兼容 ESM 环境下的 __dirname 计算
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  test: {
    // 中文注释：Node 环境足以运行（我们会 stub 掉 fetch）
    environment: 'node',
    // 中文注释：更稳定的 TS 堆栈与快照序列化
    isolate: true,
  },
  resolve: {
    // 中文注释：将包内使用的路径别名映射到工作区源码
    alias: {
      '@tushare/core': path.resolve(__dirname, '../core/src'),
      '@tushare/sdk': path.resolve(__dirname, './src/index.dev.ts'),
    },
  },
});
