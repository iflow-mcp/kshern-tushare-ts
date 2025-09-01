// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：公募基金净值 - fund_nav 的参数类型
export interface FundNavParams {
  readonly ts_code?: string; // TS基金代码
  readonly nav_date?: string; // 净值日期
  readonly offset?: number;
  readonly limit?: number;
  readonly market?: string; // E场内O场外
  readonly start_date?: string; // 净值开始日期
  readonly end_date?: string; // 净值结束日期
}

// 中文注释：公募基金净值 - fund_nav 的返回实体类型
export interface FundNavEntity {
  readonly ts_code: string; // TS代码
  readonly ann_date: string; // 公告日期
  readonly nav_date: string; // 截止日期
  readonly unit_nav: number; // 单位净值
  readonly accum_nav: number; // 累计净值
  readonly accum_div: number; // 累计分红
  readonly net_asset: number; // 资产净值
  readonly total_netasset: number; // 合计资产净值
  readonly adj_nav: number; // 复权单位净值
  readonly update_flag: string; // 更新标识
}