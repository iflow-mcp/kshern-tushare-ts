// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：中央结算系统持股汇总 - ccass_hold 的参数类型
export interface CcassHoldParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly type?: string; // 类型
  readonly hk_hold?: string; // 港交所代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：中央结算系统持股汇总 - ccass_hold 的返回实体类型
export interface CcassHoldEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 股票代号
  readonly name: string; // 股票名称
  readonly shareholding: string; // 于中央结算系统的持股量(股)
  readonly hold_nums: string; // 参与者数目（个）
  readonly hold_ratio: string; // 占于上交所/深交所上市及交易的A股总数的百分比（%）
}