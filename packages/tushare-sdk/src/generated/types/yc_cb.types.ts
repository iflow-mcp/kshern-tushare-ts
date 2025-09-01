// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：中债收益率曲线 - yc_cb 的参数类型
export interface YcCbParams {
  readonly ts_code?: string; // 收益率曲线编码：1001.CB-国债收益率曲线
  readonly curve_type?: string; // 曲线类型：0-到期，1-即期
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 查询起始日期
  readonly end_date?: string; // 查询结束日期
  readonly curve_term?: string; // 期限
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：中债收益率曲线 - yc_cb 的返回实体类型
export interface YcCbEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 曲线编码
  readonly curve_name: string; // 曲线名称
  readonly curve_type: string; // 曲线类型：0-到期，1-即期
  readonly curve_term: number; // 期限(年)
  readonly yield: number; // 收益率(%)
}