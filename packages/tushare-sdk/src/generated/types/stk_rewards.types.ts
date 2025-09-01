// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：管理层薪酬和持股 - stk_rewards 的参数类型
export interface StkRewardsParams {
  readonly ts_code: string; // TS股票代码
  readonly end_date?: string; // 报告期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：管理层薪酬和持股 - stk_rewards 的返回实体类型
export interface StkRewardsEntity {
  readonly ts_code: string; // TS股票代码
  readonly ann_date: string; // 公告日期
  readonly end_date: string; // 报告期
  readonly name: string; // 姓名
  readonly title: string; // 职务
  readonly reward: number; // 报酬
  readonly hold_vol: number; // 持股数
}