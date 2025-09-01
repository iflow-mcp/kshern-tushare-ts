// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：Twitter大V数据 - twitter_kol 的参数类型
export interface TwitterKolParams {
  readonly start_date: string; // 开始时间
  readonly end_date: string; // 结束时间
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：Twitter大V数据 - twitter_kol 的返回实体类型
export interface TwitterKolEntity {
  readonly id: number; // 记录ID
  readonly account_id: number; // 账号ID
  readonly account: string | null; // 账号
  readonly nickname: string | null; // 大V昵称
  readonly avatar: string | null; // 头像
  readonly content_id: number; // 类容ID
  readonly content: string; // 内容
  readonly is_retweet: number; // 是否转发
  readonly retweet_content: string; // 转发内容
  readonly media: string; // 附件
  readonly posted_at: number; // 发布时间戳
  readonly content_translation: string; // 内容翻译
  readonly str_posted_at: string; // 发布时间，根据posted_at转换而来
  readonly create_at: string; // 采集时间
}