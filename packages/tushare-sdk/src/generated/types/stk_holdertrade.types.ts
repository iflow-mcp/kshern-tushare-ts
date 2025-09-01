// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股东增减持 - stk_holdertrade 的参数类型
export interface StkHoldertradeParams {
  readonly ts_code?: string; // TS股票代码
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly trade_type?: string; // 交易类型IN增持DE减持
  readonly holder_type?: string; // 股东类型G高管C公司P个人
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股东增减持 - stk_holdertrade 的返回实体类型
export interface StkHoldertradeEntity {
  readonly ts_code: string; // TS代码
  readonly ann_date: string; // 公告日期
  readonly holder_name: string; // 股东名称
  readonly holder_type: string; // 股东类型G高管P个人C公司
  readonly in_de: string; // 类型IN增持DE减持
  readonly change_vol: number; // 变动数量
  readonly change_ratio: number; // 占流通比例（%）
  readonly after_share: number; // 变动后持股
  readonly after_ratio: number; // 变动后占流通比例（%）
  readonly avg_price: number; // 平均价格
  readonly total_share: number; // 持股总数
  readonly begin_date: string | null; // 增减持开始日期
  readonly close_date: string | null; // 增减持结束日期
}