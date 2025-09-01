// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：期权合约信息 - opt_basic 的参数类型
export interface OptBasicParams {
  readonly ts_code?: string; // TSCODE
  readonly exchange?: string; // 交易所代码
  readonly opt_code?: string; // 标准合约代码
  readonly call_put?: string; // 期权类型
  readonly name?: string; // 合约名称
  readonly offset?: number;
  readonly limit?: number;
}

// 中文注释：期权合约信息 - opt_basic 的返回实体类型
export interface OptBasicEntity {
  readonly ts_code: string; // TS代码
  readonly exchange: string; // 交易市场
  readonly name: string; // 合约名称
  readonly per_unit: number; // 合约单位
  readonly opt_code: string; // 标准合约代码
  readonly opt_type: string; // 合约类型
  readonly call_put: string; // 期权类型
  readonly exercise_type: string; // 行权方式
  readonly exercise_price: number; // 行权价格
  readonly s_month: string; // 结算月
  readonly maturity_date: string; // 到期日
  readonly list_price: number; // 挂牌基准价
  readonly list_date: string; // 开始交易日期
  readonly delist_date: string; // 最后交易日期
  readonly last_edate: string; // 最后行权日期
  readonly last_ddate: string; // 最后交割日期
  readonly quote_unit: string; // 报价单位
  readonly min_price_chg: string; // 最小价格波幅
}