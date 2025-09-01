// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：板块资金流向（DC） - moneyflow_ind_dc 的参数类型
export interface MoneyflowIndDcParams {
  readonly ts_code?: string; // 代码
  readonly trade_date?: string; // 交易日期(格式：YYYYMMDD，下同)
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly content_type?: string; // 资金类型(行业、概念、地域)
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：板块资金流向（DC） - moneyflow_ind_dc 的返回实体类型
export interface MoneyflowIndDcEntity {
  readonly trade_date: string; // 交易日期
  readonly content_type: string; // 数据类型
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票名称
  readonly pct_change: number; // 涨跌幅（%）
  readonly close: number; // 最新价（元）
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
  readonly buy_sm_amount_stock: string; // 今日主力净流入最大股
  readonly rank: number; // 序号
}