// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：最强板块统计 - limit_cpt_list 的参数类型
export interface LimitCptListParams {
  readonly trade_date?: string; // 交易日期(格式：YYYYMMDD，下同)
  readonly ts_code?: string; // 板块代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：最强板块统计 - limit_cpt_list 的返回实体类型
export interface LimitCptListEntity {
  readonly ts_code: string; // 板块代码
  readonly name: string; // 板块名称
  readonly trade_date: string; // 交易日期
  readonly days: string; // 上榜天数
  readonly up_stat: string; // 连板高度
  readonly cons_nums: string; // 连板家数
  readonly up_nums: string; // 涨停家数
  readonly pct_chg: number; // 涨跌幅%
  readonly rank: string; // 板块热点排名
}