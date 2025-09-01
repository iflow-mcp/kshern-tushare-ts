// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：可转债发行 - cb_issue 的参数类型
export interface CbIssueParams {
  readonly ts_code?: string; // TS代码
  readonly ann_date?: string; // 发行公告日
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：可转债发行 - cb_issue 的返回实体类型
export interface CbIssueEntity {
  readonly ts_code: string; // 转债代码
  readonly ann_date: string; // 发行公告日
  readonly res_ann_date: string; // 发行结果公告日
  readonly plan_issue_size: number; // 计划发行总额（元）
  readonly issue_size: number; // 发行总额（元）
  readonly issue_price: number; // 发行价格
  readonly issue_type: string; // 发行方式
  readonly issue_cost: number | null; // 发行费用（元）
  readonly onl_code: string; // 网上申购代码
  readonly onl_name: string; // 网上申购简称
  readonly onl_date: string; // 网上发行日期
  readonly onl_size: number; // 网上发行总额（元）
  readonly onl_pch_vol: number; // 网上发行有效申购数量（张）
  readonly onl_pch_num: number; // 网上发行有效申购户数
  readonly onl_pch_excess: number; // 网上发行超额认购倍数
  readonly onl_winning_rate: number | null; // 网上发行中签率（%）
  readonly shd_ration_code: string; // 老股东配售代码
  readonly shd_ration_name: string; // 老股东配售简称
  readonly shd_ration_date: string; // 老股东配售日
  readonly shd_ration_record_date: string; // 老股东配售股权登记日
  readonly shd_ration_pay_date: string; // 老股东配售缴款日
  readonly shd_ration_price: number; // 老股东配售价格
  readonly shd_ration_ratio: number; // 老股东配售比例
  readonly shd_ration_size: number; // 老股东配售数量（张）
  readonly shd_ration_vol: number | null; // 老股东配售有效申购数量（张）
  readonly shd_ration_num: number | null; // 老股东配售有效申购户数
  readonly shd_ration_excess: number | null; // 老股东配售超额认购倍数
  readonly offl_size: number; // 网下发行总额（元）
  readonly offl_deposit: number | null; // 网下发行定金比例（%）
  readonly offl_pch_vol: number | null; // 网下发行有效申购数量（张）
  readonly offl_pch_num: number | null; // 网下发行有效申购户数
  readonly offl_pch_excess: number | null; // 网下发行超额认购倍数
  readonly offl_winning_rate: number | null; // 网下发行中签率
  readonly lead_underwriter: string | null; // 主承销商
  readonly lead_underwriter_vol: number | null; // 主承销商包销数量（张）
}