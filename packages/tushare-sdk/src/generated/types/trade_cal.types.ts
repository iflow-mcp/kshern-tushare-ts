// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：交易日历 - trade_cal 的参数类型
export interface TradeCalParams {
  readonly exchange?: string; // 交易所 SSE上交所 SZSE深交所
  readonly cal_date?: string; // 日历日期
  readonly start_date?: string;
  readonly end_date?: string;
  readonly is_open?: string; // 是否交易 0休市 1交易
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：交易日历 - trade_cal 的返回实体类型
export interface TradeCalEntity {
  readonly exchange: string; // 交易所 SSE上交所 SZSE深交所
  readonly cal_date: string; // 日历日期
  readonly is_open: string; // 是否交易 0休市 1交易
  readonly pretrade_date: string; // 上一个交易日
}