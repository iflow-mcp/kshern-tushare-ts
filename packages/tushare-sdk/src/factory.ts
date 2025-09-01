// 中文注释：基于配置（api_name）的通用方法工厂，复用 core 的 callListApi
import { TushareClient, callListApi } from "@tushare/core";
import type { ListEntry } from "./registry.core.js";

// 中文注释：创建一个列表类 API 的调用方法，按实体与参数类型泛型化
export function createListApi<TEntity extends object, TParams extends object>(
  client: TushareClient,
  apiName: string,
  transform?: "object" | "raw"
) {
  return async function <
    K extends readonly (keyof TEntity)[] | undefined = undefined
  >(
    params: TParams,
    fields?: K
  ): Promise<
    K extends readonly (keyof TEntity)[]
      ? Array<Pick<TEntity, K[number]>>
      : TEntity[]
  > {
    return await callListApi<TEntity, TParams, K>(
      client,
      { api_name: apiName, transform },
      params,
      fields
    );
  };
}

// 中文注释：根据注册表某个模块分节（section）推导出模块方法签名集合
export type MethodsFromSection<
  S extends Record<string, ListEntry<object, object>>
> = {
  // 中文注释：对每个键（方法名）生成签名，字段选择仍然通过 K 做编译期收窄
  [K in keyof S]: S[K] extends ListEntry<infer TEntity, infer TParams>
    ? <F extends readonly (keyof TEntity)[] | undefined = undefined>(
        params: TParams,
        fields?: F
      ) => Promise<
        F extends readonly (keyof TEntity)[]
          ? Array<Pick<TEntity, F[number]>>
          : TEntity[]
      >
    : never;
};

// 中文注释：从注册表自动生成模块方法；运行时仅依赖 api_name，类型通过 ListEntry 泛型提供
export function createModuleFromRegistry<
  S extends Record<string, ListEntry<object, object>>
>(client: TushareClient, section: S): MethodsFromSection<S> {
  const out: Partial<Record<keyof S, unknown>> = {};
  for (const key in section) {
    const entry = section[key];
    if (entry.kind === "list") {
      // 中文注释：运行时不关心实体参数的具体类型，返回时整体断言到 MethodsFromSection<S>
      (out as Record<string, unknown>)[key as string] = createListApi<
        object,
        object
      >(client, entry.api_name, entry.transform);
    }
  }
  return out as MethodsFromSection<S>;
}
