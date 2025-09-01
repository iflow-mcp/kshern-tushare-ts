// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：大盘资金流向（DC） - moneyflow_mkt_dc 的参数类型
export interface MoneyflowMktDcParams {
  readonly trade_date?: string; // 交易日期(格式：YYYYMMDD，下同)
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：大盘资金流向（DC） - moneyflow_mkt_dc 的返回实体类型
export interface MoneyflowMktDcEntity {
  readonly trade_date: string; // 交易日期
  readonly close_sh: number; // 上证收盘价（元）
  readonly pct_change_sh: number; // 上证涨跌幅(%)
  readonly close_sz: number; // 深证收盘价（元）
  readonly pct_change_sz: number; // 深证涨跌幅(%)
  readonly net_amount: number; // 今日主力净流入 净额（元）
  readonly net_amount_rate: number; // 今日主力净流入净占比%
  readonly buy_elg_amount: number; // 今日超大单净流入 净额（元）
  readonly buy_elg_amount_rate: number; // 今日超大单净流入 净占比%
  readonly buy_lg_amount: number; // 今日大单净流入 净额（元）
  readonly buy_lg_amount_rate: number; // 今日大单净流入 净占比%
  readonly buy_md_amount: number; // 今日中单净流入 净额（元）
  readonly buy_md_amount_rate: number; // 今日中单净流入 净占比%
  readonly buy_sm_amount: number; // 今日小单净流入 净额（元）
  readonly buy_sm_amount_rate: number; // 今日小单净流入 净占比%
}