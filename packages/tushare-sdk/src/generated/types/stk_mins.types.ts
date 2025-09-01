// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股票基金指数es分钟 - stk_mins 的参数类型
export interface StkMinsParams {
  readonly ts_code: string; // ts_code
  readonly freq: string; // 分钟频度
  readonly start_date?: string;
  readonly end_date?: string; // 结束时间
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股票基金指数es分钟 - stk_mins 的返回实体类型
export interface StkMinsEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_time: string; // 交易日期
  readonly close: number; // 收盘价
  readonly open: number; // 开盘价
  readonly high: number; // 最高价
  readonly low: number; // 最低价
  readonly vol: number; // 成交量
  readonly amount: number; // 成交额
  readonly freq: string | null; // 频率
  readonly exchange: string | null; // 交易所
  readonly vwap: number | null; // 平均价
}