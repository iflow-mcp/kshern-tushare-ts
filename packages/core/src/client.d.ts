import { RequestOptions, TushareClientOptions, TushareRequestParams, TushareTable } from './types';
export declare class TushareClient {
    private readonly token;
    private readonly baseUrl;
    private readonly limiter;
    private readonly defaults;
    private readonly maxRetries;
    private readonly backoffBaseMs;
    private readonly backoffFactor;
    private readonly backoffJitter;
    private readonly cache;
    constructor(token: string, opts?: TushareClientOptions);
    private static toObjects;
    private static makeCacheKey;
    private static isRetryable;
    request<T extends object, P extends object = Record<string, unknown>>(req: TushareRequestParams<P>, options?: RequestOptions): Promise<T[] | TushareTable>;
}
//# sourceMappingURL=client.d.ts.map