// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：前十大流通股东 - top10_floatholders 的参数类型
export interface Top10FloatholdersParams {
  readonly ts_code?: string; // TS代码
  readonly period?: string; // 报告期
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 报告期开始日期
  readonly end_date?: string; // 报告期结束日期
  readonly offset?: string;
  readonly limit?: string;
  readonly hold_type?: string;
}

// 中文注释：前十大流通股东 - top10_floatholders 的返回实体类型
export interface Top10FloatholdersEntity {
  readonly ts_code: string; // TS股票代码
  readonly ann_date: string; // 公告日期
  readonly end_date: string; // 报告期
  readonly holder_name: string; // 股东名称
  readonly hold_amount: number; // 持有数量
  readonly hold_ratio: number; // 占总股本比例(%)
  readonly hold_float_ratio: number; // 占流通股本比例(%)
  readonly hold_change: number; // 持股变动
  readonly holder_type: string; // 股东性质
}