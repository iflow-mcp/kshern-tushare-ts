// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：公募基金列表 - fund_basic 的参数类型
export interface FundBasicParams {
  readonly ts_code?: string; // TS基金代码
  readonly market?: string; // 交易市场
  readonly update_flag?: string; // 更新标志
  readonly offset?: number;
  readonly limit?: number;
  readonly status?: string; // 存续状态
  readonly name?: string;
}

// 中文注释：公募基金列表 - fund_basic 的返回实体类型
export interface FundBasicEntity {
  readonly ts_code: string; // 基金代码
  readonly name: string; // 简称
  readonly management: string; // 管理人
  readonly custodian: string; // 托管人
  readonly fund_type: string; // 投资类型
  readonly found_date: string; // 成立日期
  readonly due_date: string; // 到期日期
  readonly list_date: string; // 上市时间
  readonly issue_date: string; // 发行日期
  readonly delist_date: string; // 退市日期
  readonly issue_amount: number; // 发行份额(亿份)
  readonly m_fee: number; // 管理费
  readonly c_fee: number; // 托管费
  readonly duration_year: number; // 存续期
  readonly p_value: number; // 面值
  readonly min_amount: number; // 起点金额(万元)
  readonly exp_return: number; // 预期收益率
  readonly benchmark: string; // 业绩比较基准
  readonly status: string; // 存续状态D摘牌 I发行 L已上市
  readonly invest_type: string; // 投资风格
  readonly type: string; // 基金类型
  readonly trustee: string; // 受托人
  readonly purc_startdate: string; // 日常申购起始日
  readonly redm_startdate: string; // 日常赎回起始日
  readonly market: string; // E场内O场外
}