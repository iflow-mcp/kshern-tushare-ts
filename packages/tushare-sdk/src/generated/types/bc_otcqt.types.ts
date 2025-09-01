// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：柜台流通式债券报价 - bc_otcqt 的参数类型
export interface BcOtcqtParams {
  readonly trade_date?: string;
  readonly start_date?: string;
  readonly end_date?: string;
  readonly ts_code?: string;
  readonly bank?: string;
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：柜台流通式债券报价 - bc_otcqt 的返回实体类型
export interface BcOtcqtEntity {
  readonly trade_date: string | null; // 报价日期
  readonly qt_time: string | null; // 报价时间
  readonly bank: string | null; // 报价机构
  readonly ts_code: string | null; // 债券编码
  readonly name: string | null; // 债券简称
  readonly maturity: string | null; // 期限
  readonly remain_maturity: string | null; // 剩余期限
  readonly bond_type: string | null; // 债券类型
  readonly coupon_rate: number | null; // 票面利率（%）
  readonly buy_price: number | null; // 投资者买入全价
  readonly sell_price: number | null; // 投资者卖出全价
  readonly buy_yield: number | null; // 投资者买入到期收益率（%）
  readonly sell_yield: number | null; // 投资者卖出到期收益率（%）
}