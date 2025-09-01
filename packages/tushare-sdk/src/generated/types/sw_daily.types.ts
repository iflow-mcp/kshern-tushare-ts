// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：申万行业日线行情 - sw_daily 的参数类型
export interface SwDailyParams {
  readonly ts_code?: string; // 行业代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：申万行业日线行情 - sw_daily 的返回实体类型
export interface SwDailyEntity {
  readonly ts_code: string; // 指数代码
  readonly trade_date: string; // 交易日期
  readonly name: string; // 指数名称
  readonly open: number; // 开盘点位
  readonly low: number; // 最低点位
  readonly high: number; // 最高点位
  readonly close: number; // 收盘点位
  readonly change: number; // 涨跌点位
  readonly pct_change: number; // 涨跌幅
  readonly vol: number; // 成交量（万股）
  readonly amount: number; // 成交额（万元）
  readonly pe: number; // 市盈率
  readonly pb: number; // 市净率
  readonly float_mv: number; // 流通市值（万元）
  readonly total_mv: number; // 总市值（万元）
  readonly weight: number | null; // 权重
}