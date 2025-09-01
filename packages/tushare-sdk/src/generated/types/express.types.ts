// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：业绩快报 - express 的参数类型
export interface ExpressParams {
  readonly ts_code?: string; // 股票代码
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly period?: string; // 报告期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：业绩快报 - express 的返回实体类型
export interface ExpressEntity {
  readonly ts_code: string; // TS股票代码
  readonly ann_date: string; // 公告日期
  readonly end_date: string; // 报告期
  readonly revenue: number; // 营业收入(元)
  readonly operate_profit: number; // 营业利润(元)
  readonly total_profit: number; // 利润总额(元)
  readonly n_income: number; // 净利润(元)
  readonly total_assets: number; // 总资产(元)
  readonly total_hldr_eqy_exc_min_int: number; // 股东权益合计(不含少数股东权益)(元)
  readonly diluted_eps: number; // 每股收益(摊薄)(元)
  readonly diluted_roe: number; // 净资产收益率(摊薄)(%)
  readonly yoy_net_profit: number; // 去年同期修正后净利润
  readonly bps: number; // 每股净资产
  readonly yoy_sales: number | null; // 同比增长率:营业收入
  readonly yoy_op: number | null; // 同比增长率:营业利润
  readonly yoy_tp: number | null; // 同比增长率:利润总额
  readonly yoy_dedu_np: number | null; // 同比增长率:归属母公司股东的净利润
  readonly yoy_eps: number | null; // 同比增长率:基本每股收益
  readonly yoy_roe: number | null; // 同比增减:加权平均净资产收益率
  readonly growth_assets: number | null; // 比年初增长率:总资产
  readonly yoy_equity: number | null; // 比年初增长率:归属母公司的股东权益
  readonly growth_bps: number | null; // 比年初增长率:归属于母公司股东的每股净资产
  readonly or_last_year: number | null; // 去年同期营业收入
  readonly op_last_year: number | null; // 去年同期营业利润
  readonly tp_last_year: number | null; // 去年同期利润总额
  readonly np_last_year: number | null; // 去年同期净利润
  readonly eps_last_year: number | null; // 去年同期每股收益
  readonly open_net_assets: number | null; // 期初净资产
  readonly open_bps: number | null; // 期初每股净资产
  readonly perf_summary: string; // 业绩简要说明
  readonly is_audit: number | null; // 是否审计： 1是 0否
  readonly remark: string | null; // 备注
  readonly update_flag: string; // 更新标志
}