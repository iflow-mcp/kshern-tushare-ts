// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：债券大宗交易 - bond_blk 的参数类型
export interface BondBlkParams {
  readonly ts_code?: string; // 债券代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly offset?: string;
  readonly limit?: string;
}

// 中文注释：债券大宗交易 - bond_blk 的返回实体类型
export interface BondBlkEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 债券代码
  readonly name: string; // 债券名称
  readonly price: number; // 成交价（元）
  readonly vol: number; // 累计成交数量（万股/万份/万张/万手）
  readonly amount: number; // 累计成交金额（万元）
}