// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：龙虎榜每日明细 - top_list 的参数类型
export interface TopListParams {
  readonly trade_date: string; // 交易日期
  readonly ts_code?: string; // 股票代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：龙虎榜每日明细 - top_list 的返回实体类型
export interface TopListEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // TS代码
  readonly name: string; // 名称
  readonly close: number; // 收盘价
  readonly pct_change: number; // 涨跌幅
  readonly turnover_rate: number; // 换手率
  readonly amount: number; // 总成交额
  readonly l_sell: number; // 龙虎榜卖出额
  readonly l_buy: number; // 龙虎榜买入额
  readonly l_amount: number; // 龙虎榜成交额
  readonly net_amount: number; // 龙虎榜净买入额
  readonly net_rate: number; // 龙虎榜净买额占比
  readonly amount_rate: number; // 龙虎榜成交额占比
  readonly float_values: number; // 当日流通市值
  readonly reason: string; // 上榜理由
}