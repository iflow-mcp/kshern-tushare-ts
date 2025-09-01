// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：大宗交易明细 - bond_blk_detail 的参数类型
export interface BondBlkDetailParams {
  readonly ts_code?: string; // 债券代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly offset?: string;
  readonly limit?: string;
}

// 中文注释：大宗交易明细 - bond_blk_detail 的返回实体类型
export interface BondBlkDetailEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 债券代码
  readonly name: string; // 债券名称
  readonly price: number; // 成交价（元）
  readonly vol: number; // 成交数量（万股/万份/万张/万手）
  readonly amount: number; // 成交金额（万元）
  readonly buy_dp: string; // 买方营业部
  readonly sell_dp: string; // 卖方营业部
}