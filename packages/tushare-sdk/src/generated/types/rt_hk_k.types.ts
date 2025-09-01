// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：港股实时日线 - rt_hk_k 的参数类型
export interface RtHkKParams {
  readonly topic?: string;
  readonly ts_code: string; // 逗号隔开多个code
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：港股实时日线 - rt_hk_k 的返回实体类型
export interface RtHkKEntity {
  readonly ts_code: string; // 股票代码
  readonly name: string | null; // 股票名称
  readonly pre_close: number; // 昨收价
  readonly close: number; // 收盘价
  readonly high: number; // 最高价
  readonly open: number; // 开盘价
  readonly low: number; // 最低价
  readonly vol: number; // 成交量
  readonly amount: number; // 成交额
}