// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：备用列表 - bak_basic 的参数类型
export interface BakBasicParams {
  readonly trade_date?: string; // 交易日期
  readonly ts_code?: string; // 股票代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：备用列表 - bak_basic 的返回实体类型
export interface BakBasicEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // TS股票代码
  readonly name: string; // 股票名称
  readonly industry: string; // 行业
  readonly area: string; // 地域
  readonly pe: number; // 市盈率（动）
  readonly float_share: number; // 流通股本（亿）
  readonly total_share: number; // 总股本（亿）
  readonly total_assets: number; // 总资产（亿）
  readonly liquid_assets: number; // 流动资产（亿）
  readonly fixed_assets: number; // 固定资产（亿）
  readonly reserved: number; // 公积金
  readonly reserved_pershare: number; // 每股公积金
  readonly eps: number; // 每股收益
  readonly bvps: number; // 每股净资产
  readonly pb: number; // 市净率
  readonly list_date: string; // 上市日期
  readonly undp: number; // 未分配利润
  readonly per_undp: number; // 每股未分配利润
  readonly rev_yoy: number; // 收入同比（%）
  readonly profit_yoy: number; // 利润同比（%）
  readonly gpr: number; // 毛利率（%）
  readonly npr: number; // 净利润率（%）
  readonly holder_num: number; // 股东人数
}