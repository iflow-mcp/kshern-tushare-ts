import { TushareClient } from './client';
export interface ListApiConfig {
    readonly api_name: string;
    readonly transform?: 'object' | 'raw';
}
export declare function callListApi<TEntity extends object, TParams extends object, K extends readonly (keyof TEntity)[] | undefined = undefined>(client: TushareClient, config: ListApiConfig, params: TParams, fields?: K): Promise<K extends readonly (keyof TEntity)[] ? Array<Pick<TEntity, K[number]>> : TEntity[]>;
//# sourceMappingURL=helpers.d.ts.map