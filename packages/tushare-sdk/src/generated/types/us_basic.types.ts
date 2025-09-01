// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：美股列表 - us_basic 的参数类型
export interface UsBasicParams {
  readonly ts_code?: string; // 股票代码（e.g. AAPL）
  readonly classify?: string; // 股票分类
  readonly list_stauts?: string; // 上市状态
  readonly offset?: string; // 开始行数
  readonly limit?: string; // 每页最大行数
}

// 中文注释：美股列表 - us_basic 的返回实体类型
export interface UsBasicEntity {
  readonly ts_code: string; // 美股代码
  readonly name: string; // 中文名称
  readonly enname: string; // 英文名称
  readonly classify: string; // 分类ADR/GDR/EQ
  readonly list_status: string | null; // 上市状态L上市D退市P暂停上市
  readonly list_date: string; // 上市日期
  readonly delist_date: string; // 退市日期
}