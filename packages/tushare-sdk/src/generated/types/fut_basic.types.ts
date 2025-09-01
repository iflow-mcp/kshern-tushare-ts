// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：期货合约信息表 - fut_basic 的参数类型
export interface FutBasicParams {
  readonly exchange?: string; // 交易所代码
  readonly fut_type?: string; // 合约类型
  readonly ts_code?: string; // 合约代码
  readonly fut_code?: string; // 标准合约代码
  readonly list_date?: string; // 上市日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：期货合约信息表 - fut_basic 的返回实体类型
export interface FutBasicEntity {
  readonly ts_code: string;
  readonly symbol: string; // 交易代码
  readonly exchange: string; // 交易市场
  readonly name: string; // 中文简称
  readonly fut_code: string; // 合约产品代码
  readonly multiplier: number; // 合约乘数
  readonly trade_unit: string; // 交易计量单位
  readonly per_unit: number; // 交易单位(每手)
  readonly quote_unit: string; // 报价单位
  readonly quote_unit_desc: string; // 最小报价单位说明
  readonly d_mode_desc: string; // 交割方式说明
  readonly list_date: string; // 上市日期
  readonly delist_date: string; // 最后交易日期
  readonly d_month: string; // 交割月份
  readonly last_ddate: string; // 最后交割日
  readonly trade_time_desc: string | null; // 交易时间说明
}