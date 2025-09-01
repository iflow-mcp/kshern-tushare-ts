// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股票技术因子(专业版) - stk_factor_pro 的参数类型
export interface StkFactorProParams {
  readonly ts_code?: string; // 股票代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly trade_date?: string; // 交易日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股票技术因子(专业版) - stk_factor_pro 的返回实体类型
export interface StkFactorProEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly open: number; // 开盘价
  readonly open_hfq: number; // 开盘价
  readonly open_qfq: number; // 开盘价
  readonly high: number; // 最高价
  readonly high_hfq: number; // 最高价
  readonly high_qfq: number; // 最高价
  readonly low: number; // 最低价
  readonly low_hfq: number; // 最低价
  readonly low_qfq: number; // 最低价
  readonly close: number; // 收盘价
  readonly close_hfq: number; // 收盘价
  readonly close_qfq: number; // 收盘价
  readonly pre_close: number; // 昨收价(前复权)
  readonly change: number; // 涨跌额
  readonly pct_chg: number; // 涨跌幅 （未复权，如果是复权请用 通用行情接口 ）
  readonly vol: number; // 成交量 （手）
  readonly amount: number; // 成交额 （千元）
  readonly turnover_rate: number; // 换手率（%）
  readonly turnover_rate_f: number; // 换手率（自由流通股）
  readonly volume_ratio: number; // 量比
  readonly pe: number; // 市盈率（总市值/净利润， 亏损的PE为空）
  readonly pe_ttm: number; // 市盈率（TTM，亏损的PE为空）
  readonly pb: number; // 市净率（总市值/净资产）
  readonly ps: number; // 市销率
  readonly ps_ttm: number; // 市销率（TTM）
  readonly dv_ratio: number; // 股息率 （%）
  readonly dv_ttm: number; // 股息率（TTM）（%）
  readonly total_share: number; // 总股本 （万股）
  readonly float_share: number; // 流通股本 （万股）
  readonly free_share: number; // 自由流通股本 （万）
  readonly total_mv: number; // 总市值 （万元）
  readonly circ_mv: number; // 流通市值（万元）
  readonly adj_factor: number; // 复权因子
  readonly asi_bfq: number; // 振动升降指标-OPEN, CLOSE, HIGH, LOW, M1=26, M2=10
  readonly asi_hfq: number; // 振动升降指标-OPEN, CLOSE, HIGH, LOW, M1=26, M2=10
  readonly asi_qfq: number; // 振动升降指标-OPEN, CLOSE, HIGH, LOW, M1=26, M2=10
  readonly asit_bfq: number; // 振动升降指标-OPEN, CLOSE, HIGH, LOW, M1=26, M2=10
  readonly asit_hfq: number; // 振动升降指标-OPEN, CLOSE, HIGH, LOW, M1=26, M2=10
  readonly asit_qfq: number; // 振动升降指标-OPEN, CLOSE, HIGH, LOW, M1=26, M2=10
  readonly atr_bfq: number; // 真实波动N日平均值-CLOSE, HIGH, LOW, N=20
  readonly atr_hfq: number; // 真实波动N日平均值-CLOSE, HIGH, LOW, N=20
  readonly atr_qfq: number; // 真实波动N日平均值-CLOSE, HIGH, LOW, N=20
  readonly bbi_bfq: number; // BBI多空指标-CLOSE, M1=3, M2=6, M3=12, M4=20
  readonly bbi_hfq: number; // BBI多空指标-CLOSE, M1=3, M2=6, M3=12, M4=21
  readonly bbi_qfq: number; // BBI多空指标-CLOSE, M1=3, M2=6, M3=12, M4=22
  readonly bias1_bfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly bias1_hfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly bias1_qfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly bias2_bfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly bias2_hfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly bias2_qfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly bias3_bfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly bias3_hfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly bias3_qfq: number; // BIAS乖离率-CLOSE, L1=6, L2=12, L3=24
  readonly boll_lower_bfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly boll_lower_hfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly boll_lower_qfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly boll_mid_bfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly boll_mid_hfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly boll_mid_qfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly boll_upper_bfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly boll_upper_hfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly boll_upper_qfq: number; // BOLL指标，布林带-CLOSE, N=20, P=2
  readonly brar_ar_bfq: number; //  BRAR情绪指标-OPEN, CLOSE, HIGH, LOW, M1=26
  readonly brar_ar_hfq: number; //  BRAR情绪指标-OPEN, CLOSE, HIGH, LOW, M1=26
  readonly brar_ar_qfq: number; //  BRAR情绪指标-OPEN, CLOSE, HIGH, LOW, M1=26
  readonly brar_br_bfq: number; //  BRAR情绪指标-OPEN, CLOSE, HIGH, LOW, M1=26
  readonly brar_br_hfq: number; //  BRAR情绪指标-OPEN, CLOSE, HIGH, LOW, M1=26
  readonly brar_br_qfq: number; //  BRAR情绪指标-OPEN, CLOSE, HIGH, LOW, M1=26
  readonly cci_bfq: number; // 顺势指标又叫CCI指标-CLOSE, HIGH, LOW, N=14
  readonly cci_hfq: number; // 顺势指标又叫CCI指标-CLOSE, HIGH, LOW, N=14
  readonly cci_qfq: number; // 顺势指标又叫CCI指标-CLOSE, HIGH, LOW, N=14
  readonly cr_bfq: number; // CR价格动量指标-CLOSE, HIGH, LOW, N=20
  readonly cr_hfq: number; // CR价格动量指标-CLOSE, HIGH, LOW, N=20
  readonly cr_qfq: number; // CR价格动量指标-CLOSE, HIGH, LOW, N=20
  readonly dfma_dif_bfq: number; // 平行线差指标-CLOSE, N1=10, N2=50, M=10
  readonly dfma_dif_hfq: number; // 平行线差指标-CLOSE, N1=10, N2=50, M=10
  readonly dfma_dif_qfq: number; // 平行线差指标-CLOSE, N1=10, N2=50, M=10
  readonly dfma_difma_bfq: number; // 平行线差指标-CLOSE, N1=10, N2=50, M=10
  readonly dfma_difma_hfq: number; // 平行线差指标-CLOSE, N1=10, N2=50, M=10
  readonly dfma_difma_qfq: number; // 平行线差指标-CLOSE, N1=10, N2=50, M=10
  readonly dmi_adx_bfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_adx_hfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_adx_qfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_adxr_bfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_adxr_hfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_adxr_qfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_mdi_bfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_mdi_hfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_mdi_qfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_pdi_bfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_pdi_hfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly dmi_pdi_qfq: number; //  动向指标-CLOSE, HIGH, LOW, M1=14, M2=6
  readonly downdays: number; // 连跌天数
  readonly updays: number; // 连涨天数
  readonly dpo_bfq: number; // 区间震荡线-CLOSE, M1=20, M2=10, M3=6
  readonly dpo_hfq: number; // 区间震荡线-CLOSE, M1=20, M2=10, M3=6
  readonly dpo_qfq: number; // 区间震荡线-CLOSE, M1=20, M2=10, M3=6
  readonly madpo_bfq: number; // 区间震荡线-CLOSE, M1=20, M2=10, M3=6
  readonly madpo_hfq: number; // 区间震荡线-CLOSE, M1=20, M2=10, M3=6
  readonly madpo_qfq: number; // 区间震荡线-CLOSE, M1=20, M2=10, M3=6
  readonly ema_bfq_10: number; // 指数移动平均-N=10
  readonly ema_bfq_20: number; // 指数移动平均-N=20
  readonly ema_bfq_250: number; // 指数移动平均-N=250
  readonly ema_bfq_30: number; // 指数移动平均-N=30
  readonly ema_bfq_5: number; // 指数移动平均-N=5
  readonly ema_bfq_60: number; // 指数移动平均-N=60
  readonly ema_bfq_90: number; // 指数移动平均-N=90
  readonly ema_hfq_10: number; // 指数移动平均-N=10
  readonly ema_hfq_20: number; // 指数移动平均-N=20
  readonly ema_hfq_250: number; // 指数移动平均-N=250
  readonly ema_hfq_30: number; // 指数移动平均-N=30
  readonly ema_hfq_5: number; // 指数移动平均-N=5
  readonly ema_hfq_60: number; // 指数移动平均-N=60
  readonly ema_hfq_90: number; // 指数移动平均-N=90
  readonly ema_qfq_10: number; // 指数移动平均-N=10
  readonly ema_qfq_20: number; // 指数移动平均-N=20
  readonly ema_qfq_250: number; // 指数移动平均-N=250
  readonly ema_qfq_30: number; // 指数移动平均-N=30
  readonly ema_qfq_5: number; // 指数移动平均-N=5
  readonly ema_qfq_60: number; // 指数移动平均-N=60
  readonly ema_qfq_90: number; // 指数移动平均-N=90
  readonly emv_bfq: number; // 简易波动指标-HIGH, LOW, VOL, N=14, M=9
  readonly emv_hfq: number; // 简易波动指标-HIGH, LOW, VOL, N=14, M=9
  readonly emv_qfq: number; // 简易波动指标-HIGH, LOW, VOL, N=14, M=9
  readonly maemv_bfq: number; // 简易波动指标-HIGH, LOW, VOL, N=14, M=9
  readonly maemv_hfq: number; // 简易波动指标-HIGH, LOW, VOL, N=14, M=9
  readonly maemv_qfq: number; // 简易波动指标-HIGH, LOW, VOL, N=14, M=9
  readonly expma_12_bfq: number; // EMA指数平均数指标-CLOSE, N1=12, N2=50
  readonly expma_12_hfq: number; // EMA指数平均数指标-CLOSE, N1=12, N2=50
  readonly expma_12_qfq: number; // EMA指数平均数指标-CLOSE, N1=12, N2=50
  readonly expma_50_bfq: number; // EMA指数平均数指标-CLOSE, N1=12, N2=50
  readonly expma_50_hfq: number; // EMA指数平均数指标-CLOSE, N1=12, N2=50
  readonly expma_50_qfq: number; // EMA指数平均数指标-CLOSE, N1=12, N2=50
  readonly kdj_bfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly kdj_hfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly kdj_qfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly kdj_d_bfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly kdj_d_hfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly kdj_d_qfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly kdj_k_bfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly kdj_k_hfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly kdj_k_qfq: number; // KDJ指标-CLOSE, HIGH, LOW, N=9, M1=3, M2=3
  readonly ktn_down_bfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly ktn_down_hfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly ktn_down_qfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly ktn_mid_bfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly ktn_mid_hfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly ktn_mid_qfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly ktn_upper_bfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly ktn_upper_hfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly ktn_upper_qfq: number; // 肯特纳交易通道, N选20日，ATR选10日-CLOSE, HIGH, LOW, N=20, M=10
  readonly lowdays: number; // LOWRANGE(LOW)表示当前最低价是近多少周期内最低价的最小值
  readonly topdays: number; // TOPRANGE(HIGH)表示当前最高价是近多少周期内最高价的最大值
  readonly ma_bfq_10: number; // 简单移动平均-N=10
  readonly ma_bfq_20: number; // 简单移动平均-N=20
  readonly ma_bfq_250: number; // 简单移动平均-N=250
  readonly ma_bfq_30: number; // 简单移动平均-N=30
  readonly ma_bfq_5: number; // 简单移动平均-N=5
  readonly ma_bfq_60: number; // 简单移动平均-N=60
  readonly ma_bfq_90: number; // 简单移动平均-N=90
  readonly ma_hfq_10: number; // 简单移动平均-N=10
  readonly ma_hfq_20: number; // 简单移动平均-N=20
  readonly ma_hfq_250: number; // 简单移动平均-N=250
  readonly ma_hfq_30: number; // 简单移动平均-N=30
  readonly ma_hfq_5: number; // 简单移动平均-N=5
  readonly ma_hfq_60: number; // 简单移动平均-N=60
  readonly ma_hfq_90: number; // 简单移动平均-N=90
  readonly ma_qfq_10: number; // 简单移动平均-N=10
  readonly ma_qfq_20: number; // 简单移动平均-N=20
  readonly ma_qfq_250: number; // 简单移动平均-N=250
  readonly ma_qfq_30: number; // 简单移动平均-N=30
  readonly ma_qfq_5: number; // 简单移动平均-N=5
  readonly ma_qfq_60: number; // 简单移动平均-N=60
  readonly ma_qfq_90: number; // 简单移动平均-N=90
  readonly macd_bfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly macd_hfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly macd_qfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly macd_dea_bfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly macd_dea_hfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly macd_dea_qfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly macd_dif_bfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly macd_dif_hfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly macd_dif_qfq: number; // MACD指标-CLOSE, SHORT=12, LONG=26, M=9
  readonly mass_bfq: number; // 梅斯线-HIGH, LOW, N1=9, N2=25, M=6
  readonly mass_hfq: number; // 梅斯线-HIGH, LOW, N1=9, N2=25, M=6
  readonly mass_qfq: number; // 梅斯线-HIGH, LOW, N1=9, N2=25, M=6
  readonly ma_mass_bfq: number; // 梅斯线-HIGH, LOW, N1=9, N2=25, M=6
  readonly ma_mass_hfq: number; // 梅斯线-HIGH, LOW, N1=9, N2=25, M=6
  readonly ma_mass_qfq: number; // 梅斯线-HIGH, LOW, N1=9, N2=25, M=6
  readonly mfi_bfq: number; // MFI指标是成交量的RSI指标-CLOSE, HIGH, LOW, VOL, N=14
  readonly mfi_hfq: number; // MFI指标是成交量的RSI指标-CLOSE, HIGH, LOW, VOL, N=14
  readonly mfi_qfq: number; // MFI指标是成交量的RSI指标-CLOSE, HIGH, LOW, VOL, N=14
  readonly mtm_bfq: number; // 动量指标-CLOSE, N=12, M=6
  readonly mtm_hfq: number; // 动量指标-CLOSE, N=12, M=6
  readonly mtm_qfq: number; // 动量指标-CLOSE, N=12, M=6
  readonly mtmma_bfq: number; // 动量指标-CLOSE, N=12, M=6
  readonly mtmma_hfq: number; // 动量指标-CLOSE, N=12, M=6
  readonly mtmma_qfq: number; // 动量指标-CLOSE, N=12, M=6
  readonly obv_bfq: number; // 能量潮指标-CLOSE, VOL
  readonly obv_hfq: number; // 能量潮指标-CLOSE, VOL
  readonly obv_qfq: number; // 能量潮指标-CLOSE, VOL
  readonly psy_bfq: number; // 投资者对股市涨跌产生心理波动的情绪指标-CLOSE, N=12, M=6
  readonly psy_hfq: number; // 投资者对股市涨跌产生心理波动的情绪指标-CLOSE, N=12, M=6
  readonly psy_qfq: number; // 投资者对股市涨跌产生心理波动的情绪指标-CLOSE, N=12, M=6
  readonly psyma_bfq: number; // 投资者对股市涨跌产生心理波动的情绪指标-CLOSE, N=12, M=6
  readonly psyma_hfq: number; // 投资者对股市涨跌产生心理波动的情绪指标-CLOSE, N=12, M=6
  readonly psyma_qfq: number; // 投资者对股市涨跌产生心理波动的情绪指标-CLOSE, N=12, M=6
  readonly roc_bfq: number; // 变动率指标-CLOSE, N=12, M=6
  readonly roc_hfq: number; // 变动率指标-CLOSE, N=12, M=6
  readonly roc_qfq: number; // 变动率指标-CLOSE, N=12, M=6
  readonly maroc_bfq: number; // 变动率指标-CLOSE, N=12, M=6
  readonly maroc_hfq: number; // 变动率指标-CLOSE, N=12, M=6
  readonly maroc_qfq: number; // 变动率指标-CLOSE, N=12, M=6
  readonly rsi_bfq_12: number; // RSI指标-CLOSE, N=12
  readonly rsi_bfq_24: number; // RSI指标-CLOSE, N=24
  readonly rsi_bfq_6: number; // RSI指标-CLOSE, N=6
  readonly rsi_hfq_12: number; // RSI指标-CLOSE, N=12
  readonly rsi_hfq_24: number; // RSI指标-CLOSE, N=24
  readonly rsi_hfq_6: number; // RSI指标-CLOSE, N=6
  readonly rsi_qfq_12: number; // RSI指标-CLOSE, N=12
  readonly rsi_qfq_24: number; // RSI指标-CLOSE, N=24
  readonly rsi_qfq_6: number; // RSI指标-CLOSE, N=6
  readonly taq_down_bfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly taq_down_hfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly taq_down_qfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly taq_mid_bfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly taq_mid_hfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly taq_mid_qfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly taq_up_bfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly taq_up_hfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly taq_up_qfq: number; // 唐安奇通道(海龟)交易指标-HIGH, LOW, 20
  readonly trix_bfq: number; // 三重指数平滑平均线-CLOSE, M1=12, M2=20
  readonly trix_hfq: number; // 三重指数平滑平均线-CLOSE, M1=12, M2=20
  readonly trix_qfq: number; // 三重指数平滑平均线-CLOSE, M1=12, M2=20
  readonly trma_bfq: number; // 三重指数平滑平均线-CLOSE, M1=12, M2=20
  readonly trma_hfq: number; // 三重指数平滑平均线-CLOSE, M1=12, M2=20
  readonly trma_qfq: number; // 三重指数平滑平均线-CLOSE, M1=12, M2=20
  readonly vr_bfq: number; // VR容量比率-CLOSE, VOL, M1=26
  readonly vr_hfq: number; // VR容量比率-CLOSE, VOL, M1=26
  readonly vr_qfq: number; // VR容量比率-CLOSE, VOL, M1=26
  readonly wr_bfq: number; // W&R 威廉指标-CLOSE, HIGH, LOW, N=10, N1=6
  readonly wr_hfq: number; // W&R 威廉指标-CLOSE, HIGH, LOW, N=10, N1=6
  readonly wr_qfq: number; // W&R 威廉指标-CLOSE, HIGH, LOW, N=10, N1=6
  readonly wr1_bfq: number; // W&R 威廉指标-CLOSE, HIGH, LOW, N=10, N1=6
  readonly wr1_hfq: number; // W&R 威廉指标-CLOSE, HIGH, LOW, N=10, N1=6
  readonly wr1_qfq: number; // W&R 威廉指标-CLOSE, HIGH, LOW, N=10, N1=6
  readonly xsii_td1_bfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td1_hfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td1_qfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td2_bfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td2_hfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td2_qfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td3_bfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td3_hfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td3_qfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td4_bfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td4_hfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
  readonly xsii_td4_qfq: number; // 薛斯通道II-CLOSE, HIGH, LOW, N=102, M=7
}