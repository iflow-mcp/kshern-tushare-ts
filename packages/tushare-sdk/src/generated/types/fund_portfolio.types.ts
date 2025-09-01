// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：公募基金持仓数据 - fund_portfolio 的参数类型
export interface FundPortfolioParams {
  readonly ts_code?: string; // 基金代码
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly period?: string; // 报告期
  readonly symbol?: string; // 股票代码
  readonly offset?: number;
  readonly limit?: number; // 单次返回数据长度
}

// 中文注释：公募基金持仓数据 - fund_portfolio 的返回实体类型
export interface FundPortfolioEntity {
  readonly ts_code: string; // TS基金代码
  readonly ann_date: string; // 公告日期
  readonly end_date: string; // 截止日期
  readonly symbol: string; // 股票代码
  readonly mkv: number; // 持有股票市值(元)
  readonly amount: number; // 持有股票数量（股）
  readonly stk_mkv_ratio: number; // 占股票市值比
  readonly stk_float_ratio: number; // 占流通股本比例
}