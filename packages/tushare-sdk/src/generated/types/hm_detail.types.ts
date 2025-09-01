// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：游资每日明细 - hm_detail 的参数类型
export interface HmDetailParams {
  readonly trade_date?: string; // 交易日期
  readonly ts_code?: string; // 股票代码
  readonly hm_name?: string; // 游资名称
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：游资每日明细 - hm_detail 的返回实体类型
export interface HmDetailEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string;
  readonly ts_name: string;
  readonly buy_amount: number; // 买入数量（万）
  readonly sell_amount: number; // 卖出数量（万）
  readonly net_amount: number; // 净买入（买卖和（万））
  readonly tag: string | null; // 标签
  readonly hm_name: string; // 游资名称
  readonly hm_orgs: string; // 关联机构
}