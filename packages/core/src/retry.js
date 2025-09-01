// 中文注释：指数退避重试工具，支持抖动，严格泛型
export async function retryWithBackoff(task, shouldRetry, options) {
    let attempt = 0;
    // eslint-disable-next-line no-constant-condition
    while (true) {
        try {
            return await task();
        }
        catch (e) {
            if (!shouldRetry(e, attempt) || attempt >= options.maxRetries)
                throw e;
            const pow = options.factor ** attempt;
            let delay = options.baseMs * pow;
            if (options.jitter) {
                const rand = Math.random() * delay * 0.5;
                delay = delay * 0.75 + rand;
            }
            await new Promise((r) => setTimeout(r, Math.min(delay, 30000)));
            attempt++;
        }
    }
}
//# sourceMappingURL=retry.js.map