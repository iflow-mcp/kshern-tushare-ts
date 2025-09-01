// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：财经日历 - eco_cal 的参数类型
export interface EcoCalParams {
  readonly date?: string; // 日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly currency?: string; // 货币代码
  readonly country?: string; // 国家
  readonly event?: string; // 事件
  readonly is_new?: string; // 是否最新
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：财经日历 - eco_cal 的返回实体类型
export interface EcoCalEntity {
  readonly date: string; // 日期
  readonly time: string; // 时间
  readonly currency: string; // 货币代码
  readonly country: string; // 国家
  readonly event: string; // 经济事件
  readonly value: string; // 今值
  readonly pre_value: string; // 前值
  readonly fore_value: string; // 预测值
}