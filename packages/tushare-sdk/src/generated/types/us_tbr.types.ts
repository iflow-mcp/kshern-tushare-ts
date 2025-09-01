// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：短期国债利率 - us_tbr 的参数类型
export interface UsTbrParams {
  readonly date?: string; // 日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly fields?: string; // 指定字段
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：短期国债利率 - us_tbr 的返回实体类型
export interface UsTbrEntity {
  readonly date: string; // 日期
  readonly w4_bd: number; // 4周银行折现收益率
  readonly w4_ce: number; // 4周票面利率
  readonly w8_bd: number; // 8周银行折现收益率
  readonly w8_ce: number; // 8周票面利率
  readonly w13_bd: number; // 13周银行折现收益率
  readonly w13_ce: number; // 13周票面利率
  readonly w26_bd: number; // 26周银行折现收益率
  readonly w26_ce: number; // 26周票面利率
  readonly w52_bd: number; // 52周银行折现收益率
  readonly w52_ce: number; // 52周票面利率
}