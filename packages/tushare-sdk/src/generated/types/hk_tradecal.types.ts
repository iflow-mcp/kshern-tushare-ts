// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：港股交易日历 - hk_tradecal 的参数类型
export interface HkTradecalParams {
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly is_open?: string; // 是否交易 '0'休市 '1'交易
  readonly exchange?: string;
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：港股交易日历 - hk_tradecal 的返回实体类型
export interface HkTradecalEntity {
  readonly cal_date: string; // 日历日期
  readonly is_open: number; // 是否交易 '0'休市 '1'交易
  readonly pretrade_date: string; // 上一个交易日
}