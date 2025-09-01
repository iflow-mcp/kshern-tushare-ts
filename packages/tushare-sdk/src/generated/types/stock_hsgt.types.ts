// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：沪深港通股票列表 - stock_hsgt 的参数类型
export interface StockHsgtParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期（格式：YYYYMMDD）
  readonly type?: string; // 类型
  readonly start_date?: string; // 开始时间
  readonly end_date?: string; // 结束时间
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：沪深港通股票列表 - stock_hsgt 的返回实体类型
export interface StockHsgtEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly type: string; // 类型
  readonly name: string; // 股票名称
  readonly type_name: string; // 类型名称
}