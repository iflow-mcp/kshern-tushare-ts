// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：现货黄金日行情 - sge_daily 的参数类型
export interface SgeDailyParams {
  readonly ts_code?: string; // 合约代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：现货黄金日行情 - sge_daily 的返回实体类型
export interface SgeDailyEntity {
  readonly ts_code: string; // 现货合约代码
  readonly trade_date: string; // 交易日
  readonly close: number; // 收盘点位
  readonly open: number; // 开盘点位
  readonly high: number; // 最高点位
  readonly low: number; // 最低点位
  readonly price_avg: number; // 昨日收盘点
  readonly change: number; // 涨跌点位
  readonly pct_change: number; // 涨跌幅
  readonly vol: number; // 成交量
  readonly amount: number; // 成交金额
  readonly oi: number; // 持仓量
  readonly settle_vol: number; // 交收量
  readonly settle_dire: string; // 持仓方向
}