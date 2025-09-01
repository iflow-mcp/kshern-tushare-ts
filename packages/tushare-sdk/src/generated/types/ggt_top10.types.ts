// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：港股通十大成交股 - ggt_top10 的参数类型
export interface GgtTop10Params {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly market_type?: string; // 市场类型 2：港股通（沪） 4：港股通（深）
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：港股通十大成交股 - ggt_top10 的返回实体类型
export interface GgtTop10Entity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票名称
  readonly close: number; // 收盘价
  readonly p_change: number; // 涨跌幅
  readonly rank: string; // 资金排名
  readonly market_type: string; // 市场类型 2：港股通（沪） 4：港股通（深）
  readonly amount: number; // 累计成交金额
  readonly net_amount: number; // 净买入金额
  readonly sh_amount: number; // 沪市成交金额
  readonly sh_net_amount: number; // 沪市净买入金额
  readonly sh_buy: number; // 沪市买入金额
  readonly sh_sell: number; // 沪市卖出金额
  readonly sz_amount: number; // 深市成交金额
  readonly sz_net_amount: number; // 深市净买入金额
  readonly sz_buy: number; // 深市买入金额
  readonly sz_sell: number; // 深市卖出金额
}