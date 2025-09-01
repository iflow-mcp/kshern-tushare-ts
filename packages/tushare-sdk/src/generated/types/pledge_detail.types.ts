// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股权质押明细 - pledge_detail 的参数类型
export interface PledgeDetailParams {
  readonly ts_code: string; // 股票代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股权质押明细 - pledge_detail 的返回实体类型
export interface PledgeDetailEntity {
  readonly ts_code: string; // TS股票代码
  readonly ann_date: string; // 公告日期
  readonly holder_name: string; // 股东名称
  readonly holder_type: string | null; // 股东类型
  readonly pledge_amount: number; // 质押数量
  readonly start_date: string; // 质押开始日期
  readonly end_date: string; // 质押结束日期
  readonly is_release: string; // 是否已解押
  readonly release_date: string; // 解押日期
  readonly pledgor: string; // 质押方
  readonly holding_amount: number; // 持股总数
  readonly pledged_amount: number; // 质押总数
  readonly p_total_ratio: number; // 本次质押占总股本比例
  readonly h_total_ratio: number; // 持股总数占总股本比例
  readonly is_buyback: string; // 是否回购
  readonly desc: string | null; // 备注
}