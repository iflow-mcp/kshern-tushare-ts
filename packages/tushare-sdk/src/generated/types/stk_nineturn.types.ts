// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：神奇9转指标 - stk_nineturn 的参数类型
export interface StkNineturnParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期
  readonly freq?: string; // 频率(日daily,分钟60min)
  readonly start_date?: string; // 开始时间
  readonly end_date?: string; // 结束时间
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：神奇9转指标 - stk_nineturn 的返回实体类型
export interface StkNineturnEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly freq: string; // 频率(日daily,分钟60min)
  readonly open: number; // 开盘价
  readonly high: number; // 最高价
  readonly low: number; // 最低价
  readonly close: number; // 收盘价
  readonly vol: number; // 成交量
  readonly amount: number; // 成交额
  readonly up_count: number; // 上九转计数
  readonly down_count: number; // 下九转计数
  readonly nine_up_turn: string; // 是否上九转)+9表示上九转
  readonly nine_down_turn: string; // 是否下九转-9表示下九转
}