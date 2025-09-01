// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：业绩预告 - forecast 的参数类型
export interface ForecastParams {
  readonly ts_code?: string; // 股票代码
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly period?: string; // 报告期
  readonly type?: string; // 预告类型
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：业绩预告 - forecast 的返回实体类型
export interface ForecastEntity {
  readonly ts_code: string; // TS股票代码
  readonly ann_date: string; // 公告日期
  readonly end_date: string; // 报告期
  readonly type: string; // 业绩预告类型
  readonly p_change_min: number; // 预告净利润变动幅度下限（%）
  readonly p_change_max: number; // 预告净利润变动幅度上限（%）
  readonly net_profit_min: number; // 预告净利润下限（万元）
  readonly net_profit_max: number; // 预告净利润上限（万元）
  readonly last_parent_net: number; // 上年同期归属母公司净利润
  readonly notice_times: number | null; // 公布次数
  readonly first_ann_date: string; // 首次公告日
  readonly summary: string; // 业绩预告摘要
  readonly change_reason: string; // 业绩变动原因
  readonly update_flag: string; // 更新标志
}