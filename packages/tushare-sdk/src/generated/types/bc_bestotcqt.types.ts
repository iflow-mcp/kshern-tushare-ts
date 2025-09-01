// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：柜台流通式债券最优报价 - bc_bestotcqt 的参数类型
export interface BcBestotcqtParams {
  readonly trade_date?: string;
  readonly start_date?: string;
  readonly end_date?: string;
  readonly ts_code?: string;
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：柜台流通式债券最优报价 - bc_bestotcqt 的返回实体类型
export interface BcBestotcqtEntity {
  readonly trade_date: string | null; // 报价日期
  readonly ts_code: string | null; // 债券编码
  readonly name: string | null; // 债券简称
  readonly remain_maturity: string | null; // 剩余期限
  readonly bond_type: string | null; // 债券类型
  readonly best_buy_bank: string | null; // 最优报买价方
  readonly best_buy_yield: number | null; // 投资者最优买入价到期收益率（%）
  readonly best_buy_price: number; // 投资者最优买入全价
  readonly best_sell_bank: string | null; // 最优卖报价方
  readonly best_sell_yield: number | null; // 投资者最优卖出价到期收益率（%）
  readonly best_sell_price: number; // 投资者最优卖出全价
}