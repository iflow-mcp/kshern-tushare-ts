// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：国际指数 - index_global 的参数类型
export interface IndexGlobalParams {
  readonly ts_code?: string; // TS指数代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：国际指数 - index_global 的返回实体类型
export interface IndexGlobalEntity {
  readonly ts_code: string; // TS指数代码
  readonly trade_date: string; // 交易日
  readonly open: number; // 开盘点位
  readonly close: number; // 收盘点位
  readonly high: number; // 最高点位
  readonly low: number; // 最低点位
  readonly pre_close: number; // 昨日收盘点
  readonly change: number; // 涨跌点位
  readonly pct_chg: number; // 涨跌幅
  readonly swing: number; // 振幅
  readonly vol: number; // 成交量
  readonly amount: number | null; // 成交额
}