import { FixedWindowRateLimitOptions } from './types';
export declare class FixedWindowRateLimiter {
    private readonly opts;
    private windowStart;
    private count;
    private readonly queue;
    private timer;
    constructor(options: FixedWindowRateLimitOptions);
    private scheduleNextTick;
    private drain;
    acquire(): Promise<void>;
}
//# sourceMappingURL=ratelimiter.d.ts.map