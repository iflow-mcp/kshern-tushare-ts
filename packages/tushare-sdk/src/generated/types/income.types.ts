// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：利润表 - income 的参数类型
export interface IncomeParams {
  readonly ts_code: string; // 股票代码
  readonly ann_date?: string; // 公告日期（格式：YYYYMMDD，下同）
  readonly f_ann_date?: string; // 实际公告日期
  readonly start_date?: string; // 报告期开始日期
  readonly end_date?: string; // 报告期结束日期
  readonly period?: string; // 报告期
  readonly report_type?: string; // 报告类型
  readonly comp_type?: string; // 公司类型
  readonly is_calc?: number; // 是否计算报表
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：利润表 - income 的返回实体类型
export interface IncomeEntity {
  readonly ts_code: string; // TS代码
  readonly ann_date: string; // 公告日期
  readonly f_ann_date: string; // 实际公告日期
  readonly end_date: string; // 报告期
  readonly report_type: string; // 报告类型 1合并报表 2单季合并 3调整单季合并表 4调整合并报表 5调整前合并报表 6母公司报表 7母公司单季表 8 母公司调整单季表 9母公司调整表 10母公司调整前报表 11调整前合并报表 12母公司调整前报表
  readonly comp_type: string; // 公司类型(1一般工商业2银行3保险4证券)
  readonly end_type: string; // 报告期类型
  readonly basic_eps: number; // 基本每股收益
  readonly diluted_eps: number; // 稀释每股收益
  readonly total_revenue: number; // 营业总收入
  readonly revenue: number; // 营业收入
  readonly int_income: number; // 利息收入
  readonly prem_earned: number; // 已赚保费
  readonly comm_income: number; // 手续费及佣金收入
  readonly n_commis_income: number; // 手续费及佣金净收入
  readonly n_oth_income: number; // 其他经营净收益
  readonly n_oth_b_income: number; // 加:其他业务净收益
  readonly prem_income: number; // 保险业务收入
  readonly out_prem: number; // 减:分出保费
  readonly une_prem_reser: number; // 提取未到期责任准备金
  readonly reins_income: number; // 其中:分保费收入
  readonly n_sec_tb_income: number; // 代理买卖证券业务净收入
  readonly n_sec_uw_income: number; // 证券承销业务净收入
  readonly n_asset_mg_income: number; // 受托客户资产管理业务净收入
  readonly oth_b_income: number; // 其他业务收入
  readonly fv_value_chg_gain: number; // 加:公允价值变动净收益
  readonly invest_income: number; // 加:投资净收益
  readonly ass_invest_income: number; // 其中:对联营企业和合营企业的投资收益
  readonly forex_gain: number; // 加:汇兑净收益
  readonly total_cogs: number; // 营业总成本
  readonly oper_cost: number; // 减:营业成本
  readonly int_exp: number; // 减:利息支出
  readonly comm_exp: number; // 减:手续费及佣金支出
  readonly biz_tax_surchg: number; // 减:营业税金及附加
  readonly sell_exp: number; // 减:销售费用
  readonly admin_exp: number; // 减:管理费用
  readonly fin_exp: number; // 减:财务费用
  readonly assets_impair_loss: number; // 减:资产减值损失
  readonly prem_refund: number; // 退保金
  readonly compens_payout: number; // 赔付总支出
  readonly reser_insur_liab: number; // 提取保险责任准备金
  readonly div_payt: number; // 保户红利支出
  readonly reins_exp: number; // 分保费用
  readonly oper_exp: number; // 营业支出
  readonly compens_payout_refu: number; // 减:摊回赔付支出
  readonly insur_reser_refu: number; // 减:摊回保险责任准备金
  readonly reins_cost_refund: number; // 减:摊回分保费用
  readonly other_bus_cost: number; // 其他业务成本
  readonly operate_profit: number; // 营业利润
  readonly non_oper_income: number; // 加:营业外收入
  readonly non_oper_exp: number; // 减:营业外支出
  readonly nca_disploss: number; // 其中:减:非流动资产处置净损失
  readonly total_profit: number; // 利润总额
  readonly income_tax: number; // 所得税费用
  readonly n_income: number; // 净利润(含少数股东损益)
  readonly n_income_attr_p: number; // 净利润(不含少数股东损益)
  readonly minority_gain: number; // 少数股东损益
  readonly oth_compr_income: number; // 其他综合收益
  readonly t_compr_income: number; // 综合收益总额
  readonly compr_inc_attr_p: number; // 归属于母公司(或股东)的综合收益总额
  readonly compr_inc_attr_m_s: number; // 归属于少数股东的综合收益总额
  readonly ebit: number; // 息税前利润
  readonly ebitda: number; // 息税折旧摊销前利润
  readonly insurance_exp: number; // 保险业务支出
  readonly undist_profit: number; // 年初未分配利润
  readonly distable_profit: number; // 可分配利润
  readonly rd_exp: number; // 研发费用
  readonly fin_exp_int_exp: number; // 财务费用:利息费用
  readonly fin_exp_int_inc: number; // 财务费用:利息收入
  readonly transfer_surplus_rese: number; // 盈余公积转入
  readonly transfer_housing_imprest: number; // 住房周转金转入
  readonly transfer_oth: number; // 其他转入
  readonly adj_lossgain: number; // 调整以前年度损益
  readonly withdra_legal_surplus: number; // 提取法定盈余公积
  readonly withdra_legal_pubfund: number; // 提取法定公益金
  readonly withdra_biz_devfund: number; // 提取企业发展基金
  readonly withdra_rese_fund: number; // 提取储备基金
  readonly withdra_oth_ersu: number; // 提取任意盈余公积金
  readonly workers_welfare: number; // 职工奖金福利
  readonly distr_profit_shrhder: number; // 可供股东分配的利润
  readonly prfshare_payable_dvd: number; // 应付优先股股利
  readonly comshare_payable_dvd: number; // 应付普通股股利
  readonly capit_comstock_div: number; // 转作股本的普通股股利
  readonly net_after_nr_lp_correct: number | null; // 扣除非经常性损益后的净利润（更正前）
  readonly oth_income: number | null; // 其他收益
  readonly asset_disp_income: number | null; // 资产处置收益
  readonly continued_net_profit: number; // 持续经营净利润
  readonly end_net_profit: number | null; // 终止经营净利润
  readonly credit_impa_loss: number | null; // 信用减值损失
  readonly net_expo_hedging_benefits: number | null; // 净敞口套期收益
  readonly oth_impair_loss_assets: number | null; // 其他资产减值损失
  readonly total_opcost: number | null; // 营业总成本2
  readonly amodcost_fin_assets: number | null; // 以摊余成本计量的金融资产终止确认收益
  readonly update_flag: string; // 更新标识
}