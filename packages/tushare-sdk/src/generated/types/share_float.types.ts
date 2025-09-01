// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：限售股解禁 - share_float 的参数类型
export interface ShareFloatParams {
  readonly ts_code?: string; // TS股票代码
  readonly ann_date?: string; // 公告日期
  readonly float_date?: string; // 解禁日期
  readonly start_date?: string; // 解禁开始日期
  readonly end_date?: string; // 解禁结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：限售股解禁 - share_float 的返回实体类型
export interface ShareFloatEntity {
  readonly ts_code: string; // TS代码
  readonly ann_date: string; // 公告日期
  readonly float_date: string; // 解禁日期
  readonly float_share: number; // 流通股份
  readonly float_ratio: number; // 流通股份占总股本比率
  readonly holder_name: string; // 股东名称
  readonly share_type: string; // 股份类型
}