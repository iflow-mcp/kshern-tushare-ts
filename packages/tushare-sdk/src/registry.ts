// 中文注释：SDK 统一注册表（配置驱动），集中声明 api_name 与类型
// 中文注释：当接口数量增多时，仅在此处追加配置项即可，避免在 index.ts 重复手写方法与类型

// 中文注释：从核心导出类型与构造器，供外部与 generated 共同使用
export { list } from './registry.core.js';
export type { ListEntry } from './registry.core.js';

// 中文注释：转发由生成器产出的注册表与类型
export { registry } from './generated/registry.generated.js';
export type * from './generated/types.generated.js';
