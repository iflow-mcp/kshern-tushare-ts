// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：沪深股通十大成交股 - hsgt_top10 的参数类型
export interface HsgtTop10Params {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly market_type?: string; // 市场类型（1：沪市 3：深市）
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：沪深股通十大成交股 - hsgt_top10 的返回实体类型
export interface HsgtTop10Entity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票名称
  readonly close: number; // 收盘价
  readonly change: number; // 涨跌幅
  readonly rank: string; // 资金排名
  readonly market_type: string; // 市场类型（1：沪市 3：深市）
  readonly amount: number; // 成交金额
  readonly net_amount: number; // 净成交金额
  readonly buy: number; // 买入金额
  readonly sell: number; // 卖出金额
}