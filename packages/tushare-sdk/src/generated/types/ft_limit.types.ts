// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：合约涨跌停价格（盘前） - ft_limit 的参数类型
export interface FtLimitParams {
  readonly ts_code?: string; // 合约代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly cont?: string; // 合约代码（例如：cont='CU')
  readonly exchange?: string; // 交易所代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：合约涨跌停价格（盘前） - ft_limit 的返回实体类型
export interface FtLimitEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // TS股票代码
  readonly name: string; // 合约名称
  readonly up_limit: number; // 涨停价
  readonly down_limit: number; // 跌停价
  readonly m_ratio: number; // 最低交易保证金率
  readonly cont: string; // 合约代码
  readonly exchange: string; // 交易所代码
}