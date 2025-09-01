// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股票账户开户数据（旧） - stk_account_old 的参数类型
export interface StkAccountOldParams {
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股票账户开户数据（旧） - stk_account_old 的返回实体类型
export interface StkAccountOldEntity {
  readonly date: string; // 统计周期
  readonly new_sh: number; // 本周新增（上海，户）
  readonly new_sz: number; // 本周新增（深圳，户）
  readonly active_sh: number; // 期末有效账户（上海，万户）
  readonly active_sz: number; // 期末有效账户（深圳，万户）
  readonly total_sh: number; // 期末账户数（上海，万户）
  readonly total_sz: number; // 期末账户数（深圳，万户）
  readonly trade_sh: number; // 参与交易账户数（上海，万户）
  readonly trade_sz: number; // 参与交易账户数（深圳，万户）
}