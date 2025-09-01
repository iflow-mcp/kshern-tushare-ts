// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：上证E互动 - irm_qa_sh 的参数类型
export interface IrmQaShParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期（格式：YYYYMMDD，下同）
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly pub_start?: string; // 发布开始时间(格式：2025-06-03 16:43:03)
  readonly pub_end?: string; // 发布结束时间
  readonly offset?: string;
  readonly limit?: string;
}

// 中文注释：上证E互动 - irm_qa_sh 的返回实体类型
export interface IrmQaShEntity {
  readonly ts_code: string; // 股票代码
  readonly name: string; // 公司名称
  readonly trade_date: string; // 日期
  readonly q: string; // 问题
  readonly a: string; // 回复
  readonly pub_time: string; // 回复时间
}