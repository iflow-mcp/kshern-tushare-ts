// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：交易所交易对 - coinpair 的参数类型
export interface CoinpairParams {
  readonly trade_date?: string; // 日期
  readonly exchange: string; // 交易所
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：交易所交易对 - coinpair 的返回实体类型
export interface CoinpairEntity {
  readonly trade_date: string; // 日期
  readonly exchange: string; // 交易所
  readonly exchange_pair: string; // 交易所原始交易对名称
  readonly ts_pair: string; // Tushare标准名称
}