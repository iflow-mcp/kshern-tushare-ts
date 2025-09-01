// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：卖方盈利预测数据 - report_rc 的参数类型
export interface ReportRcParams {
  readonly ts_code?: string; // 股票代码
  readonly report_date?: string; // 报告日期
  readonly start_date?: string; // 报告开始日期
  readonly end_date?: string; // 报告结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：卖方盈利预测数据 - report_rc 的返回实体类型
export interface ReportRcEntity {
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票名称
  readonly report_date: string; // 研报日期
  readonly report_title: string; // 报告标题
  readonly report_type: string; // 报告类型
  readonly classify: string; // 报告分类
  readonly org_name: string; // 机构名称
  readonly author_name: string; // 作者
  readonly quarter: string; // 预测报告期
  readonly op_rt: number; // 预测营业收入（万元）
  readonly op_pr: number; // 预测营业利润（万元）
  readonly tp: number; // 预测利润总额（万元）
  readonly np: number; // 预测净利润（万元）
  readonly eps: number; // 预测每股收益（元）
  readonly pe: number; // 预测市盈率（元）
  readonly rd: number; // 预测股息率（元）
  readonly roe: number; // 预测净资产收益率（元）
  readonly ev_ebitda: number; // 预测EV/EBITDA
  readonly rating: string; // 卖方评级
  readonly max_price: number; // 预测最高目标价
  readonly min_price: number; // 预测最低目标价
  readonly imp_dg: string | null; // 机构关注度
  readonly create_time: string | null; // TS数据更新时间
}