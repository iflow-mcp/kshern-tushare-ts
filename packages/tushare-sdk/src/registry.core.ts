// 中文注释：SDK 统一注册表核心：类型与构造器（供 generated 直接复用）

// 中文注释：列表类接口的配置条目，携带“影子类型”以供工厂方法在类型层提取实体与参数类型
export type ListEntry<TEntity extends object, TParams extends object> = {
  readonly api_name: string;
  readonly kind: 'list';
  readonly transform?: 'object' | 'raw';
  // 中文注释：影子类型，不参与运行，仅用于类型推导
  readonly __types?: {
    readonly entity: TEntity;
    readonly params: TParams;
  };
};

// 中文注释：构建列表类接口条目的辅助函数（通过泛型传入实体与参数类型）
export function list<TEntity extends object, TParams extends object>(
  api_name: string,
  options?: { transform?: 'object' | 'raw' }
): ListEntry<TEntity, TParams> {
  return { api_name, kind: 'list', transform: options?.transform };
}
