// 中文注释：内存缓存（TTL + 简易 LRU），键为字符串

interface CacheEntry<V> {
  // 中文注释：值
  value: V;
  // 中文注释：过期时间戳（毫秒）
  expiresAt: number;
}

export class MemoryCache<V> {
  private readonly maxSize: number;
  private readonly store: Map<string, CacheEntry<V>> = new Map();

  constructor(maxSize: number) {
    this.maxSize = Math.max(1, maxSize);
  }

  // 中文注释：获取缓存，若过期则删除并返回 undefined
  get(key: string, now: number = Date.now()): V | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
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
  set(key: string, value: V, ttlMs: number, now: number = Date.now()): void {
    const entry: CacheEntry<V> = { value, expiresAt: now + Math.max(0, ttlMs) };
    this.store.set(key, entry);
    // 中文注释：保持 LRU 顺序（写为最新）
    if (this.store.size > this.maxSize) {
      const oldestKey = this.store.keys().next().value as string | undefined;
      if (oldestKey) this.store.delete(oldestKey);
    }
  }

  // 中文注释：清空
  clear(): void {
    this.store.clear();
  }
}
