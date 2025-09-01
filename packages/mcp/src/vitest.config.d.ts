// 轻量本地类型声明：用于在未安装 `vite` 依赖时，临时为 `vitest/config` 提供最小可用类型
// 目标：消除 IDE/TS 对 `vitest/config` 的模块缺失报错，避免使用 any/as
// 推荐的长期方案见文档与提交说明：在 @tushare/mcp 中添加 devDependency: vite@^5

declare module 'vitest/config' {
  // 最小内联配置类型，避免 any
  export type InlineConfig = Record<string, unknown>;
  export function defineConfig(config: InlineConfig): InlineConfig;
}
