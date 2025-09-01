// 中文注释：针对 @tushare/sdk 的单元测试（使用 mock fetch，避免真实配额与网络请求）
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Tushare } from '../src/index.dev'; // 中文注释：直接引用开发入口，避免构建
import type { TushareTable, TushareSuccess } from '../../core/src/types';
import { TushareError } from '../../core/src/types';

// 中文注释：辅助函数——构造成功响应
function makeSuccess(data: TushareTable): TushareSuccess {
  return { code: 0, msg: 'ok', data };
}

// 中文注释：全局 fetch 的 mock（每个用例会重置）
let fetchMock: ReturnType<typeof vi.fn> & {
  // 中文注释：明确 mock 的签名，保证类型安全
  (...args: Parameters<typeof fetch>): Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>;
};

describe('Tushare SDK（mock fetch）', () => {
  beforeEach(() => {
    fetchMock = vi.fn();
    // 中文注释：将全局 fetch 替换为 mock 实现
    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it('应当按字段收窄返回对象，并正确传递请求体', async () => {
    // 中文注释：准备成功的表格数据，仅包含所需字段以验证收窄
    const table: TushareTable = {
      fields: ['ts_code', 'name'],
      items: [
        ['000001.SZ', '平安银行'],
      ],
    };

    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => makeSuccess(table),
    });

    const sdk = new Tushare('TEST_TOKEN', {
      baseUrl: 'https://api.tushare.pro',
      defaults: { transform: 'object', cacheTtlMs: 0 },
    });

    const rows = await sdk.auto.getStockBasic({ limit: 1 }, ['ts_code', 'name'] as const);

    // 中文注释：验证返回仅包含选择的字段
    expect(rows).toEqual([{ ts_code: '000001.SZ', name: '平安银行' }]);

    // 中文注释：验证 fetch 的调用参数与请求体
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, init] = fetchMock.mock.calls[0] as [input: RequestInfo | URL, init: RequestInit];
    expect(init.method).toBe('POST');
    expect(init.headers).toBeTruthy();

    const body = JSON.parse(String(init.body)) as {
      api_name: string;
      token: string;
      params: Record<string, unknown>;
      fields: string;
    };

    expect(body.api_name).toBe('stock_basic');
    expect(body.token).toBe('TEST_TOKEN');
    expect(body.fields).toBe('ts_code,name');
    expect(body.params.limit).toBe(1);
  });

  it('应当命中内存缓存（相同请求仅触发一次 fetch）', async () => {
    const table: TushareTable = {
      fields: ['ts_code', 'name'],
      items: [
        ['000001.SZ', '平安银行'],
      ],
    };

    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => makeSuccess(table),
    });

    const sdk = new Tushare('TEST_TOKEN', {
      baseUrl: 'https://api.tushare.pro',
      defaults: { transform: 'object', cacheTtlMs: 10_000 },
    });

    const call1 = await sdk.auto.getStockBasic({ limit: 1 }, ['ts_code', 'name'] as const);

    // 中文注释：改变 mock 的返回，但由于缓存，应当不会被第二次请求命中
    const table2: TushareTable = {
      fields: ['ts_code', 'name'],
      items: [
        ['000002.SZ', '万 科Ａ'],
      ],
    };
    fetchMock.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => makeSuccess(table2),
    });

    const call2 = await sdk.auto.getStockBasic({ limit: 1 }, ['ts_code', 'name'] as const);

    expect(call1).toEqual(call2);
    expect(call2).toEqual([{ ts_code: '000001.SZ', name: '平安银行' }]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('业务错误（code != 0）应抛出 TushareError', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ code: 10001, msg: '业务错误' }),
    });

    const sdk = new Tushare('TEST_TOKEN', {
      baseUrl: 'https://api.tushare.pro',
      defaults: { transform: 'object' },
    });

    // 中文注释：断言抛出自定义错误类型
    await expect(
      sdk.auto.getStockBasic({ limit: 1 }, ['ts_code'] as const)
    ).rejects.toBeInstanceOf(TushareError);
  });

  it('HTTP 非 2xx 时应抛出包含 httpStatus 的 TushareError', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({ code: 0, msg: 'ignored', data: { fields: [], items: [] } }),
    });

    const sdk = new Tushare('TEST_TOKEN', {
      baseUrl: 'https://api.tushare.pro',
      defaults: { transform: 'object' },
    });

    await expect(
      sdk.auto.getStockBasic({ limit: 1 }, ['ts_code'] as const)
    ).rejects.toMatchObject({ name: 'TushareError', httpStatus: 503 });
  });
});
