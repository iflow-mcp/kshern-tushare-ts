// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：IPO新股列表 - new_share 的参数类型
export interface NewShareParams {
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：IPO新股列表 - new_share 的返回实体类型
export interface NewShareEntity {
  readonly ts_code: string; // TS股票代码
  readonly sub_code: string; // 申购代码
  readonly name: string; // 名称
  readonly ipo_date: string; // 上网发行日期
  readonly issue_date: string; // 上市日期
  readonly amount: number; // 发行总量（万股）
  readonly market_amount: number; // 上网发行总量（万股）
  readonly price: number; // 发行价格
  readonly pe: number; // 市盈率
  readonly limit_amount: number; // 个人申购上限（万股）
  readonly funds: number; // 募集资金（亿元）
  readonly ballot: number; // 中签率
}