export interface RetryOptions {
    readonly maxRetries: number;
    readonly baseMs: number;
    readonly factor: number;
    readonly jitter: boolean;
}
export declare function retryWithBackoff<T>(task: () => Promise<T>, shouldRetry: (e: unknown, attempt: number) => boolean, options: RetryOptions): Promise<T>;
//# sourceMappingURL=retry.d.ts.map