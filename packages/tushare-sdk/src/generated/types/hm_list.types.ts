// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：游资名录 - hm_list 的参数类型
export interface HmListParams {
  readonly name?: string; // 游资名称
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：游资名录 - hm_list 的返回实体类型
export interface HmListEntity {
  readonly name: string;
  readonly desc: string; // 描述
  readonly orgs: string; // 关联机构
}