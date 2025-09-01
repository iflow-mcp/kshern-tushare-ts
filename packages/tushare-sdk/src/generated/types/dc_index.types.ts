// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：东方财富概念板块 - dc_index 的参数类型
export interface DcIndexParams {
  readonly ts_code?: string; // 指数代码（支持多个代码同时输入，用逗号分隔）
  readonly name?: string; // 板块名称（例如：人形机器人）
  readonly trade_date?: string; // 交易日期（YYYYMMDD格式，下同）
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：东方财富概念板块 - dc_index 的返回实体类型
export interface DcIndexEntity {
  readonly ts_code: string; // 概念代码
  readonly trade_date: string; // 交易日期
  readonly name: string; // 概念名称
  readonly leading: string; // 领涨股票名称
  readonly leading_code: string; // 领涨股票代码
  readonly pct_change: number; // 涨跌幅
  readonly leading_pct: number; // 领涨股票涨跌幅
  readonly total_mv: number; // 总市值（万元）
  readonly turnover_rate: number; // 换手率
  readonly up_num: number; // 上涨家数
  readonly down_num: number; // 下降家数
}