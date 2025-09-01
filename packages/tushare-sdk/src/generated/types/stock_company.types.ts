// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：上市公司基本信息 - stock_company 的参数类型
export interface StockCompanyParams {
  readonly ts_code?: string; // TS股票代码
  readonly exchange?: string; // 交易所代码
  readonly status?: string; // 状态
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：上市公司基本信息 - stock_company 的返回实体类型
export interface StockCompanyEntity {
  readonly ts_code: string; // 股票代码
  readonly com_name: string; // 公司全称
  readonly com_id: string; // 统一社会信用代码
  readonly chairman: string; // 法人代表
  readonly manager: string; // 总经理
  readonly secretary: string; // 董秘
  readonly reg_capital: number; // 注册资本
  readonly setup_date: string; // 注册日期
  readonly province: string; // 所在省份
  readonly city: string; // 所在城市
  readonly introduction: string; // 公司介绍
  readonly website: string; // 公司主页
  readonly email: string; // 电子邮件
  readonly office: string; // 办公室
  readonly ann_date: string | null; // 公告日期
  readonly business_scope: string; // 经营范围
  readonly employees: number; // 员工人数
  readonly main_business: string; // 主要业务及产品
  readonly exchange: string; // 交易所代码SSE上交所 SZSE深交所 HKEX港交所
}