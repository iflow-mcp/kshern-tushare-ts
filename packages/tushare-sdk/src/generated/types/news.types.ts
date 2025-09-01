// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：新闻资讯 - news 的参数类型
export interface NewsParams {
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly src?: string; // 新闻来源sina新浪财经
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：新闻资讯 - news 的返回实体类型
export interface NewsEntity {
  readonly datetime: string; // 时间
  readonly content: string; // 内容
  readonly title: string; // 标题
  readonly channels: string | null; // 分类
  readonly score: string | null; // 分值
}