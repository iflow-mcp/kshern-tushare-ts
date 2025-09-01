// 中文注释：指数退避重试工具，支持抖动，严格泛型

export interface RetryOptions {
  // 中文注释：最大重试次数（不含首发）
  readonly maxRetries: number;
  // 中文注释：基础等待毫秒
  readonly baseMs: number;
  // 中文注释：倍率
  readonly factor: number;
  // 中文注释：是否加入抖动
  readonly jitter: boolean;
}

export async function retryWithBackoff<T>(
  task: () => Promise<T>,
  shouldRetry: (e: unknown, attempt: number) => boolean,
  options: RetryOptions
): Promise<T> {
  let attempt = 0;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    try {
      return await task();
    } catch (e) {
      if (!shouldRetry(e, attempt) || attempt >= options.maxRetries) throw e;
      const pow = options.factor ** attempt;
      let delay = options.baseMs * pow;
      if (options.jitter) {
        const rand = Math.random() * delay * 0.5;
        delay = delay * 0.75 + rand;
      }
      await new Promise((r) => setTimeout(r, Math.min(delay, 30_000)));
      attempt++;
    }
  }
}
