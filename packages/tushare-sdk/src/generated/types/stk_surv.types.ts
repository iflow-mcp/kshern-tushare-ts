// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：机构调研表 - stk_surv 的参数类型
export interface StkSurvParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 调研日期
  readonly start_date?: string; // 调研开始日期
  readonly end_date?: string; // 调研结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：机构调研表 - stk_surv 的返回实体类型
export interface StkSurvEntity {
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票名称
  readonly surv_date: string; // 调研日期
  readonly fund_visitors: string; // 机构参与人员
  readonly rece_place: string; // 接待地点
  readonly rece_mode: string; // 接待方式
  readonly rece_org: string; // 接待的公司
  readonly org_type: string; // 接待公司类型
  readonly comp_rece: string; // 上市公司接待人员
  readonly content: string | null; // 调研内容
}