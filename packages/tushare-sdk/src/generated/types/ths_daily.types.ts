// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：同花顺板块指数行情 - ths_daily 的参数类型
export interface ThsDailyParams {
  readonly ts_code?: string; // 指数代码
  readonly trade_date?: string; // 交易日期（YYYYMMDD格式，下同）
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：同花顺板块指数行情 - ths_daily 的返回实体类型
export interface ThsDailyEntity {
  readonly ts_code: string; // TS指数代码
  readonly trade_date: string; // 交易日
  readonly open: number; // 开盘点位
  readonly high: number; // 最高点位
  readonly low: number; // 最低点位
  readonly close: number; // 收盘点位
  readonly pre_close: number; // 昨日收盘点
  readonly avg_price: number; // 平均点位
  readonly change: number; // 涨跌点位
  readonly pct_change: number; // 涨跌幅
  readonly vol: number; // 成交量
  readonly turnover_rate: number; // 换手率
  readonly total_mv: number | null; // 总市值
  readonly float_mv: number | null; // 流通市值
  readonly pe_ttm: number | null; // PE TTM
  readonly pb_mrq: number | null; // PB MRQ
}