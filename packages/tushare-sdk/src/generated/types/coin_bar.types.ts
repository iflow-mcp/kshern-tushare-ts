// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：数字货币分钟 - coin_bar 的参数类型
export interface CoinBarParams {
  readonly ts_code?: string; // 代码
  readonly symbol?: string; // 交易所原始代码
  readonly exchange?: string; // 交易所
  readonly freq?: string; // 频度
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly is_contract?: string;
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：数字货币分钟 - coin_bar 的返回实体类型
export interface CoinBarEntity {
  readonly exchange: string; // 交易所
  readonly ts_code: string; // TS代码
  readonly symbol: string; // 交易所原始代码
  readonly freq: string; // 频度
  readonly trade_time: string; // 交易时间
  readonly open: number; // 开盘价
  readonly close: number; // 收盘价
  readonly high: number; // 最高价
  readonly low: number; // 最低价
  readonly vol: number; // 成交量
  readonly is_contract: string; // 是否合约
}