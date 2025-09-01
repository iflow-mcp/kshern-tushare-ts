// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：可转债基本信息 - cb_basic 的参数类型
export interface CbBasicParams {
  readonly ts_code?: string; // 转债代码
  readonly list_date?: string; // 上市日期
  readonly exchange?: string; // 上市地点
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：可转债基本信息 - cb_basic 的返回实体类型
export interface CbBasicEntity {
  readonly ts_code: string; // 转债代码
  readonly bond_full_name: string; // 转债名称
  readonly bond_short_name: string; // 转债简称
  readonly cb_code: string; // 转股申报代码
  readonly stk_code: string; // 正股代码
  readonly stk_short_name: string; // 正股简称
  readonly maturity: number; // 发行期限（年）
  readonly par: number; // 面值
  readonly issue_price: number; // 发行价格
  readonly issue_size: number; // 发行总额（元）
  readonly remain_size: number; // 债券余额（元）
  readonly value_date: string; // 起息日期
  readonly maturity_date: string; // 到期日期
  readonly rate_type: string; // 利率类型
  readonly coupon_rate: number; // 票面利率（%）
  readonly add_rate: number; // 补偿利率（%）
  readonly pay_per_year: number; // 年付息次数
  readonly list_date: string; // 上市日期
  readonly delist_date: string; // 摘牌日
  readonly exchange: string; // 上市地点
  readonly conv_start_date: string; // 转股起始日
  readonly conv_end_date: string; // 转股截止日
  readonly conv_stop_date: string; // 停止转股日(提前到期)
  readonly first_conv_price: number; // 初始转股价
  readonly conv_price: number; // 最新转股价
  readonly rate_clause: string; // 利率说明
  readonly put_clause: string | null; // 赎回条款
  readonly maturity_put_price: number | null; // 到期赎回价格(含税)
  readonly call_clause: string | null; // 回售条款
  readonly reset_clause: string | null; // 特别向下修正条款
  readonly conv_clause: string | null; // 转股条款
  readonly guarantor: string | null; // 担保人
  readonly guarantee_type: string | null; // 担保方式
  readonly issue_rating: string | null; // 发行信用等级
  readonly newest_rating: string | null; // 最新信用等级
  readonly rating_comp: string | null; // 最新评级机构
}