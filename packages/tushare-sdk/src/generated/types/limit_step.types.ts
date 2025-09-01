// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：连板天梯 - limit_step 的参数类型
export interface LimitStepParams {
  readonly trade_date?: string; // 交易日期(格式：YYYYMMDD，下同)
  readonly ts_code?: string; // 股票代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly nums?: string; // 连板次数
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：连板天梯 - limit_step 的返回实体类型
export interface LimitStepEntity {
  readonly ts_code: string; // 代码
  readonly name: string; // 名称
  readonly trade_date: string; // 交易日期
  readonly nums: string; // 连板次数
}