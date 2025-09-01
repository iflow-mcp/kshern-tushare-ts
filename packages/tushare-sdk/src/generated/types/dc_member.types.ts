// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：东方财富板块成分 - dc_member 的参数类型
export interface DcMemberParams {
  readonly trade_date?: string; // 交易日期（YYYYMMDD格式）
  readonly ts_code?: string; // 板块指数代码
  readonly con_code?: string; // 成分股票代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：东方财富板块成分 - dc_member 的返回实体类型
export interface DcMemberEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 概念代码
  readonly con_code: string; // 成分代码
  readonly name: string; // 成分股名称
}