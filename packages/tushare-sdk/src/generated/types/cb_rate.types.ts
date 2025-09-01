// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：可转债票面利率 - cb_rate 的参数类型
export interface CbRateParams {
  readonly ts_code?: string; // 转债代码，支持多值输入
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：可转债票面利率 - cb_rate 的返回实体类型
export interface CbRateEntity {
  readonly ts_code: string; // 转债代码
  readonly rate_freq: number | null; // 付息频率(次/年)
  readonly rate_start_date: string | null; // 纯债价值
  readonly rate_end_date: string | null; // 纯债溢价率（%）
  readonly coupon_rate: number | null; // 票面利率(%)
}