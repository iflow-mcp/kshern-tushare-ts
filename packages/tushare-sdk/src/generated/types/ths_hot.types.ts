// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：同花顺热板 - ths_hot 的参数类型
export interface ThsHotParams {
  readonly trade_date?: string; // 交易日期(格式：YYYYMMDD，下同)
  readonly ts_code?: string; // TS代码
  readonly market?: string; // 热板类型(热股、ETF、可转债、行业板块、概念板块、期货、港股、热基、美股)
  readonly is_new?: string; // 是否最新
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：同花顺热板 - ths_hot 的返回实体类型
export interface ThsHotEntity {
  readonly trade_date: string; // 交易日期
  readonly data_type: string; // 数据类型
  readonly ts_code: string; // 股票代码
  readonly ts_name: string; // 股票名称
  readonly rank: number; // 排行或者热度
  readonly pct_change: number; // 涨跌幅%
  readonly current_price: number; // 当前价格
  readonly hot: number; // 热度
  readonly concept: string; // 标签
  readonly rank_time: string; // 排行榜获取时间
  readonly rank_reason: string; // 上榜解读
}