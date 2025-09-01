// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：行业资金流向（THS） - moneyflow_ind_ths 的参数类型
export interface MoneyflowIndThsParams {
  readonly ts_code?: string; // 代码
  readonly trade_date?: string; // 交易日期(格式：YYYYMMDD，下同)
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：行业资金流向（THS） - moneyflow_ind_ths 的返回实体类型
export interface MoneyflowIndThsEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 板块代码
  readonly industry: string; // 板块名称
  readonly lead_stock: string; // 领涨股票名称
  readonly close: number; // 收盘指数
  readonly pct_change: number; // 指数涨跌幅
  readonly company_num: number; // 公司数量
  readonly pct_change_stock: number; // 领涨股涨跌幅
  readonly close_price: number; // 领涨股最新价
  readonly net_buy_amount: number; // 流入资金(元)
  readonly net_sell_amount: number; // 流出资金(元)
  readonly net_amount: number; // 净额(元)
}