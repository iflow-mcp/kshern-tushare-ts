// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：概念股分类 - concept 的参数类型
export interface ConceptParams {
  readonly src?: string; // 来源
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：概念股分类 - concept 的返回实体类型
export interface ConceptEntity {
  readonly code: string; // 概念分类ID
  readonly name: string; // 概念分类名称
  readonly src: string; // 来源
}