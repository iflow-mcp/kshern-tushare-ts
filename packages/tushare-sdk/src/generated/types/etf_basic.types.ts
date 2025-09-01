// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：ETF基础信息 - etf_basic 的参数类型
export interface EtfBasicParams {
  readonly ts_code?: string; // ETF代码
  readonly index_code?: string; // 跟踪指数代码
  readonly list_date?: string; // 上市日期
  readonly list_status?: string; // 上市状态
  readonly exchange?: string; // 交易所：SH上交所 SZ深交所
  readonly mgr?: string; // 管理人（简称，e.g.华夏基金)
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：ETF基础信息 - etf_basic 的返回实体类型
export interface EtfBasicEntity {
  readonly ts_code: string; // 基金交易代码
  readonly csname: string; // ETF中文简称
  readonly extname: string; // ETF扩位简称(对应交易所简称)
  readonly cname: string; // 基金中文全称
  readonly index_code: string; // ETF基准指数代码
  readonly index_name: string; // ETF基准指数中文全称
  readonly setup_date: string; // 基金设立日期
  readonly list_date: string; // 基金上市日期
  readonly list_status: string; // 基金存续状态L上市 D退市 P待上市
  readonly exchange: string; // 交易所编码上交所SH 深交所SZ
  readonly mgr_name: string; // 基金管理人简称
  readonly custod_name: string; // 基金托管人名称
  readonly mgt_fee: number; // 基金管理人收取的费用
  readonly etf_type: string; // 基金投资通道类型（境内、QDII）
}