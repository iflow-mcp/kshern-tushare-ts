// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：基础信息 - stock_basic 的参数类型
export interface StockBasicParams {
  readonly ts_code?: string; // TS股票代码
  readonly name?: string; // 名称
  readonly exchange?: string; // 交易所 SSE上交所 SZSE深交所 HKEX港交所
  readonly market?: string; // 市场类别
  readonly is_hs?: string; // 是否沪深港通标的，N否 H沪股通 S深股通
  readonly list_status?: string; // 上市状态 L上市 D退市 P暂停上市
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：基础信息 - stock_basic 的返回实体类型
export interface StockBasicEntity {
  readonly ts_code: string; // TS代码
  readonly symbol: string; // 股票代码
  readonly name: string; // 股票名称
  readonly area: string; // 地域
  readonly industry: string; // 所属行业
  readonly fullname: string | null; // 股票全称
  readonly enname: string | null; // 英文全称
  readonly cnspell: string; // 拼音缩写
  readonly market: string; // 市场类型
  readonly exchange: string | null; // 交易所代码
  readonly curr_type: string | null; // 交易货币
  readonly list_status: string | null; // 上市状态 L上市 D退市 P暂停上市
  readonly list_date: string; // 上市日期
  readonly delist_date: string | null; // 退市日期
  readonly is_hs: string | null; // 是否沪深港通标的，N否 H沪股通 S深股通
  readonly act_name: string; // 实控人名称
  readonly act_ent_type: string; // 实控人企业性质
}