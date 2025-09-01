// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：市场交易统计 - daily_info 的参数类型
export interface DailyInfoParams {
  readonly trade_date?: string; // 交易日期
  readonly ts_code?: string; // 板块代码
  readonly exchange?: string; // 股票市场
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：市场交易统计 - daily_info 的返回实体类型
export interface DailyInfoEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 市场代码
  readonly ts_name: string; // 市场名称
  readonly com_count: number; // 挂牌数
  readonly total_share: number; // 总股本（亿股）
  readonly float_share: number; // 流通股本（亿股）
  readonly total_mv: number; // 总市值（亿元）
  readonly float_mv: number; // 流通市值（亿元）
  readonly amount: number; // 交易金额（亿元）
  readonly vol: number; // 成交量（亿股）
  readonly trans_count: number; // 成交笔数（万笔）
  readonly pe: number; // 平均市盈率
  readonly tr: number; // 换手率（％）
  readonly exchange: string; // 交易所
}