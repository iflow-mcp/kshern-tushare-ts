// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：全球数字货币列表 - coinlist 的参数类型
export interface CoinlistParams {
  readonly issue_date?: string; // 发行日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：全球数字货币列表 - coinlist 的返回实体类型
export interface CoinlistEntity {
  readonly coin: string; // 货币代码
  readonly en_name: string; // 英文名称
  readonly cn_name: string; // 中文名称
  readonly issue_date: string; // 发行日期
  readonly issue_price: number | null; // 发行价格（美元）
  readonly amount: number; // 发行总量
  readonly supply: number | null; // 流通总量
  readonly algo: string | null; // 算法原理
  readonly area: string | null; // 发行地区
  readonly desc: string | null; // 描述
  readonly labels: string | null; // 标签分类
}