// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：可转债行情 - cb_daily 的参数类型
export interface CbDailyParams {
  readonly ts_code?: string; // TS代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：可转债行情 - cb_daily 的返回实体类型
export interface CbDailyEntity {
  readonly ts_code: string; // 转债代码
  readonly trade_date: string; // 交易日期
  readonly pre_close: number; // 昨收盘价(元)
  readonly open: number; // 开盘价(元)
  readonly high: number; // 最高价(元)
  readonly low: number; // 最低价(元)
  readonly close: number; // 收盘价(元)
  readonly change: number; // 涨跌(元)
  readonly pct_chg: number; // 涨跌幅(%)
  readonly vol: number; // 成交量(手)
  readonly amount: number; // 成交金额(万元)
  readonly bond_value: number | null; // 纯债价值
  readonly bond_over_rate: number | null; // 纯债溢价率(%)
  readonly cb_value: number | null; // 转股价值
  readonly cb_over_rate: number | null; // 转股溢价率(%)
}