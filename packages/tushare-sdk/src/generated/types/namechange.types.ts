// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股票曾用名 - namechange 的参数类型
export interface NamechangeParams {
  readonly ts_code?: string; // TS代码
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股票曾用名 - namechange 的返回实体类型
export interface NamechangeEntity {
  readonly ts_code: string; // TS代码
  readonly name: string; // 证券名称
  readonly start_date: string; // 开始日期
  readonly end_date: string; // 结束日期
  readonly ann_date: string; // 公告日期
  readonly change_reason: string; // 变更原因
}