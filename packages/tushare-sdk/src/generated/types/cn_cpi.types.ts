// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：居民消费价格指数 - cn_cpi 的参数类型
export interface CnCpiParams {
  readonly m?: string; // 月份（YYYYMM，下同），支持多个月份同时输入，逗号分隔
  readonly start_m?: string; // 开始月份
  readonly end_m?: string; // 结束月份
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：居民消费价格指数 - cn_cpi 的返回实体类型
export interface CnCpiEntity {
  readonly month: string; // 月份YYYYMM
  readonly nt_val: number; // 全国当月至
  readonly nt_yoy: number; // 全国同比（%）
  readonly nt_mom: number; // 全国环比（%）
  readonly nt_accu: number; // 全国累计值
  readonly town_val: number; // 城市当值月
  readonly town_yoy: number; // 城市同比（%）
  readonly town_mom: number; // 城市环比（%）
  readonly town_accu: number; // 城市累计值
  readonly cnt_val: number; // 农村当月值
  readonly cnt_yoy: number; // 农村同比（%）
  readonly cnt_mom: number; // 农村环比（%）
  readonly cnt_accu: number; // 农村累计值
}