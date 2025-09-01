// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：货币供应量 - cn_m 的参数类型
export interface CnMParams {
  readonly m?: string; // 月度（202001表示，2020年1月）
  readonly start_m?: string; // 开始月度
  readonly end_m?: string; // 结束月度
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：货币供应量 - cn_m 的返回实体类型
export interface CnMEntity {
  readonly month: string; // 月份YYYYMM
  readonly m0: number; // M0（亿元）
  readonly m0_yoy: number; // M0同比（%）
  readonly m0_mom: number; // M0环比（%）
  readonly m1: number; // M1（亿元）
  readonly m1_yoy: number; // M1同比（%）
  readonly m1_mom: number; // M1环比（%）
  readonly m2: number; // M2（亿元）
  readonly m2_yoy: number; // M2同比（%）
  readonly m2_mom: number; // M2环比（%）
}