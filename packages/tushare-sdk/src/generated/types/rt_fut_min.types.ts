// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：最新行情-期货-分钟 - rt_fut_min 的参数类型
export interface RtFutMinParams {
  readonly topic?: string; // 主题
  readonly freq: string; // 分钟类型
  readonly ts_code: string; // 证券代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：最新行情-期货-分钟 - rt_fut_min 的返回实体类型
export interface RtFutMinEntity {
  readonly code: string; // 基金代码
  readonly freq: string; // 起始交易日期
  readonly time: string; // 截止交易日期
  readonly open: number; // 信息比率
  readonly close: number; // 信息比率
  readonly high: number; // 信息比率
  readonly low: number; // 信息比率
  readonly vol: number; // 信息比率
  readonly amount: number; // 信息比率
  readonly oi: number; // 信息比率
  readonly trade_date: string | null; // 结算日
  readonly action_date: string | null; // 交易日
}