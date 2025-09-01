// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：可转债赎回信息 - cb_call 的参数类型
export interface CbCallParams {
  readonly ts_code?: string; // 转债代码，支持多值输入
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：可转债赎回信息 - cb_call 的返回实体类型
export interface CbCallEntity {
  readonly ts_code: string; // 转债代码
  readonly call_type: string; // 赎回类型：到赎、强赎
  readonly is_call: string; // 是否赎回：公告到期赎回、公告强赎、公告不强赎
  readonly ann_date: string; // 公告日期
  readonly call_date: string; // 赎回日期
  readonly call_price: number; // 赎回价格(含税，元/张)
  readonly call_price_tax: number; // 赎回价格(扣税，元/张)
  readonly call_vol: number; // 赎回债券数量(张)
  readonly call_amount: number; // 赎回金额(万元)
  readonly payment_date: string; // 行权后款项到账日
  readonly call_reg_date: string; // 赎回登记日
}