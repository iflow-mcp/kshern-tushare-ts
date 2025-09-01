// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：基金规模数据 - fund_share 的参数类型
export interface FundShareParams {
  readonly ts_code?: string; // TS基金代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly market?: string; // 市场：SH/SZ
  readonly fund_type?: string; // 类型
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：基金规模数据 - fund_share 的返回实体类型
export interface FundShareEntity {
  readonly ts_code: string; // 基金代码
  readonly trade_date: string; // 交易（变动）日期
  readonly fd_share: number; // 基金份额（万）
  readonly total_share: number | null; // 合计份额（万）
  readonly fund_type: string; // 基金类型
  readonly market: string; // 市场
}