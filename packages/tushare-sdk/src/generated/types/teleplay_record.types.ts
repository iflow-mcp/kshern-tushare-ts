// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：全国拍摄制作电视剧备案数据 - teleplay_record 的参数类型
export interface TeleplayRecordParams {
  readonly report_date?: string; // 备案月份
  readonly start_date?: string; // 备案开始月份（YYYYMM）
  readonly end_date?: string; // 备案结束月份（YYYYMM）
  readonly org?: string; // 备案机构
  readonly name?: string; // 电视剧名称
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：全国拍摄制作电视剧备案数据 - teleplay_record 的返回实体类型
export interface TeleplayRecordEntity {
  readonly name: string; // 电视剧名称
  readonly classify: string; // 题材
  readonly types: string; // 体裁
  readonly org: string; // 报备机构
  readonly report_date: string; // 报备时间
  readonly license_key: string; // 许可证号
  readonly episodes: string; // 集数
  readonly shooting_date: string; // 拍摄时间
  readonly prod_cycle: string; // 制作周期
  readonly content: string; // 内容提要
  readonly pro_opi: string; // 省级管理部门备案意见
  readonly dept_opi: string; // 相关部门意见
  readonly remarks: string; // 备注
}