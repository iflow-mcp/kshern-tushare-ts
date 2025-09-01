// 中文注释：内存缓存（TTL + 简易 LRU），键为字符串
export class MemoryCache {
    constructor(maxSize) {
        this.store = new Map();
        this.maxSize = Math.max(1, maxSize);
    }
    // 中文注释：获取缓存，若过期则删除并返回 undefined
    get(key, now = Date.now()) {
        const entry = this.store.get(key);
        if (!entry)
            return undefined;
        if (entry.expiresAt <= now) {
            this.store.delete(key);
            return undefined;
        }
        // 中文注释：LRU：读操作提升最近使用
        this.store.delete(key);
        this.store.set(key, entry);
        return entry.value;
    }
    // 中文注释：设置缓存，写入后若超出容量则淘汰最旧项
    set(key, value, ttlMs, now = Date.now()) {
        const entry = { value, expiresAt: now + Math.max(0, ttlMs) };
        this.store.set(key, entry);
        // 中文注释：保持 LRU 顺序（写为最新）
        if (this.store.size > this.maxSize) {
            const oldestKey = this.store.keys().next().value;
            if (oldestKey)
                this.store.delete(oldestKey);
        }
    }
    // 中文注释：清空
    clear() {
        this.store.clear();
    }
}
//# sourceMappingURL=cache.js.map