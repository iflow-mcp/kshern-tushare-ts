// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：期货分钟es - ft_mins 的参数类型
export interface FtMinsParams {
  readonly ts_code?: string; // ts_code
  readonly freq?: string; // 分钟频度
  readonly start_date?: string; // 开始时间
  readonly end_date?: string; // 结束时间
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：期货分钟es - ft_mins 的返回实体类型
export interface FtMinsEntity {
  readonly ts_code: string;
  readonly trade_time: string;
  readonly open: number;
  readonly close: number;
  readonly high: number;
  readonly low: number;
  readonly vol: number;
  readonly amount: number;
  readonly oi: number;
}