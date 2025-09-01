// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：新闻联播 - cctv_news 的参数类型
export interface CctvNewsParams {
  readonly date?: string; // 开始时间
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：新闻联播 - cctv_news 的返回实体类型
export interface CctvNewsEntity {
  readonly date: string; // 日期
  readonly title: string; // 标题
  readonly content: string; // 内容
}