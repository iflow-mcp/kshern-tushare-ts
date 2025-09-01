// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：申万行业成分构成 - index_member_all 的参数类型
export interface IndexMemberAllParams {
  readonly l1_code?: string; // 一级代码
  readonly l2_code?: string; // 二级代码
  readonly l3_code?: string; // 三级代码
  readonly is_new?: string; // 是否最新
  readonly ts_code?: string; // 股票代码
  readonly src?: string; // 来源
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：申万行业成分构成 - index_member_all 的返回实体类型
export interface IndexMemberAllEntity {
  readonly l1_code: string; // L1代码
  readonly l1_name: string; // L1名称
  readonly l2_code: string; // L2代码
  readonly l2_name: string; // L2名称
  readonly l3_code: string; // L3代码
  readonly l3_name: string; // L3名称
  readonly ts_code: string; // 成分股票代码
  readonly name: string; // 成分股票名称
  readonly in_date: string; // 纳入日期
  readonly out_date: string; // 剔除日期
  readonly is_new: string; // 是否最新Y是N否
}