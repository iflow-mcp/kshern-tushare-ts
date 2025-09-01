// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：开盘啦题材库 - kpl_concept 的参数类型
export interface KplConceptParams {
  readonly trade_date?: string; // 交易日期
  readonly ts_code?: string; // 题材代码(xxxxxx.KP格式)
  readonly name?: string; // 题材名称
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：开盘啦题材库 - kpl_concept 的返回实体类型
export interface KplConceptEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 题材代码
  readonly name: string; // 题材名称
  readonly z_t_num: string; // 涨停数量
  readonly up_num: string; // 排名上升位数
}