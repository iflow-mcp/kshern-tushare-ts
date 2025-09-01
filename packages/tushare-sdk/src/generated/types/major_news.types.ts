// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：新闻通讯 - major_news 的参数类型
export interface MajorNewsParams {
  readonly src?: string; // 新闻来源
  readonly start_date?: string; // 新闻发布开始时间
  readonly end_date?: string; // 新闻发布结束时间
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：新闻通讯 - major_news 的返回实体类型
export interface MajorNewsEntity {
  readonly title: string; // 标题
  readonly content: string | null; // 内容
  readonly pub_time: string; // 发布时间
  readonly src: string; // 来源网站
  readonly url: string; // 原文链接
}