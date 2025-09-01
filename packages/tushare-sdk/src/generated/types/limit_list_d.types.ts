// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：涨跌停列表（新） - limit_list_d 的参数类型
export interface LimitListDParams {
  readonly trade_date?: string; // 交易日期
  readonly ts_code?: string; // 股票代码
  readonly limit_type?: string; // 涨跌停类型U涨停D跌停Z炸板
  readonly exchange?: string; // 交易所（SH上交所SZ深交所BJ北交所）
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：涨跌停列表（新） - limit_list_d 的返回实体类型
export interface LimitListDEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 股票代码
  readonly industry: string; // 所属行业
  readonly name: string; // 股票名称
  readonly close: number; // 收盘价
  readonly pct_chg: number; // 涨跌幅
  readonly swing: number | null; // 振幅
  readonly amount: number; // 成交额
  readonly limit_amount: number; // 板上成交金额
  readonly float_mv: number; // 流通市值
  readonly total_mv: number; // 总市值
  readonly turnover_ratio: number; // 换手率
  readonly fd_amount: number; // 封单金额
  readonly first_time: string; // 首次封板时间
  readonly last_time: string; // 最后封板时间
  readonly open_times: number; // 炸板次数
  readonly up_stat: string; // 涨停统计
  readonly limit_times: number; // 连板数
  readonly limit: string; // D跌停U涨停Z炸板
}