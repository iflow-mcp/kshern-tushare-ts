// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：A股实时分钟 - rt_min 的参数类型
export interface RtMinParams {
  readonly topic?: string;
  readonly freq: string; // 1MIN,5MIN,15MIN,30MIN,60MIN
  readonly ts_code: string;
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：A股实时分钟 - rt_min 的返回实体类型
export interface RtMinEntity {
  readonly ts_code: string; // 基金代码
  readonly freq: string; // 频度
  readonly time: string; // 交易时间
  readonly open: number; // 开票
  readonly close: number; // 收盘
  readonly high: number; // 最高
  readonly low: number; // 最低
  readonly vol: number; // 成交量
  readonly amount: number; // 成交额
}