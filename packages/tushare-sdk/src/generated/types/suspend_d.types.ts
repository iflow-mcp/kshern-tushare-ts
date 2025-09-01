// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：每日停复牌信息 - suspend_d 的参数类型
export interface SuspendDParams {
  readonly ts_code?: string; // 股票代码(可输入多值)
  readonly suspend_type?: string; // 停复牌类型：S-停牌,R-复牌
  readonly trade_date?: string; // 停复牌日期
  readonly start_date?: string; // 停复牌查询开始日期
  readonly end_date?: string; // 停复牌查询结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：每日停复牌信息 - suspend_d 的返回实体类型
export interface SuspendDEntity {
  readonly ts_code: string; // TS代码
  readonly trade_date: string; // 停复牌日期
  readonly suspend_timing: string; // 日内停牌时间段
  readonly suspend_type: string; // 停复牌类型：S-停牌，R-复牌
}