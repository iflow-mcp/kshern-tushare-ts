// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：GDP - cn_gdp 的参数类型
export interface CnGdpParams {
  readonly q?: string; // 季度
  readonly start_q?: string; // 开始季度
  readonly end_q?: string; // 结束季度
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：GDP - cn_gdp 的返回实体类型
export interface CnGdpEntity {
  readonly quarter: string; // 季度
  readonly gdp: number; // GDP累计值（亿元）
  readonly gdp_yoy: number; // 当季同比增速（%）
  readonly pi: number; // 第一产业累计值（亿元）
  readonly pi_yoy: number; // 第一产业同比增速（%）
  readonly si: number; // 第二产业累计值（亿元）
  readonly si_yoy: number; // 第二产业同比增速（%）
  readonly ti: number; // 第三产业累计值（亿元）
  readonly ti_yoy: number; // 第三产业同比增速（%）
}