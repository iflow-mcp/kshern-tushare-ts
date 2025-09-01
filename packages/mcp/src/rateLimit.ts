// 中文注释：简易限流与指数退避重试实现
import { RateLimitState, RetryConfig } from './types.js';
import { MCPErrorFactory } from './errors.js';

// 中文注释：固定窗口限流器
export class RateLimiter {
  private state: RateLimitState;
  private readonly windowMs: number;
  private readonly maxRequests: number;

  constructor(windowMs: number = 1000, maxRequests: number = 80) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
    this.state = {
      windowStart: Date.now(),
      requestCount: 0,
      nextResetTime: Date.now() + windowMs,
    };
  }

  // 中文注释：检查是否允许请求，如果不允许则抛出限流错误
  async checkLimit(): Promise<void> {
    const now = Date.now();
    
    // 中文注释：检查是否需要重置窗口
    if (now >= this.state.nextResetTime) {
      this.state = {
        windowStart: now,
        requestCount: 0,
        nextResetTime: now + this.windowMs,
      };
    }
    
    // 中文注释：检查是否超过限制
    if (this.state.requestCount >= this.maxRequests) {
      const retryAfter = Math.ceil((this.state.nextResetTime - now) / 1000);
      throw MCPErrorFactory.rateLimit(
        `请求频率过高，当前窗口已达到 ${this.maxRequests} 次限制`,
        retryAfter
      );
    }
    
    // 中文注释：增加请求计数
    this.state.requestCount++;
  }

  // 中文注释：获取当前限流状态
  getStatus(): { remaining: number; resetTime: number; windowMs: number } {
    const now = Date.now();
    
    // 中文注释：如果窗口已过期，返回重置后的状态
    if (now >= this.state.nextResetTime) {
      return {
        remaining: this.maxRequests,
        resetTime: now + this.windowMs,
        windowMs: this.windowMs,
      };
    }
    
    return {
      remaining: Math.max(0, this.maxRequests - this.state.requestCount),
      resetTime: this.state.nextResetTime,
      windowMs: this.windowMs,
    };
  }
}

// 中文注释：指数退避重试器
export class RetryManager {
  private readonly config: RetryConfig;

  constructor(config: Partial<RetryConfig> = {}) {
    this.config = {
      maxRetries: config.maxRetries ?? 3,
      baseDelayMs: config.baseDelayMs ?? 200,
      maxDelayMs: config.maxDelayMs ?? 30000,
      backoffFactor: config.backoffFactor ?? 2,
      jitter: config.jitter ?? true,
    };
  }

  // 中文注释：计算下次重试的延迟时间
  private calculateDelay(attempt: number): number {
    const exponentialDelay = this.config.baseDelayMs * Math.pow(this.config.backoffFactor, attempt);
    const clampedDelay = Math.min(exponentialDelay, this.config.maxDelayMs);
    
    if (!this.config.jitter) {
      return clampedDelay;
    }
    
    // 中文注释：添加±25%的随机抖动
    const jitterRange = clampedDelay * 0.25;
    const jitter = (Math.random() - 0.5) * 2 * jitterRange;
    return Math.max(0, clampedDelay + jitter);
  }

  // 中文注释：休眠指定毫秒数
  private async sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // 中文注释：执行带重试的操作
  async execute<T>(
    operation: () => Promise<T>,
    isRetryable: (error: unknown) => boolean = () => true
  ): Promise<T> {
    let lastError: unknown;
    
    for (let attempt = 0; attempt <= this.config.maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;
        
        // 中文注释：如果是最后一次尝试，直接抛出错误
        if (attempt === this.config.maxRetries) {
          throw error;
        }
        
        // 中文注释：如果错误不可重试，直接抛出
        if (!isRetryable(error)) {
          throw error;
        }
        
        // 中文注释：计算延迟并等待
        const delay = this.calculateDelay(attempt);
        await this.sleep(delay);
      }
    }
    
    // 中文注释：理论上不会执行到这里，但为了类型安全
    throw lastError;
  }
}

// 中文注释：判断错误是否可重试
export function isRetryableError(error: unknown): boolean {
  // 中文注释：网络错误通常可重试
  if (error instanceof Error) {
    const message = error.message.toLowerCase();
    if (message.includes('timeout') || 
        message.includes('network') || 
        message.includes('fetch') ||
        message.includes('econnreset') ||
        message.includes('enotfound')) {
      return true;
    }
  }
  
  // 中文注释：检查是否为可重试的 HTTP 状态码
  if (typeof error === 'object' && error !== null && 'status' in error) {
    const status = (error as { status: number }).status;
    // 中文注释：5xx 服务器错误和 429 限流错误可重试
    return status >= 500 || status === 429;
  }
  
  return false;
}
