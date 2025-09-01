// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：分红送股 - dividend 的参数类型
export interface DividendParams {
  readonly ts_code?: string; // TS代码
  readonly ann_date?: string; // 公告日（格式：YYYYMMDD，下同）
  readonly end_date?: string; // 分红年度
  readonly record_date?: string; // 股权登记日期
  readonly ex_date?: string; // 除权除息日
  readonly imp_ann_date?: string; // 实施公告日
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：分红送股 - dividend 的返回实体类型
export interface DividendEntity {
  readonly ts_code: string; // TS代码
  readonly end_date: string; // 分送年度
  readonly ann_date: string; // 预案公告日（董事会）
  readonly div_proc: string; // 实施进度
  readonly stk_div: number; // 每股送转
  readonly stk_bo_rate: number; // 每股送股比例
  readonly stk_co_rate: number; // 每股转增比例
  readonly cash_div: number; // 每股分红（税后）
  readonly cash_div_tax: number; // 每股分红（税前）
  readonly record_date: string; // 股权登记日
  readonly ex_date: string; // 除权除息日
  readonly pay_date: string; // 派息日
  readonly div_listdate: string; // 红股上市日
  readonly imp_ann_date: string; // 实施公告日
  readonly base_date: string | null; // 基准日
  readonly base_share: number | null; // 实施基准股本（万）
  readonly update_flag: string | null; // 是否变更过（1表示变更）
}