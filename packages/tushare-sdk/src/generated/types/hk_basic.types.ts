// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：港股列表 - hk_basic 的参数类型
export interface HkBasicParams {
  readonly ts_code?: string; // TS代码
  readonly list_status?: string; // 上市状态 L上市 D退市 P暂停上市
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：港股列表 - hk_basic 的返回实体类型
export interface HkBasicEntity {
  readonly ts_code: string;
  readonly name: string; // 股票简称
  readonly fullname: string; // 公司全称
  readonly enname: string; // 英文名称
  readonly cn_spell: string; // 拼音
  readonly market: string; // 市场类别
  readonly list_status: string; // 上市状态
  readonly list_date: string; // 上市日期
  readonly delist_date: string; // 退市日期
  readonly trade_unit: number; // 交易单位
  readonly isin: string; // ISIN代码
  readonly curr_type: string; // 货币代码
}