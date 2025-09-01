// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：采购经理人指数 - cn_pmi 的参数类型
export interface CnPmiParams {
  readonly m?: string; // 月度（202401表示，2024年1月）
  readonly start_m?: string; // 开始月度
  readonly end_m?: string; // 结束月度
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：采购经理人指数 - cn_pmi 的返回实体类型
export interface CnPmiEntity {
  readonly month: string | null; // 月份YYYYMM
  readonly pmi010000: number | null; // 制造业PMI
  readonly pmi010100: number | null; // 制造业PMI:企业规模/大型企业
  readonly pmi010200: number | null; // 制造业PMI:企业规模/中型企业
  readonly pmi010300: number | null; // 制造业PMI:企业规模/小型企业
  readonly pmi010400: number | null; // 制造业PMI:构成指数/生产指数
  readonly pmi010401: number | null; // 制造业PMI:构成指数/生产指数:企业规模/大型企业
  readonly pmi010402: number | null; // 制造业PMI:构成指数/生产指数:企业规模/中型企业
  readonly pmi010403: number | null; // 制造业PMI:构成指数/生产指数:企业规模/小型企业
  readonly pmi010500: number | null; // 制造业PMI:构成指数/新订单指数
  readonly pmi010501: number | null; // 制造业PMI:构成指数/新订单指数:企业规模/大型企业
  readonly pmi010502: number | null; // 制造业PMI:构成指数/新订单指数:企业规模/中型企业
  readonly pmi010503: number | null; // 制造业PMI:构成指数/新订单指数:企业规模/小型企业
  readonly pmi010600: number | null; // 制造业PMI:构成指数/供应商配送时间指数
  readonly pmi010601: number | null; // 制造业PMI:构成指数/供应商配送时间指数:企业规模/大型企业
  readonly pmi010602: number | null; // 制造业PMI:构成指数/供应商配送时间指数:企业规模/中型企业
  readonly pmi010603: number | null; // 制造业PMI:构成指数/供应商配送时间指数:企业规模/小型企业
  readonly pmi010700: number | null; // 制造业PMI:构成指数/原材料库存指数
  readonly pmi010701: number | null; // 制造业PMI:构成指数/原材料库存指数:企业规模/大型企业
  readonly pmi010702: number | null; // 制造业PMI:构成指数/原材料库存指数:企业规模/中型企业
  readonly pmi010703: number | null; // 制造业PMI:构成指数/原材料库存指数:企业规模/小型企业
  readonly pmi010800: number | null; // 制造业PMI:构成指数/从业人员指数
  readonly pmi010801: number | null; // 制造业PMI:构成指数/从业人员指数:企业规模/大型企业
  readonly pmi010802: number | null; // 制造业PMI:构成指数/从业人员指数:企业规模/中型企业
  readonly pmi010803: number | null; // 制造业PMI:构成指数/从业人员指数:企业规模/小型企业
  readonly pmi010900: number | null; // 制造业PMI:其他/新出口订单
  readonly pmi011000: number | null; // 制造业PMI:其他/进口
  readonly pmi011100: number | null; // 制造业PMI:其他/采购量
  readonly pmi011200: number | null; // 制造业PMI:其他/主要原材料购进价格
  readonly pmi011300: number | null; // 制造业PMI:其他/出厂价格
  readonly pmi011400: number | null; // 制造业PMI:其他/产成品库存
  readonly pmi011500: number | null; // 制造业PMI:其他/在手订单
  readonly pmi011600: number | null; // 制造业PMI:其他/生产经营活动预期
  readonly pmi011700: number | null; // 制造业PMI:分行业/装备制造业
  readonly pmi011800: number | null; // 制造业PMI:分行业/高技术制造业
  readonly pmi011900: number | null; // 制造业PMI:分行业/基础原材料制造业
  readonly pmi012000: number | null; // 制造业PMI:分行业/消费品制造业
  readonly pmi020100: number | null; // 非制造业PMI:商务活动
  readonly pmi020101: number | null; // 非制造业PMI:商务活动:分行业/建筑业
  readonly pmi020102: number | null; // 非制造业PMI:商务活动:分行业/服务业业
  readonly pmi020200: number | null; // 非制造业PMI:新订单指数
  readonly pmi020201: number | null; // 非制造业PMI:新订单指数:分行业/建筑业
  readonly pmi020202: number | null; // 非制造业PMI:新订单指数:分行业/服务业
  readonly pmi020300: number | null; // 非制造业PMI:投入品价格指数
  readonly pmi020301: number | null; // 非制造业PMI:投入品价格指数:分行业/建筑业
  readonly pmi020302: number | null; // 非制造业PMI:投入品价格指数:分行业/服务业
  readonly pmi020400: number | null; // 非制造业PMI:销售价格指数
  readonly pmi020401: number | null; // 非制造业PMI:销售价格指数:分行业/建筑业
  readonly pmi020402: number | null; // 非制造业PMI:销售价格指数:分行业/服务业
  readonly pmi020500: number | null; // 非制造业PMI:从业人员指数
  readonly pmi020501: number | null; // 非制造业PMI:从业人员指数:分行业/建筑业
  readonly pmi020502: number | null; // 非制造业PMI:从业人员指数:分行业/服务业
  readonly pmi020600: number | null; // 非制造业PMI:业务活动预期指数
  readonly pmi020601: number | null; // 非制造业PMI:业务活动预期指数:分行业/建筑业
  readonly pmi020602: number | null; // 非制造业PMI:业务活动预期指数:分行业/服务业
  readonly pmi020700: number | null; // 非制造业PMI:新出口订单
  readonly pmi020800: number | null; // 非制造业PMI:在手订单
  readonly pmi020900: number | null; // 非制造业PMI:存货
  readonly pmi021000: number | null; // 非制造业PMI:供应商配送时间
  readonly pmi030000: number | null; // 中国综合PMI:产出指数
}