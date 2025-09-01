// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：沪深港通资金流向 - moneyflow_hsgt 的参数类型
export interface MoneyflowHsgtParams {
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：沪深港通资金流向 - moneyflow_hsgt 的返回实体类型
export interface MoneyflowHsgtEntity {
  readonly trade_date: string; // 交易日期
  readonly ggt_ss: string; // 港股通（上海）
  readonly ggt_sz: string; // 港股通（深圳）
  readonly hgt: string; // 沪股通
  readonly sgt: string; // 深股通
  readonly north_money: string; // 北向资金
  readonly south_money: string; // 南向资金
}