// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：上市公司管理层 - stk_managers 的参数类型
export interface StkManagersParams {
  readonly ts_code?: string; // 股票代码
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：上市公司管理层 - stk_managers 的返回实体类型
export interface StkManagersEntity {
  readonly ts_code: string; // TS股票代码
  readonly ann_date: string; // 公告日期
  readonly name: string; // 姓名
  readonly gender: string; // 性别
  readonly lev: string; // 岗位类别
  readonly title: string; // 岗位
  readonly edu: string; // 学历
  readonly national: string; // 国籍
  readonly birthday: string; // 出生年份
  readonly begin_date: string; // 上任日期
  readonly end_date: string; // 离任日期
  readonly resume: string | null; // 个人简历
}