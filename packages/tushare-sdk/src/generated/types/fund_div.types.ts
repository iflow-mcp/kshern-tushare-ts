// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：公募基金分红 - fund_div 的参数类型
export interface FundDivParams {
  readonly ann_date?: string; // 公告日
  readonly ex_date?: string; // 公告日
  readonly pay_date?: string; // 公告日
  readonly ts_code?: string; // 公告日
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：公募基金分红 - fund_div 的返回实体类型
export interface FundDivEntity {
  readonly ts_code: string; // TS代码
  readonly ann_date: string; // 公告日期
  readonly imp_anndate: string; // 分红实施公告日
  readonly base_date: string; // 分配收益基准日
  readonly div_proc: string; // 方案进度
  readonly record_date: string; // 权益登记日
  readonly ex_date: string; // 除息日
  readonly pay_date: string; // 派息日
  readonly earpay_date: string; // 收益支付日
  readonly net_ex_date: string; // 净值除权日
  readonly div_cash: number; // 每股派息(元)
  readonly base_unit: number; // 基准基金份额(万份)
  readonly ear_distr: number; // 可分配收益(元)
  readonly ear_amount: number; // 收益分配金额(元)
  readonly account_date: string; // 红利再投资到账日
  readonly base_year: string; // 份额基准年度
  readonly update_flag: string | null; // 更新标识
}