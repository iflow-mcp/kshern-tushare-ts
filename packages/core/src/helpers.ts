// 中文注释：核心通用助手，抽取通用列表接口调用逻辑，避免各包重复实现
import { TushareClient } from './client.js';

// 中文注释：配置类型，只包含差异化的 api_name；后续可扩展 transform 等
export interface ListApiConfig {
  readonly api_name: string;
  readonly transform?: 'object' | 'raw';
}

// 中文注释：通用调用函数，支持字段收窄（K）
export async function callListApi<TEntity extends object, TParams extends object, K extends readonly (keyof TEntity)[] | undefined = undefined>(
  client: TushareClient,
  config: ListApiConfig,
  params: TParams,
  fields?: K
): Promise<
  K extends readonly (keyof TEntity)[]
    ? Array<Pick<TEntity, K[number]>>
    : TEntity[]
> {
  const result = await client.request<TEntity, TParams>(
    {
      api_name: config.api_name,
      params,
      fields: fields ? fields.join(',') : undefined,
    },
    { transform: config.transform ?? 'object' }
  );
  return result as unknown as
    K extends readonly (keyof TEntity)[]
      ? Array<Pick<TEntity, K[number]>>
      : TEntity[];
}
