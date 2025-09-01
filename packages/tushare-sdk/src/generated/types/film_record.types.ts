// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：全国电影剧本备案数据 - film_record 的参数类型
export interface FilmRecordParams {
  readonly ann_date?: string; // 公布日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：全国电影剧本备案数据 - film_record 的返回实体类型
export interface FilmRecordEntity {
  readonly rec_no: string; // 备案号
  readonly film_name: string; // 影片名称
  readonly rec_org: string; // 备案单位
  readonly script_writer: string; // 编剧
  readonly rec_result: string; // 备案结果
  readonly rec_area: string; // 备案地
  readonly classified: string; // 影片分类
  readonly date_range: string; // 备案日期
  readonly ann_date: string; // 备案结果发布时间
}