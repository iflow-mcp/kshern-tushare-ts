// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：交易所交易对（新） - coin_pair 的参数类型
export interface CoinPairParams {
  readonly exchange?: string; // 交易所
  readonly ts_code?: string; // 交易对代码
  readonly status?: string;
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：交易所交易对（新） - coin_pair 的返回实体类型
export interface CoinPairEntity {
  readonly exchange: string; // 交易所
  readonly symbol: string; // 交易对
  readonly is_contract: string; // 是否合约
  readonly status: string; // 状态Y可用N不可用
  readonly base_coin: string;
  readonly price_coin: string;
  readonly listing: string;
  readonly delivery: string;
  readonly create_time: string;
}