// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：可转债转股价变动 - cb_price_chg 的参数类型
export interface CbPriceChgParams {
  readonly ts_code: string; // 转债代码，支持多值输入
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：可转债转股价变动 - cb_price_chg 的返回实体类型
export interface CbPriceChgEntity {
  readonly ts_code: string; // 转债代码
  readonly bond_short_name: string; // 转债简称
  readonly publish_date: string; // 公告日期
  readonly change_date: string; // 变动日期
  readonly convert_price_initial: number; // 初始转股价格
  readonly convertprice_bef: number; // 修正前转股价格
  readonly convertprice_aft: number; // 修正后转股价格
}