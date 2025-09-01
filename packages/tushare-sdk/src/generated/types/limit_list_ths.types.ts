// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：涨跌停榜单（同花顺） - limit_list_ths 的参数类型
export interface LimitListThsParams {
  readonly trade_date?: string; // 交易日期(格式：YYYYMMDD，下同)
  readonly ts_code?: string; // 股票代码
  readonly limit_type?: string; // 涨停池、连扳池、冲刺涨停、炸板池、跌停池，默认：涨停池
  readonly market?: string; // HS-沪深主板 GEM-创业板 STAR-科创板
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：涨跌停榜单（同花顺） - limit_list_ths 的返回实体类型
export interface LimitListThsEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票名称
  readonly price: number; // 最近价格(元)
  readonly pct_chg: number; // 涨跌幅%
  readonly open_num: string; // 打开次数
  readonly lu_desc: string; // 涨停原因
  readonly limit_type: string; // 板单类别
  readonly tag: string; // 涨停标签
  readonly status: string; // 涨停状态（N连板、一字板）
  readonly first_lu_time: string | null; // 首次涨停时间
  readonly last_lu_time: string | null; // 最后涨停时间
  readonly first_ld_time: string | null; // 首次跌停时间
  readonly last_ld_time: string | null; // 最后涨停时间
  readonly limit_order: number; // 封单量(元|个)
  readonly limit_amount: number; // 封单额(元|个)
  readonly turnover_rate: number; // 换手率%
  readonly free_float: number; // 实际流通(元|个)
  readonly lu_limit_order: number; // 最大封单(元|个)
  readonly limit_up_suc_rate: number; // 近一年涨停封板率
  readonly turnover: number; // 成交额
  readonly rise_rate: number | null; // 涨速
  readonly sum_float: number | null; //  总市值 亿元
  readonly market_type: string; // 股票类型：HS沪深主板、GEM创业板、STAR科创板
}