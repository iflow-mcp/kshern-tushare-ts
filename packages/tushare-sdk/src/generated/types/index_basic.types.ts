// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：指数基本信息 - index_basic 的参数类型
export interface IndexBasicParams {
  readonly ts_code?: string; // 指数代码
  readonly market?: string; // 交易所或服务商
  readonly publisher?: string; // 发布商
  readonly category?: string; // 指数类别
  readonly name?: string; // 指数名称
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：指数基本信息 - index_basic 的返回实体类型
export interface IndexBasicEntity {
  readonly ts_code: string; // TS代码
  readonly name: string; // 简称
  readonly fullname: string | null; // 指数全称
  readonly market: string; // 市场
  readonly publisher: string; // 发布方
  readonly index_type: string | null; // 指数风格
  readonly category: string; // 指数类别
  readonly base_date: string; // 基期
  readonly base_point: number; // 基点
  readonly list_date: string; // 发布日期
  readonly weight_rule: string | null; // 加权方式
  readonly desc: string | null; // 描述
  readonly exp_date: string | null; // 终止日期
}