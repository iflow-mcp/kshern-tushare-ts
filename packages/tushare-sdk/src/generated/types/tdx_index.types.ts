// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：通达信板块信息 - tdx_index 的参数类型
export interface TdxIndexParams {
  readonly ts_code?: string; // 板块代码：xxxxxx.TDX
  readonly trade_date?: string; // 交易日期
  readonly idx_type?: string; // 板块类型：概念板块、行业板块、风格板块、地域板块
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：通达信板块信息 - tdx_index 的返回实体类型
export interface TdxIndexEntity {
  readonly ts_code: string; // 板块代码
  readonly trade_date: string; // 交易日期
  readonly name: string; // 板块名称
  readonly idx_type: string; // 板块类型
  readonly idx_count: number; // 成分个数
  readonly total_share: number; // 总股本(亿)
  readonly float_share: number; // 流通股(亿)
  readonly total_mv: number; // 总市值(亿)
  readonly float_mv: number; // 流通市值(亿)
}