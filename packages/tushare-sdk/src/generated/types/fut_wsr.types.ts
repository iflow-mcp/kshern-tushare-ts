// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：仓单日报 - fut_wsr 的参数类型
export interface FutWsrParams {
  readonly trade_date?: string; // 交易日期
  readonly symbol?: string; // 产品代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly exchange?: string; // 交易所代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：仓单日报 - fut_wsr 的返回实体类型
export interface FutWsrEntity {
  readonly trade_date: string; // 交易日期
  readonly symbol: string; // 产品代码
  readonly fut_name: string; // 产品名称
  readonly warehouse: string; // 仓库名称
  readonly wh_id: string | null; // 仓库编号
  readonly pre_vol: number; // 昨日仓单量
  readonly vol: number; // 今日仓单量
  readonly vol_chg: number; // 增减量
  readonly area: string | null; // 地区
  readonly year: string | null; // 年度
  readonly grade: string | null; // 等级
  readonly brand: string | null; // 品牌
  readonly place: string | null; // 产地
  readonly pd: number | null; // 升贴水
  readonly is_ct: string | null; // 是否折算仓单
  readonly unit: string; // 单位
  readonly exchange: string | null; // 交易所
}