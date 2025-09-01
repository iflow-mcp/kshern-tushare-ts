// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：全球数字货币交易所 - coinexchanges 的参数类型
export interface CoinexchangesParams {
  readonly exchange?: string; // 交易所
  readonly area_code?: string; // 地区
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：全球数字货币交易所 - coinexchanges 的返回实体类型
export interface CoinexchangesEntity {
  readonly exchange: string; // 交易所代码
  readonly name: string; // 交易所名称
  readonly pairs: number; // 交易对数量
  readonly area_code: string; // 所在地区代码
  readonly area: string | null; // 所在地区
  readonly coin_trade: string; // 支持现货交易
  readonly fut_trade: string; // 支持期货交易
  readonly oct_trade: string; // 支持场外交易
  readonly deep_share: string | null; // 支持共享交易深度
  readonly mineable: string | null; // 支持挖矿交易
  readonly desc: string | null; // 交易所简介
  readonly website: string | null; // 交易所官网
  readonly twitter: string | null; // 交易所twitter
  readonly facebook: string | null; // 交易所facebook
  readonly weibo: string | null; // 交易所weibo
}