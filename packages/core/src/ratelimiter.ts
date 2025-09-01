// 中文注释：固定窗口限流器（Fixed Window）。当窗口内请求数超过上限，将排队到下一个窗口。

import { FixedWindowRateLimitOptions } from './types.js';

export class FixedWindowRateLimiter {
  // 中文注释：配置
  private readonly opts: FixedWindowRateLimitOptions;
  // 中文注释：当前窗口开始时间
  private windowStart: number;
  // 中文注释：当前窗口计数
  private count: number;
  // 中文注释：等待队列
  private readonly queue: Array<() => void> = [];
  // 中文注释：窗口轮转计时器
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor(options: FixedWindowRateLimitOptions) {
    this.opts = options;
    this.windowStart = Date.now();
    this.count = 0;
    this.scheduleNextTick();
  }

  // 中文注释：安排下一个窗口 tick，释放队列请求
  private scheduleNextTick(): void {
    if (this.timer) clearTimeout(this.timer);
    const now = Date.now();
    const elapsed = now - this.windowStart;
    const wait = Math.max(0, this.opts.windowMs - elapsed);
    this.timer = setTimeout(() => {
      this.windowStart = Date.now();
      this.count = 0;
      this.drain();
      this.scheduleNextTick();
    }, wait);
  }

  // 中文注释：释放队列中的请求直到达到本窗口上限
  private drain(): void {
    while (this.queue.length > 0 && this.count < this.opts.maxRequests) {
      this.count++;
      const resolve = this.queue.shift();
      if (resolve) resolve();
    }
  }

  // 中文注释：获取配额；若超限，则等待下一个窗口
  async acquire(): Promise<void> {
    const now = Date.now();
    const elapsed = now - this.windowStart;
    if (elapsed >= this.opts.windowMs) {
      // 中文注释：窗口已过，立即重置并释放
      this.windowStart = now;
      this.count = 0;
      this.drain();
    }
    if (this.count < this.opts.maxRequests) {
      this.count++;
      return;
    }
    // 中文注释：加入队列，等待下一个窗口释放
    await new Promise<void>((resolve) => {
      this.queue.push(resolve);
    });
  }
}
