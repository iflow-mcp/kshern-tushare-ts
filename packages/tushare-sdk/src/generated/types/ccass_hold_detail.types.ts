// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：中央结算系统持股明细 - ccass_hold_detail 的参数类型
export interface CcassHoldDetailParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly hk_code?: string; // 港交所股份代码
  readonly offset?: string; // 开始行数
  readonly limit?: string; // 每页最大行数
}

// 中文注释：中央结算系统持股明细 - ccass_hold_detail 的返回实体类型
export interface CcassHoldDetailEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 股票代号
  readonly name: string; // 股票名称
  readonly col_participant_id: string; // 参与者编号
  readonly col_participant_name: string; // 机构名称
  readonly col_shareholding: string; // 持股量(股)
  readonly col_shareholding_percent: string; // 占已发行股份/权证/单位百分比(%)
}