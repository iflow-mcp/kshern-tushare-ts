// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：财务指标数据 - fina_indicator 的参数类型
export interface FinaIndicatorParams {
  readonly ts_code: string; // 股票代码
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 报告期开始日期
  readonly end_date?: string; // 报告期结束日期
  readonly period?: string; // 报告期
  readonly update_flag?: string; // 更新标志
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：财务指标数据 - fina_indicator 的返回实体类型
export interface FinaIndicatorEntity {
  readonly ts_code: string; // TS代码
  readonly ann_date: string; // 公告日期
  readonly end_date: string; // 报告期
  readonly eps: number; // 基本每股收益
  readonly dt_eps: number; // 稀释每股收益
  readonly total_revenue_ps: number; // 每股营业总收入
  readonly revenue_ps: number; // 每股营业收入
  readonly capital_rese_ps: number; // 每股资本公积
  readonly surplus_rese_ps: number; // 每股盈余公积
  readonly undist_profit_ps: number; // 每股未分配利润
  readonly extra_item: number; // 非经常性损益
  readonly profit_dedt: number; // 扣除非经常性损益后的净利润
  readonly gross_margin: number; // 毛利
  readonly current_ratio: number; // 流动比率
  readonly quick_ratio: number; // 速动比率
  readonly cash_ratio: number; // 保守速动比率
  readonly invturn_days: number | null; // 存货周转天数
  readonly arturn_days: number | null; // 应收账款周转天数
  readonly inv_turn: number | null; // 存货周转率
  readonly ar_turn: number; // 应收账款周转率
  readonly ca_turn: number; // 流动资产周转率
  readonly fa_turn: number; // 固定资产周转率
  readonly assets_turn: number; // 总资产周转率
  readonly op_income: number; // 经营活动净收益
  readonly valuechange_income: number | null; // 价值变动净收益
  readonly interst_income: number | null; // 利息费用
  readonly daa: number | null; // 折旧与摊销
  readonly ebit: number; // 息税前利润
  readonly ebitda: number; // 息税折旧摊销前利润
  readonly fcff: number; // 企业自由现金流量
  readonly fcfe: number; // 股权自由现金流量
  readonly current_exint: number; // 无息流动负债
  readonly noncurrent_exint: number; // 无息非流动负债
  readonly interestdebt: number; // 带息债务
  readonly netdebt: number; // 净债务
  readonly tangible_asset: number; // 有形资产
  readonly working_capital: number; // 营运资金
  readonly networking_capital: number; // 营运流动资本
  readonly invest_capital: number; // 全部投入资本
  readonly retained_earnings: number; // 留存收益
  readonly diluted2_eps: number; // 期末摊薄每股收益
  readonly bps: number; // 每股净资产
  readonly ocfps: number; // 每股经营活动产生的现金流量净额
  readonly retainedps: number; // 每股留存收益
  readonly cfps: number; // 每股现金流量净额
  readonly ebit_ps: number; // 每股息税前利润
  readonly fcff_ps: number; // 每股企业自由现金流量
  readonly fcfe_ps: number; // 每股股东自由现金流量
  readonly netprofit_margin: number; // 销售净利率
  readonly grossprofit_margin: number; // 销售毛利率
  readonly cogs_of_sales: number; // 销售成本率
  readonly expense_of_sales: number; // 销售期间费用率
  readonly profit_to_gr: number; // 净利润/营业总收入
  readonly saleexp_to_gr: number; // 销售费用/营业总收入
  readonly adminexp_of_gr: number; // 管理费用/营业总收入
  readonly finaexp_of_gr: number; // 财务费用/营业总收入
  readonly impai_ttm: number; // 资产减值损失/营业总收入
  readonly gc_of_gr: number; // 营业总成本/营业总收入
  readonly op_of_gr: number; // 营业利润/营业总收入
  readonly ebit_of_gr: number; // 息税前利润/营业总收入
  readonly roe: number; // 净资产收益率
  readonly roe_waa: number; // 加权平均净资产收益率
  readonly roe_dt: number; // 净资产收益率(扣除非经常损益)
  readonly roa: number; // 总资产报酬率
  readonly npta: number; // 总资产净利润
  readonly roic: number; // 投入资本回报率
  readonly roe_yearly: number; // 年化净资产收益率
  readonly roa2_yearly: number; // 年化总资产报酬率
  readonly roe_avg: number | null; // 平均净资产收益率(增发条件)
  readonly opincome_of_ebt: number | null; // 经营活动净收益/利润总额
  readonly investincome_of_ebt: number | null; // 价值变动净收益/利润总额
  readonly n_op_profit_of_ebt: number | null; // 营业外收支净额/利润总额
  readonly tax_to_ebt: number | null; // 所得税/利润总额
  readonly dtprofit_to_profit: number | null; // 扣除非经常损益后的净利润/净利润
  readonly salescash_to_or: number | null; // 销售商品提供劳务收到的现金/营业收入
  readonly ocf_to_or: number | null; // 经营活动产生的现金流量净额/营业收入
  readonly ocf_to_opincome: number | null; // 经营活动产生的现金流量净额/经营活动净收益
  readonly capitalized_to_da: number | null; // 资本支出/折旧和摊销
  readonly debt_to_assets: number; // 资产负债率
  readonly assets_to_eqt: number; // 权益乘数
  readonly dp_assets_to_eqt: number; // 权益乘数(杜邦分析)
  readonly ca_to_assets: number; // 流动资产/总资产
  readonly nca_to_assets: number; // 非流动资产/总资产
  readonly tbassets_to_totalassets: number; // 有形资产/总资产
  readonly int_to_talcap: number; // 带息债务/全部投入资本
  readonly eqt_to_talcapital: number; // 归属于母公司的股东权益/全部投入资本
  readonly currentdebt_to_debt: number; // 流动负债/负债合计
  readonly longdeb_to_debt: number; // 非流动负债/负债合计
  readonly ocf_to_shortdebt: number; // 经营活动产生的现金流量净额/流动负债
  readonly debt_to_eqt: number; // 产权比率
  readonly eqt_to_debt: number; // 归属于母公司的股东权益/负债合计
  readonly eqt_to_interestdebt: number; // 归属于母公司的股东权益/带息债务
  readonly tangibleasset_to_debt: number; // 有形资产/负债合计
  readonly tangasset_to_intdebt: number; // 有形资产/带息债务
  readonly tangibleasset_to_netdebt: number; // 有形资产/净债务
  readonly ocf_to_debt: number; // 经营活动产生的现金流量净额/负债合计
  readonly ocf_to_interestdebt: number | null; // 经营活动产生的现金流量净额/带息债务
  readonly ocf_to_netdebt: number | null; // 经营活动产生的现金流量净额/净债务
  readonly ebit_to_interest: number | null; // 已获利息倍数(EBIT/利息费用)
  readonly longdebt_to_workingcapital: number | null; // 长期债务与营运资金比率
  readonly ebitda_to_debt: number | null; // 息税折旧摊销前利润/负债合计
  readonly turn_days: number; // 营业周期
  readonly roa_yearly: number; // 年化总资产净利率
  readonly roa_dp: number; // 总资产净利率(杜邦分析)
  readonly fixed_assets: number; // 固定资产合计
  readonly profit_prefin_exp: number | null; // 扣除财务费用前营业利润
  readonly non_op_profit: number | null; // 非营业利润
  readonly op_to_ebt: number | null; // 营业利润／利润总额
  readonly nop_to_ebt: number | null; // 非营业利润／利润总额
  readonly ocf_to_profit: number | null; // 经营活动产生的现金流量净额／营业利润
  readonly cash_to_liqdebt: number | null; // 货币资金／流动负债
  readonly cash_to_liqdebt_withinterest: number | null; // 货币资金／带息流动负债
  readonly op_to_liqdebt: number | null; // 营业利润／流动负债
  readonly op_to_debt: number | null; // 营业利润／负债合计
  readonly roic_yearly: number | null; // 年化投入资本回报率
  readonly total_fa_trun: number | null; // 固定资产合计周转率
  readonly profit_to_op: number; // 利润总额／营业收入
  readonly q_opincome: number | null; // 经营活动单季度净收益
  readonly q_investincome: number | null; // 价值变动单季度净收益
  readonly q_dtprofit: number | null; // 扣除非经常损益后的单季度净利润
  readonly q_eps: number | null; // 每股收益(单季度)
  readonly q_netprofit_margin: number | null; // 销售净利率(单季度)
  readonly q_gsprofit_margin: number | null; // 销售毛利率(单季度)
  readonly q_exp_to_sales: number | null; // 销售期间费用率(单季度)
  readonly q_profit_to_gr: number | null; // 净利润／营业总收入(单季度)
  readonly q_saleexp_to_gr: number; // 销售费用／营业总收入 (单季度)
  readonly q_adminexp_to_gr: number | null; // 管理费用／营业总收入 (单季度)
  readonly q_finaexp_to_gr: number | null; // 财务费用／营业总收入 (单季度)
  readonly q_impair_to_gr_ttm: number | null; // 资产减值损失／营业总收入(单季度)
  readonly q_gc_to_gr: number; // 营业总成本／营业总收入 (单季度)
  readonly q_op_to_gr: number | null; // 营业利润／营业总收入(单季度)
  readonly q_roe: number; // 净资产收益率(单季度)
  readonly q_dt_roe: number; // 净资产单季度收益率(扣除非经常损益)
  readonly q_npta: number; // 总资产净利润(单季度)
  readonly q_opincome_to_ebt: number | null; // 经营活动净收益／利润总额(单季度)
  readonly q_investincome_to_ebt: number | null; // 价值变动净收益／利润总额(单季度)
  readonly q_dtprofit_to_profit: number | null; // 扣除非经常损益后的净利润／净利润(单季度)
  readonly q_salescash_to_or: number | null; // 销售商品提供劳务收到的现金／营业收入(单季度)
  readonly q_ocf_to_sales: number; // 经营活动产生的现金流量净额／营业收入(单季度)
  readonly q_ocf_to_or: number | null; // 经营活动产生的现金流量净额／经营活动净收益(单季度)
  readonly basic_eps_yoy: number; // 基本每股收益同比增长率(%)
  readonly dt_eps_yoy: number; // 稀释每股收益同比增长率(%)
  readonly cfps_yoy: number; // 每股经营活动产生的现金流量净额同比增长率(%)
  readonly op_yoy: number; // 营业利润同比增长率(%)
  readonly ebt_yoy: number; // 利润总额同比增长率(%)
  readonly netprofit_yoy: number; // 归属母公司股东的净利润同比增长率(%)
  readonly dt_netprofit_yoy: number; // 归属母公司股东的净利润-扣除非经常损益同比增长率(%)
  readonly ocf_yoy: number; // 经营活动产生的现金流量净额同比增长率(%)
  readonly roe_yoy: number; // 净资产收益率(摊薄)同比增长率(%)
  readonly bps_yoy: number; // 每股净资产相对年初增长率(%)
  readonly assets_yoy: number; // 资产总计相对年初增长率(%)
  readonly eqt_yoy: number; // 归属母公司的股东权益相对年初增长率(%)
  readonly tr_yoy: number; // 营业总收入同比增长率(%)
  readonly or_yoy: number; // 营业收入同比增长率(%)
  readonly q_gr_yoy: number | null; // 营业总收入同比增长率(%)(单季度)
  readonly q_gr_qoq: number | null; // 营业总收入环比增长率(%)(单季度)
  readonly q_sales_yoy: number; // 营业收入同比增长率(%)(单季度)
  readonly q_sales_qoq: number | null; // 营业收入环比增长率(%)(单季度)
  readonly q_op_yoy: number | null; // 营业利润同比增长率(%)(单季度)
  readonly q_op_qoq: number; // 营业利润环比增长率(%)(单季度)
  readonly q_profit_yoy: number | null; // 净利润同比增长率(%)(单季度)
  readonly q_profit_qoq: number | null; // 净利润环比增长率(%)(单季度)
  readonly q_netprofit_yoy: number | null; // 归属母公司股东的净利润同比增长率(%)(单季度)
  readonly q_netprofit_qoq: number | null; // 归属母公司股东的净利润环比增长率(%)(单季度)
  readonly equity_yoy: number; // 净资产同比增长率
  readonly rd_exp: number | null; // 研发费用
  readonly update_flag: string | null; // 更新标识
}