// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：主营业务构成 - fina_mainbz 的参数类型
export interface FinaMainbzParams {
  readonly ts_code: string; // 股票代码
  readonly period?: string; // 报告期
  readonly type?: string; // 类型：P按产品 D按地区
  readonly start_date?: string; // 报告期开始日期
  readonly end_date?: string; // 报告期结束日期
  readonly is_publish?: string;
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：主营业务构成 - fina_mainbz 的返回实体类型
export interface FinaMainbzEntity {
  readonly ts_code: string; // TS代码
  readonly end_date: string; // 报告期
  readonly bz_item: string; // 主营业务项目
  readonly bz_code: string; // 项目代码
  readonly bz_sales: number; // 主营业务收入(元)
  readonly bz_profit: number; // 主营业务利润(元)
  readonly bz_cost: number; // 主营业务成本(元)
  readonly curr_type: string; // 货币代码
  readonly update_flag: string | null; // 是否更新
}