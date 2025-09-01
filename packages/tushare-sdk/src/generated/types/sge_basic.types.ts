// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：黄金现货基础信息 - sge_basic 的参数类型
export interface SgeBasicParams {
  readonly ts_code?: string; // 合约代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：黄金现货基础信息 - sge_basic 的返回实体类型
export interface SgeBasicEntity {
  readonly ts_code: string; // 品种代码
  readonly ts_name: string; // 品种名称
  readonly trade_type: string; // 交易类型
  readonly t_unit: number; // 交易单位(克/手)
  readonly p_unit: number; // 报价单位
  readonly min_change: number; // 最小变动价位
  readonly price_limit: number; // 每日价格最大波动限制
  readonly min_vol: number; // 最小单笔报价量(手)
  readonly max_vol: number; // 最大单笔报价量(手)
  readonly trade_mode: string; // 交易期限
  readonly margin_rate: number; // 保证金比例
  readonly liq_rate: number; // 违约金比例(%)
  readonly trade_time: string; // 交易时间
  readonly list_date: string; // 上市日期	
}