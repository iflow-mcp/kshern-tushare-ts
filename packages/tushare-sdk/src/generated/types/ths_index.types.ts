// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：同花顺板块指数 - ths_index 的参数类型
export interface ThsIndexParams {
  readonly ts_code?: string; // 指数代码
  readonly exchange?: string; // 市场类型A-a股票 HK-港股 US-美股
  readonly type?: string; // 指数类型 N-板块指数 S-同花顺特色指数
  readonly name?: string;
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：同花顺板块指数 - ths_index 的返回实体类型
export interface ThsIndexEntity {
  readonly ts_code: string; // 代码
  readonly name: string; // 名称
  readonly count: number; // 成分个数
  readonly exchange: string; // 交易所
  readonly list_date: string; // 上市日期
  readonly type: string; // N概念指数S特色指数
}