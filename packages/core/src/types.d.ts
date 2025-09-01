export interface TushareTable {
    readonly fields: string[];
    readonly items: ReadonlyArray<ReadonlyArray<string | number | null>>;
}
export interface TushareSuccess {
    readonly code: number;
    readonly msg: string;
    readonly data: TushareTable;
}
export interface TushareFailure {
    readonly code: number;
    readonly msg: string;
    readonly data?: unknown;
}
export type TushareRawResponse = TushareSuccess | TushareFailure;
export interface TushareRequestParams<P extends object> {
    readonly api_name: string;
    readonly params?: P;
    readonly fields?: string;
}
export type ObjectRow = Record<string, string | number | null>;
export interface RequestOptions {
    readonly transform?: 'raw' | 'object';
    readonly cacheTtlMs?: number;
    readonly timeoutMs?: number;
}
export interface FixedWindowRateLimitOptions {
    readonly windowMs: number;
    readonly maxRequests: number;
}
export interface TushareClientOptions {
    readonly baseUrl?: string;
    readonly rateLimit?: FixedWindowRateLimitOptions;
    readonly defaults?: RequestOptions;
    readonly maxRetries?: number;
    readonly backoffBaseMs?: number;
    readonly backoffFactor?: number;
    readonly backoffJitter?: boolean;
}
export declare class TushareError extends Error {
    readonly apiName?: string;
    readonly code?: number;
    readonly httpStatus?: number;
    readonly params?: Record<string, unknown>;
    constructor(message: string, opts?: {
        apiName?: string;
        code?: number;
        httpStatus?: number;
        params?: Record<string, unknown>;
    });
}
//# sourceMappingURL=types.d.ts.map