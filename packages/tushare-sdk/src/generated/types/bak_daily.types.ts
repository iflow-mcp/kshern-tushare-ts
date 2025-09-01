// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：备用行情 - bak_daily 的参数类型
export interface BakDailyParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：备用行情 - bak_daily 的返回实体类型
export interface BakDailyEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly name: string; // 股票名称
  readonly pct_change: number; // 涨跌幅
  readonly close: number; // 收盘价
  readonly change: number; // 涨跌额
  readonly open: number; // 开盘价
  readonly high: number; // 最高价
  readonly low: number; // 最低价
  readonly pre_close: number; // 昨收价
  readonly vol_ratio: number; // 量比
  readonly turn_over: number; // 换手率
  readonly swing: number; // 振幅
  readonly vol: number; // 成交量
  readonly amount: number; // 成交额
  readonly selling: number; // 内盘
  readonly buying: number; // 外盘
  readonly total_share: number; // 总股本(万)
  readonly float_share: number; // 流通股本(万)
  readonly pe: number; // 市盈(动)
  readonly industry: string; // 所属行业
  readonly area: string; // 所属地域
  readonly float_mv: number; // 流通市值
  readonly total_mv: number; // 总市值
  readonly avg_price: number; // 平均价
  readonly strength: number; // 强弱度(%)
  readonly activity: number; // 活跃度(%)
  readonly avg_turnover: number; // 笔换手
  readonly attack: number; // 攻击波(%)
  readonly interval_3: number; // 近3月涨幅
  readonly interval_6: number; // 近6月涨幅
}