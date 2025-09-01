// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：东财概念板块行情 - dc_daily 的参数类型
export interface DcDailyParams {
  readonly ts_code?: string; // 板块代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly idx_type?: string; // 板块类型（概念板块、行业板块、地域板块）
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：东财概念板块行情 - dc_daily 的返回实体类型
export interface DcDailyEntity {
  readonly ts_code: string; // 板块代码
  readonly trade_date: string; // 交易日
  readonly close: number; // 收盘点位
  readonly open: number; // 开盘点位
  readonly high: number; // 最高点位
  readonly low: number; // 最低点位
  readonly change: number; // 涨跌点位
  readonly pct_change: number; // 涨跌幅
  readonly vol: number; // 成交量
  readonly amount: number; // 成交额
  readonly swing: number; // 振幅
  readonly turnover_rate: number; // 换手率
  readonly category: string; // 分类板块
}