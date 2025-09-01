// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股票技术因子 - stk_factor 的参数类型
export interface StkFactorParams {
  readonly ts_code?: string; // 股票代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly trade_date?: string; // 交易日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股票技术因子 - stk_factor 的返回实体类型
export interface StkFactorEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly close: number; // 收盘价
  readonly open: number; // 开盘价
  readonly high: number; // 最高价
  readonly low: number; // 最低价
  readonly pre_close: number; // 昨收价
  readonly change: number; // 涨跌额
  readonly pct_change: number; // 涨跌幅
  readonly vol: number; // 成交量 （手）
  readonly amount: number; // 成交额 （千元）
  readonly adj_factor: number; // 复权因子
  readonly open_hfq: number; // 开盘价后复权
  readonly open_qfq: number; // 开盘价前复权
  readonly close_hfq: number; // 收盘价后复权
  readonly close_qfq: number; // 收盘价前复权
  readonly high_hfq: number; // 最高价后复权
  readonly high_qfq: number; // 最高价前复权
  readonly low_hfq: number; // 最低价后复权
  readonly low_qfq: number; // 最低价前复权
  readonly pre_close_hfq: number; // 昨收价后复权
  readonly pre_close_qfq: number; // 昨收价前复权
  readonly macd_dif: number; // macd_diff
  readonly macd_dea: number; // macd_dea
  readonly macd: number; // macd
  readonly kdj_k: number; // KDJ_K
  readonly kdj_d: number; // KDJ_D
  readonly kdj_j: number; // KDJ_J
  readonly rsi_6: number; // RSI_6
  readonly rsi_12: number; // RSI_12
  readonly rsi_24: number; // RSI_24
  readonly boll_upper: number; // BOLL_UPPER
  readonly boll_mid: number; // BOLL_MID
  readonly boll_lower: number; // BOLL_LOWER
  readonly cci: number; // CCI
}