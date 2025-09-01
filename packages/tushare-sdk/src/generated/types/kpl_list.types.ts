// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：开盘啦板单数据 - kpl_list 的参数类型
export interface KplListParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期
  readonly tag?: string; // 板单类型（涨停|炸板|跌停)
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：开盘啦板单数据 - kpl_list 的返回实体类型
export interface KplListEntity {
  readonly ts_code: string; // 代码
  readonly name: string; // 名称
  readonly trade_date: string; // 交易时间
  readonly lu_time: string; // 涨停时间
  readonly ld_time: string; // 跌停时间
  readonly open_time: string; // 开板时间
  readonly last_time: string; // 最后涨停时间
  readonly lu_desc: string; // 涨停原因
  readonly tag: string; // 标签|类别
  readonly theme: string; // 板块
  readonly net_change: number; // 主力净额(元)
  readonly bid_amount: number; // 竞价成交额(元)
  readonly status: string; // 状态
  readonly bid_change: number; // 竞价成交额(元|个)
  readonly bid_turnover: number; // 竞价换手)%
  readonly lu_bid_vol: number; // 涨停委买额(元|个)
  readonly pct_chg: number; // 涨跌幅%
  readonly bid_pct_chg: number; // 竞价涨幅%
  readonly rt_pct_chg: number; // 实时涨幅%
  readonly limit_order: number; // 封单(元|个)
  readonly amount: number; // 成交额(元|个)
  readonly turnover_rate: number; // 换手率%
  readonly free_float: number; // 实际流通(元|个)
  readonly lu_limit_order: number; // 最大封单(元|个)
}