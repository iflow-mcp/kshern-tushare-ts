// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：可转债转股结果 - cb_share 的参数类型
export interface CbShareParams {
  readonly ts_code?: string; // 转债代码，支持多值输入
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：可转债转股结果 - cb_share 的返回实体类型
export interface CbShareEntity {
  readonly ts_code: string; // 债券代码
  readonly bond_short_name: string; // 债券简称
  readonly publish_date: string; // 公告日期
  readonly end_date: string; // 统计截止日期
  readonly issue_size: number; // 可转债发行总额
  readonly convert_price_initial: number; // 初始转换价格
  readonly convert_price: number; // 本次转换价格
  readonly convert_val: number; // 本次转股金额
  readonly convert_vol: number; // 本次转股数量
  readonly convert_ratio: number; // 本次转股比例
  readonly acc_convert_val: number; // 累计转股金额
  readonly acc_convert_vol: number; // 累计转股数量
  readonly acc_convert_ratio: number; // 累计转股比例
  readonly remain_size: number; // 可转债剩余金额
  readonly total_shares: number; // 转股后总股本
}