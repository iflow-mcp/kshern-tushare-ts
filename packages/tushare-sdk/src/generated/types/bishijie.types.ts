// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：币世界 - bishijie 的参数类型
export interface BishijieParams {
  readonly start_date: string; // 开始时间
  readonly end_date: string; // 结束时间
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：币世界 - bishijie 的返回实体类型
export interface BishijieEntity {
  readonly title: string; // 标题
  readonly content: string; // 内容
  readonly type: string; // 类型
  readonly url: string; // URL
  readonly datetime: string; // 时间
}