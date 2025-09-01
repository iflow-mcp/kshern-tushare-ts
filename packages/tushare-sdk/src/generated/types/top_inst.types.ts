// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：龙虎榜机构明细 - top_inst 的参数类型
export interface TopInstParams {
  readonly trade_date: string; // 交易日期（格式：YYYYMMDD）
  readonly ts_code?: string; // TS代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：龙虎榜机构明细 - top_inst 的返回实体类型
export interface TopInstEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // TS代码
  readonly exalter: string; // 营业部名称
  readonly buy: number; // 买入额（万）
  readonly buy_rate: number; // 买入占总成交比例
  readonly sell: number; // 卖出额（万）
  readonly sell_rate: number; // 卖出占总成交比例
  readonly net_buy: number; // 净成交额（万）
  readonly side: string; // 买卖类型0买入1卖出
  readonly reason: string; // 上榜理由
}