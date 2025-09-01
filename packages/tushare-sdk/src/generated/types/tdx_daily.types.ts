// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：通达信板块行情 - tdx_daily 的参数类型
export interface TdxDailyParams {
  readonly ts_code?: string; // 板块代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：通达信板块行情 - tdx_daily 的返回实体类型
export interface TdxDailyEntity {
  readonly ts_code: string; // 板块代码
  readonly trade_date: string; // 交易日期
  readonly close: number; // 收盘点位
  readonly open: number; // 开盘点位
  readonly high: number; // 最高点位
  readonly low: number; // 最低点位
  readonly pre_close: number; // 昨日收盘点
  readonly change: number; // 涨跌点位
  readonly pct_change: number; // 涨跌幅%
  readonly vol: number; // 成交量
  readonly amount: number; // 成交额, 对于期货指数，该字段存储持仓量
  readonly rise: string; // 收盘涨速%
  readonly vol_ratio: number; // 量比
  readonly turnover_rate: number; // 换手%
  readonly swing: number; // 振幅%
  readonly up_num: number; // 上涨家数
  readonly down_num: number; // 下跌家数
  readonly limit_up_num: number; // 涨停家数
  readonly limit_down_num: number; // 跌停家数
  readonly lu_days: number; // 连涨天数
  readonly '3day': number; // 3日涨幅%
  readonly '5day': number; // 5日涨幅%
  readonly '10day': number; // 10日涨幅%
  readonly '20day': number; // 20日涨幅%
  readonly '60day': number; // 60日涨幅%
  readonly mtd: number; // 月初至今%
  readonly ytd: number; // 年初至今%
  readonly '1year': number; // 一年涨幅%
  readonly pe: string; // 市盈率
  readonly pb: string; // 市净率
  readonly float_mv: number; // 流通市值(亿)
  readonly ab_total_mv: number; // AB股总市值（亿）
  readonly float_share: number; // 流通股(亿)
  readonly total_share: number; // 总股本(亿)
  readonly bm_buy_net: number; // 主买净额(元)
  readonly bm_buy_ratio: number; // 主买占比%
  readonly bm_net: number; // 主力净额
  readonly bm_ratio: number; // 主力占比%
}