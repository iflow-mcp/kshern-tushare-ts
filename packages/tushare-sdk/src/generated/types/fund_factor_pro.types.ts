// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：场内基金技术因子(专业版) - fund_factor_pro 的参数类型
export interface FundFactorProParams {
  readonly ts_code?: string; // 基金代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly trade_date?: string; // 交易日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：场内基金技术因子(专业版) - fund_factor_pro 的返回实体类型
export interface FundFactorProEntity {
  readonly ts_code: string; // 基金代码
  readonly trade_date: string; // 交易日期
  readonly trade_date_doris: string; // 日期
  readonly open: number; // 开盘价
  readonly high: number; // 最高价
  readonly low: number; // 最低价
  readonly close: number; // 收盘价
  readonly pre_close: number; // 昨收价
  readonly change: number; // 涨跌额
  readonly pct_change: number; // 涨跌幅 （未复权，如果是复权请用 通用行情接口 ）
  readonly vol: number; // 成交量 （手）
  readonly amount: number; // 成交额 （千元）
  readonly asi_bfq: number; // 振动升降指标-OPEN, CLOSE, HIGH, LOW, M1=26, M2=10
  readonly asit_bfq: number; // 振动升降指标-OPEN, CLOSE, HIGH, LOW, M1=26, M2=10
  readonly atr_bfq: number; // 真实波动N日平均值-CLOSE, HIGH, LOW, N=20
  readonly bbi_bfq: number; // BBI多空指标-CLOSE, M1=3, M2=6, M3=12, M4=20
  readonly bias1_bfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly bias2_bfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly bias3_bfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly boll_lower_bfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly boll_mid_bfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly boll_upper_bfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly brar_ar_bfq: number; //  BRAR情绪指标-OPEN, CLOSE, HIGH, LOW, M1=26
  readonly brar_br_bfq: number; //  BRAR情绪指标-OPEN, CLOSE, HIGH, LOW, M1=26
  readonly cci_bfq: number; // 顺势指标又叫CCI指标-CLOSE, HIGH, LOW, N=14
  readonly cr_bfq: number; // CR价格动量指标-CLOSE, HIGH, LOW, N=20
  readonly dfma_dif_bfq: number; // 平行线差指标-CLOSE, N1=10, N2=50, M=10
  readonly dfma_difma_bfq: number; // 平行线差指标-CLOSE, N1=10, N2=50, M=10
  readonly dmi_adx_bfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_adxr_bfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_mdi_bfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_pdi_bfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly downdays: number; // 连跌天数
  readonly updays: number; // 连涨天数
  readonly dpo_bfq: number; // 区间震荡线-CLOSE, M1=20, M2=10, M3=6
  readonly madpo_bfq: number; // 区间震荡线-CLOSE, M1=20, M2=10, M3=6
  readonly ema_bfq_10: number; // 指数移动平均-N=10
  readonly ema_bfq_20: number; // 指数移动平均-N=20
  readonly ema_bfq_250: number; // 指数移动平均-N=250
  readonly ema_bfq_30: number; // 指数移动平均-N=30
  readonly ema_bfq_5: number; // 指数移动平均-N=5
  readonly ema_bfq_60: number; // 指数移动平均-N=60
  readonly ema_bfq_90: number; // 指数移动平均-N=90
  readonly emv_bfq: number; // 简易波动指标-HIGH, LOW, VOL, N=14, M=9
  readonly maemv_bfq: number; // 简易波动指标-HIGH, LOW, VOL, N=14, M=9
  readonly expma_12_bfq: number; // EMA指数平均数指标-CLOSE, N1=12, N2=50
  readonly expma_50_bfq: number; // EMA指数平均数指标-CLOSE, N1=12, N2=50
  readonly kdj_bfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly kdj_d_bfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly kdj_k_bfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly ktn_down_bfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly ktn_mid_bfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly ktn_upper_bfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly lowdays: number; // LOWRANGE(LOW)表示当前最低价是近多少周期内最低价的最小值
  readonly topdays: number; // TOPRANGE(HIGH)表示当前最高价是近多少周期内最高价的最大值
  readonly ma_bfq_10: number; // 简单移动平均-N=10
  readonly ma_bfq_20: number; // 简单移动平均-N=20
  readonly ma_bfq_250: number; // 简单移动平均-N=250
  readonly ma_bfq_30: number; // 简单移动平均-N=30
  readonly ma_bfq_5: number; // 简单移动平均-N=5
  readonly ma_bfq_60: number; // 简单移动平均-N=60
  readonly ma_bfq_90: number; // 简单移动平均-N=90
  readonly macd_bfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly macd_dea_bfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly macd_dif_bfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly mass_bfq: number; // 梅斯线-HIGH, LOW, N1=9, N2=25, M=6
  readonly ma_mass_bfq: number; // 梅斯线-HIGH, LOW, N1=9, N2=25, M=6
  readonly mfi_bfq: number; // MFI指标是成交量的RSI指标-CLOSE, HIGH, LOW, VOL, N=14
  readonly mtm_bfq: number; // 动量指标-CLOSE, N=12, M=6
  readonly mtmma_bfq: number; // 动量指标-CLOSE, N=12, M=6
  readonly obv_bfq: number; // 能量潮指标-CLOSE, VOL
  readonly psy_bfq: number; // 投资者对股市涨跌产生心理波动的情绪指标-CLOSE, N=12, M=6
  readonly psyma_bfq: number; // 投资者对股市涨跌产生心理波动的情绪指标-CLOSE, N=12, M=6
  readonly roc_bfq: number; // 变动率指标-CLOSE, N=12, M=6
  readonly maroc_bfq: number; // 变动率指标-CLOSE, N=12, M=6
  readonly rsi_bfq_12: number; // RSI指标-CLOSE, N=12
  readonly rsi_bfq_24: number; // RSI指标-CLOSE, N=24
  readonly rsi_bfq_6: number; // RSI指标-CLOSE, N=6
  readonly taq_down_bfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly taq_mid_bfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly taq_up_bfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly trix_bfq: number; // 三重指数平滑平均线-CLOSE, M1=12, M2=20
  readonly trma_bfq: number; // 三重指数平滑平均线-CLOSE, M1=12, M2=20
  readonly vr_bfq: number; // VR容量比率-CLOSE, VOL, M1=26
  readonly wr_bfq: number; // W&R 威廉指标-CLOSE, HIGH, LOW, N=10, N1=6
  readonly wr1_bfq: number; // W&R 威廉指标-CLOSE, HIGH, LOW, N=10, N1=6
  readonly xsii_td1_bfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td2_bfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td3_bfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td4_bfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
}