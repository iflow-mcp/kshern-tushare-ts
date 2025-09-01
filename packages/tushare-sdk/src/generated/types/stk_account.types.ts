// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股票账户开户数据 - stk_account 的参数类型
export interface StkAccountParams {
  readonly date?: string; // 日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股票账户开户数据 - stk_account 的返回实体类型
export interface StkAccountEntity {
  readonly date: string; // 统计周期
  readonly weekly_new: number; // 本周新增
  readonly total: number; // 期末总账户数
  readonly weekly_hold: number; // 本周持仓账户数
  readonly weekly_trade: number; // 本周参与交易账户数
}