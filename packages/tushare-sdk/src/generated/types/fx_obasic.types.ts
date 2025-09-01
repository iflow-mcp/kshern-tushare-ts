// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：外汇基础信息（海外） - fx_obasic 的参数类型
export interface FxObasicParams {
  readonly exchange?: string; // 交易商
  readonly classify?: string; // 分类
  readonly ts_code?: string; // TS代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：外汇基础信息（海外） - fx_obasic 的返回实体类型
export interface FxObasicEntity {
  readonly ts_code: string; // 外汇代码
  readonly name: string; // 名称
  readonly classify: string; // 分类
  readonly exchange: string; // FXCM/CFETS
  readonly min_unit: number; // 最小交易单位
  readonly max_unit: number; // 最大交易单位
  readonly pip: number; // 最大交易单位
  readonly pip_cost: number; // 点值
  readonly traget_spread: number; // 目标差价
  readonly min_stop_distance: number; // 最小止损距离（点子）
  readonly trading_hours: string; // 交易时间
  readonly break_time: string; // 休市时间
}