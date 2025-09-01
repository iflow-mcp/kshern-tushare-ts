// 中文注释：门面聚合包，统一初始化各模块，方便最终用户使用

import { TushareClient, TushareClientOptions } from '@tushare/core';
import { registry } from './registry.js';
import { createModuleFromRegistry, type MethodsFromSection } from './factory.js';

// 中文注释：类型别名，描述所有 section 对应的方法集合类型（移除只读修饰以便构建时赋值）
type TushareModules = { -readonly [K in keyof typeof registry]: MethodsFromSection<(typeof registry)[K]> };

// 中文注释：获取对象键的强类型工具，集中封装一次性断言，调用处无需使用 as
function keysOf<T extends object>(obj: T): Array<keyof T> {
  return Object.keys(obj) as Array<keyof T>;
}

// 中文注释：构建 modules（保持 section 键与方法集合类型的关联）
import type { ListEntry } from './registry.core.js';
type Section = Record<string, ListEntry<object, object>>;
function buildModules<R extends Record<string, Section>>(
  client: TushareClient,
  reg: R
): { -readonly [K in keyof R]: MethodsFromSection<R[K]> } {
  const out = {} as { [K in keyof R]?: MethodsFromSection<R[K]> };
  for (const k of keysOf(reg)) {
    const section = reg[k];
    out[k] = createModuleFromRegistry(client, section);
  }
  return out as { -readonly [K in keyof R]: MethodsFromSection<R[K]> };
}

export class Tushare {
  // 中文注释：底层客户端
  private readonly client: TushareClient;

  // 中文注释：功能模块集合（动态生成，键与 registry 的 section 一致）
  public readonly modules: TushareModules;

  constructor(token: string, clientOptions?: TushareClientOptions) {
    this.client = new TushareClient(token, clientOptions);
    this.modules = buildModules(this.client, registry);

    // 中文注释：为兼容 sdk[section] 访问，将各模块直接挂到实例上（只读）
    for (const k of keysOf(this.modules)) {
      Object.defineProperty(this, k, {
        configurable: false,
        enumerable: true,
        writable: false,
        value: this.modules[k],
      });
    }
  }
}

// 中文注释：为每个已知 section 提供强类型映射（与 registry 同步生成）
type TushareSections = { -readonly [K in keyof typeof registry]: MethodsFromSection<(typeof registry)[K]> };

// 中文注释：通过接口合并仅暴露强类型映射（下标键须为 registry 中的键，避免被 unknown 宽化）
export interface Tushare extends TushareSections {}

// 中文注释：导出由生成器提供的类型与注册表
export * from './registry.js';
export { registry };
