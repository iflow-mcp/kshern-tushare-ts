// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：同花顺概念板块成分 - ths_member 的参数类型
export interface ThsMemberParams {
  readonly ts_code?: string; // 板块指数代码
  readonly con_code?: string; // 股票代码
  readonly offset?: string;
  readonly limit?: number; // 单次返回数据长度
}

// 中文注释：同花顺概念板块成分 - ths_member 的返回实体类型
export interface ThsMemberEntity {
  readonly ts_code: string; // 指数代码
  readonly con_code: string; // 股票代码
  readonly con_name: string; // 股票名称
  readonly weight: number | null; // 权重
  readonly in_date: string | null; // 纳入日期
  readonly out_date: string | null; // 剔除日期
  readonly is_new: string | null; // 是否最新Y是N否
}