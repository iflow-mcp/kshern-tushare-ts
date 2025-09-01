// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：交易所交易费率 - coinfees 的参数类型
export interface CoinfeesParams {
  readonly exchange: string; // 交易所
  readonly asset_type?: string; // 交易类别coin币交易 future期货交易
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：交易所交易费率 - coinfees 的返回实体类型
export interface CoinfeesEntity {
  readonly exchange: string; // 交易所
  readonly level: string; // 交易级别和类型
  readonly maker_fee: number; // 挂单费率
  readonly taker_fee: number; // 吃单费率
  readonly asset_type: string; // 资产类别 coin币交易 future期货交易
  readonly start_date: string | null; // 费率开始执行日期
  readonly end_date: string | null; // 本次费率失效日期
}