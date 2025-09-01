// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：期货主要品种交易周报 - fut_weekly_detail 的参数类型
export interface FutWeeklyDetailParams {
  readonly week?: string; // 周期
  readonly prd?: string; // 期货品种
  readonly start_week?: string; // 开始周期
  readonly end_week?: string; // 结束周期
  readonly exchange?: string; // 交易所
  readonly offset?: number;
  readonly limit?: number;
}

// 中文注释：期货主要品种交易周报 - fut_weekly_detail 的返回实体类型
export interface FutWeeklyDetailEntity {
  readonly exchange: string; // 交易所代码
  readonly prd: string; // 期货品种代码
  readonly name: string; // 品种名称
  readonly vol: number; // 成交量（手）
  readonly vol_yoy: number; // 同比增减（%）
  readonly amount: number; // 成交金额（亿元）
  readonly amout_yoy: number; // 同比增减（%）
  readonly cumvol: number; // 年累计成交总量（手）
  readonly cumvol_yoy: number; // 同比增减（%）
  readonly cumamt: number; // 年累计成交金额（亿元）
  readonly cumamt_yoy: number; // 同比增减（%）
  readonly open_interest: number; // 持仓量（手）
  readonly interest_wow: number; // 环比增减（%）
  readonly mc_close: number; // 本周主力合约收盘价
  readonly close_wow: number; // 环比涨跌（%）
  readonly week: string; // 周期
  readonly week_date: string; // 周日期
}