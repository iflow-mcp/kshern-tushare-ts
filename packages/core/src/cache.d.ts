export declare class MemoryCache<V> {
    private readonly maxSize;
    private readonly store;
    constructor(maxSize: number);
    get(key: string, now?: number): V | undefined;
    set(key: string, value: V, ttlMs: number, now?: number): void;
    clear(): void;
}
//# sourceMappingURL=cache.d.ts.map