// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：温州民间借贷利率 - wz_index 的参数类型
export interface WzIndexParams {
  readonly date?: string; // 日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：温州民间借贷利率 - wz_index 的返回实体类型
export interface WzIndexEntity {
  readonly date: string; // 日期
  readonly comp_rate: number; // 温州民间融资综合利率指数
  readonly center_rate: number; // 民间借贷服务中心利率
  readonly micro_rate: number; // 小额贷款公司放款利率
  readonly cm_rate: number; // 民间资本管理公司融资价格
  readonly sdb_rate: number; // 社会直接借贷利率
  readonly om_rate: number; // 其他市场主体利率
  readonly aa_rate: number; // 农村互助会互助金费率
  readonly m1_rate: number; // 温州地区民间借贷分期限利率（一月期）
  readonly m3_rate: number; // 温州地区民间借贷分期限利率（三月期）
  readonly m6_rate: number; // 温州地区民间借贷分期限利率（六月期）
  readonly m12_rate: number; // 温州地区民间借贷分期限利率（一年期）
  readonly long_rate: number; // 温州地区民间借贷分期限利率（长期）
}