// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：开盘啦题材成分 - kpl_concept_cons 的参数类型
export interface KplConceptConsParams {
  readonly ts_code?: string; // 题材代码
  readonly trade_date?: string; // 交易日期
  readonly con_code?: string; // 成分代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：开盘啦题材成分 - kpl_concept_cons 的返回实体类型
export interface KplConceptConsEntity {
  readonly ts_code: string; // 题材ID
  readonly name: string; // 题材名称
  readonly con_name: string; // 股票名称
  readonly con_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly desc: string; // 描述
  readonly hot_num: string; // 人气值
}