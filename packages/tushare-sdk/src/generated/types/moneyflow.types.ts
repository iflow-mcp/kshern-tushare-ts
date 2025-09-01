// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：个股资金流向 - moneyflow 的参数类型
export interface MoneyflowParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期（格式：YYYYMMDD，下同）
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：个股资金流向 - moneyflow 的返回实体类型
export interface MoneyflowEntity {
  readonly ts_code: string; // TS代码
  readonly trade_date: string; // 交易日期
  readonly buy_sm_vol: number; // 小单买入量（手）
  readonly buy_sm_amount: number; // 小单买入金额（万元）
  readonly sell_sm_vol: number; // 小单卖出量（手）
  readonly sell_sm_amount: number; // 小单卖出金额（万元）
  readonly buy_md_vol: number; // 中单买入量（手）
  readonly buy_md_amount: number; // 中单买入金额（万元）
  readonly sell_md_vol: number; // 中单卖出量（手）
  readonly sell_md_amount: number; // 中单卖出金额（万元）
  readonly buy_lg_vol: number; // 大单买入量（手）
  readonly buy_lg_amount: number; // 大单买入金额（万元）
  readonly sell_lg_vol: number; // 大单卖出量（手）
  readonly sell_lg_amount: number; // 大单卖出金额（万元）
  readonly buy_elg_vol: number; // 特大单买入量（手）
  readonly buy_elg_amount: number; // 特大单买入金额（万元）
  readonly sell_elg_vol: number; // 特大单卖出量（手）
  readonly sell_elg_amount: number; // 特大单卖出金额（万元）
  readonly net_mf_vol: number; // 净流入量（手）
  readonly net_mf_amount: number; // 净流入额（万元）
  readonly trade_count: number | null; // 交易笔数
}