// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：北交所新旧代码映射 - bse_mapping 的参数类型
export interface BseMappingParams {
  readonly o_code?: string; // 旧代码
  readonly n_code?: string; // 新代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：北交所新旧代码映射 - bse_mapping 的返回实体类型
export interface BseMappingEntity {
  readonly name: string; // 股票代码
  readonly o_code: string; // 原代码
  readonly n_code: string; // 新代码
  readonly list_date: string; // 上市日期
}