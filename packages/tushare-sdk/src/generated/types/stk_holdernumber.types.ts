// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股东户数 - stk_holdernumber 的参数类型
export interface StkHoldernumberParams {
  readonly ts_code?: string; // TS股票代码
  readonly ann_date?: string; // 公告日期
  readonly enddate?: string; // 截止日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股东户数 - stk_holdernumber 的返回实体类型
export interface StkHoldernumberEntity {
  readonly ts_code: string; // TS股票代码
  readonly ann_date: string; // 公告日期
  readonly end_date: string; // 截止日期
  readonly holder_nums: number | null; // 股东户数
  readonly holder_num: number; // 股东总户数（A+B）
}