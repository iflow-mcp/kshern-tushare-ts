// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：申万行业分类 - index_classify 的参数类型
export interface IndexClassifyParams {
  readonly index_code?: string; // 指数代码
  readonly level?: string; // 行业分级（L1/L2/L3）
  readonly src?: string; // 指数来源（SW2014：申万2014，SW2021:申万2021版本）
  readonly parent_code?: string; // 父级代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：申万行业分类 - index_classify 的返回实体类型
export interface IndexClassifyEntity {
  readonly index_code: string; // 指数代码
  readonly industry_name: string; // 行业名称
  readonly level: string; // 行业名称
  readonly industry_code: string; // 行业代码
  readonly is_pub: string; // 是否发布指数
  readonly parent_code: string; // 父级代码
  readonly src: string; // 行业分类（SW申万）
}