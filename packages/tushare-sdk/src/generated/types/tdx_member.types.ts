// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：通达信板块成分 - tdx_member 的参数类型
export interface TdxMemberParams {
  readonly ts_code?: string; // 板块代码
  readonly trade_date?: string; // 交易日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：通达信板块成分 - tdx_member 的返回实体类型
export interface TdxMemberEntity {
  readonly ts_code: string; // 板块代码
  readonly trade_date: string; // 交易日期
  readonly con_code: string; // 成分股票代码
  readonly con_name: string; // 成分股票名称
}