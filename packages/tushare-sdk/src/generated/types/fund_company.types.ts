// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：公募基金公司 - fund_company 的参数类型
export interface FundCompanyParams {
  readonly setup_date?: string; // 成立日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：公募基金公司 - fund_company 的返回实体类型
export interface FundCompanyEntity {
  readonly name: string; // 公司名称
  readonly shortname: string; // 简称
  readonly short_enname: string | null; // 英文缩写
  readonly province: string; // 省份
  readonly city: string; // 城市
  readonly address: string; // 注册地址
  readonly phone: string; // 电话
  readonly office: string; // 办公地址
  readonly website: string; // 公司网址
  readonly chairman: string; // 法人代表
  readonly manager: string; // 总经理
  readonly reg_capital: number; // 注册资本
  readonly setup_date: string; // 成立日期
  readonly end_date: string; // 公司终止日期
  readonly employees: number; // 员工总数
  readonly main_business: string; // 主要产品及业务
  readonly org_code: string; // 组织机构代码
  readonly credit_code: string; // 统一社会信用代码
}