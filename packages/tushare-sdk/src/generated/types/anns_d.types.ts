// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：全量公告 - anns_d 的参数类型
export interface AnnsDParams {
  readonly ts_code?: string; // 股票代码
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly title?: string; // 标题
  readonly limit?: string;
  readonly offset?: string;
}

// 中文注释：全量公告 - anns_d 的返回实体类型
export interface AnnsDEntity {
  readonly ann_date: string; // 公告日期
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票名称
  readonly title: string; // 标题
  readonly url: string; // URL
  readonly rec_time: string | null; // 发布时间
}