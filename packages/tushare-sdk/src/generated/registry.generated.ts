// 中文注释：由 tushare-docgen 自动生成，请勿手改
import { list } from '../registry.core.js';
import type { FundBasicEntity, FundBasicParams } from './types/fund_basic.types.js';
import type { StockBasicEntity, StockBasicParams } from './types/stock_basic.types.js';
import type { TradeCalEntity, TradeCalParams } from './types/trade_cal.types.js';
import type { DailyEntity, DailyParams } from './types/daily.types.js';
import type { AdjFactorEntity, AdjFactorParams } from './types/adj_factor.types.js';
import type { DailyBasicEntity, DailyBasicParams } from './types/daily_basic.types.js';
import type { IncomeEntity, IncomeParams } from './types/income.types.js';
import type { BalancesheetEntity, BalancesheetParams } from './types/balancesheet.types.js';
import type { CashflowEntity, CashflowParams } from './types/cashflow.types.js';
import type { ForecastEntity, ForecastParams } from './types/forecast.types.js';
import type { ExpressEntity, ExpressParams } from './types/express.types.js';
import type { MoneyflowHsgtEntity, MoneyflowHsgtParams } from './types/moneyflow_hsgt.types.js';
import type { HsgtTop10Entity, HsgtTop10Params } from './types/hsgt_top10.types.js';
import type { GgtTop10Entity, GgtTop10Params } from './types/ggt_top10.types.js';
import type { CoinpairEntity, CoinpairParams } from './types/coinpair.types.js';
import type { CoinlistEntity, CoinlistParams } from './types/coinlist.types.js';
import type { CoincapEntity, CoincapParams } from './types/coincap.types.js';
import type { MarginEntity, MarginParams } from './types/margin.types.js';
import type { MarginDetailEntity, MarginDetailParams } from './types/margin_detail.types.js';
import type { Top10HoldersEntity, Top10HoldersParams } from './types/top10_holders.types.js';
import type { Top10FloatholdersEntity, Top10FloatholdersParams } from './types/top10_floatholders.types.js';
import type { CoinfeesEntity, CoinfeesParams } from './types/coinfees.types.js';
import type { CoinexchangesEntity, CoinexchangesParams } from './types/coinexchanges.types.js';
import type { JinseEntity, JinseParams } from './types/jinse.types.js';
import type { Btc8Entity, Btc8Params } from './types/btc8.types.js';
import type { BishijieEntity, BishijieParams } from './types/bishijie.types.js';
import type { ExchangeAnnEntity, ExchangeAnnParams } from './types/exchange_ann.types.js';
import type { BtcMarketcapEntity, BtcMarketcapParams } from './types/btc_marketcap.types.js';
import type { BtcPricevolEntity, BtcPricevolParams } from './types/btc_pricevol.types.js';
import type { FinaIndicatorEntity, FinaIndicatorParams } from './types/fina_indicator.types.js';
import type { FinaAuditEntity, FinaAuditParams } from './types/fina_audit.types.js';
import type { FinaMainbzEntity, FinaMainbzParams } from './types/fina_mainbz.types.js';
import type { TmtTwincomedetailEntity, TmtTwincomedetailParams } from './types/tmt_twincomedetail.types.js';
import type { TmtTwincomeEntity, TmtTwincomeParams } from './types/tmt_twincome.types.js';
import type { ExchangeTwitterEntity, ExchangeTwitterParams } from './types/exchange_twitter.types.js';
import type { IndexBasicEntity, IndexBasicParams } from './types/index_basic.types.js';
import type { IndexDailyEntity, IndexDailyParams } from './types/index_daily.types.js';
import type { IndexWeightEntity, IndexWeightParams } from './types/index_weight.types.js';
import type { UbindexConstituentsEntity, UbindexConstituentsParams } from './types/ubindex_constituents.types.js';
import type { NamechangeEntity, NamechangeParams } from './types/namechange.types.js';
import type { DividendEntity, DividendParams } from './types/dividend.types.js';
import type { TwitterKolEntity, TwitterKolParams } from './types/twitter_kol.types.js';
import type { TopListEntity, TopListParams } from './types/top_list.types.js';
import type { TopInstEntity, TopInstParams } from './types/top_inst.types.js';
import type { PledgeStatEntity, PledgeStatParams } from './types/pledge_stat.types.js';
import type { PledgeDetailEntity, PledgeDetailParams } from './types/pledge_detail.types.js';
import type { StockCompanyEntity, StockCompanyParams } from './types/stock_company.types.js';
import type { BoMonthlyEntity, BoMonthlyParams } from './types/bo_monthly.types.js';
import type { BoWeeklyEntity, BoWeeklyParams } from './types/bo_weekly.types.js';
import type { BoDailyEntity, BoDailyParams } from './types/bo_daily.types.js';
import type { BoCinemaEntity, BoCinemaParams } from './types/bo_cinema.types.js';
import type { FundCompanyEntity, FundCompanyParams } from './types/fund_company.types.js';
import type { FundNavEntity, FundNavParams } from './types/fund_nav.types.js';
import type { FundDivEntity, FundDivParams } from './types/fund_div.types.js';
import type { FundPortfolioEntity, FundPortfolioParams } from './types/fund_portfolio.types.js';
import type { NewShareEntity, NewShareParams } from './types/new_share.types.js';
import type { RepurchaseEntity, RepurchaseParams } from './types/repurchase.types.js';
import type { ConceptEntity, ConceptParams } from './types/concept.types.js';
import type { ConceptDetailEntity, ConceptDetailParams } from './types/concept_detail.types.js';
import type { FundDailyEntity, FundDailyParams } from './types/fund_daily.types.js';
import type { IndexDailybasicEntity, IndexDailybasicParams } from './types/index_dailybasic.types.js';
import type { FutBasicEntity, FutBasicParams } from './types/fut_basic.types.js';
import type { FutDailyEntity, FutDailyParams } from './types/fut_daily.types.js';
import type { FutHoldingEntity, FutHoldingParams } from './types/fut_holding.types.js';
import type { FutWsrEntity, FutWsrParams } from './types/fut_wsr.types.js';
import type { FutSettleEntity, FutSettleParams } from './types/fut_settle.types.js';
import type { NewsEntity, NewsParams } from './types/news.types.js';
import type { WeeklyEntity, WeeklyParams } from './types/weekly.types.js';
import type { MonthlyEntity, MonthlyParams } from './types/monthly.types.js';
import type { ShiborEntity, ShiborParams } from './types/shibor.types.js';
import type { ShiborQuoteEntity, ShiborQuoteParams } from './types/shibor_quote.types.js';
import type { ShiborLprEntity, ShiborLprParams } from './types/shibor_lpr.types.js';
import type { LiborEntity, LiborParams } from './types/libor.types.js';
import type { HiborEntity, HiborParams } from './types/hibor.types.js';
import type { CctvNewsEntity, CctvNewsParams } from './types/cctv_news.types.js';
import type { FilmRecordEntity, FilmRecordParams } from './types/film_record.types.js';
import type { OptBasicEntity, OptBasicParams } from './types/opt_basic.types.js';
import type { OptDailyEntity, OptDailyParams } from './types/opt_daily.types.js';
import type { ShareFloatEntity, ShareFloatParams } from './types/share_float.types.js';
import type { BlockTradeEntity, BlockTradeParams } from './types/block_trade.types.js';
import type { DisclosureDateEntity, DisclosureDateParams } from './types/disclosure_date.types.js';
import type { StkAccountEntity, StkAccountParams } from './types/stk_account.types.js';
import type { StkAccountOldEntity, StkAccountOldParams } from './types/stk_account_old.types.js';
import type { StkHoldernumberEntity, StkHoldernumberParams } from './types/stk_holdernumber.types.js';
import type { MoneyflowEntity, MoneyflowParams } from './types/moneyflow.types.js';
import type { IndexWeeklyEntity, IndexWeeklyParams } from './types/index_weekly.types.js';
import type { IndexMonthlyEntity, IndexMonthlyParams } from './types/index_monthly.types.js';
import type { WzIndexEntity, WzIndexParams } from './types/wz_index.types.js';
import type { GzIndexEntity, GzIndexParams } from './types/gz_index.types.js';
import type { StkHoldertradeEntity, StkHoldertradeParams } from './types/stk_holdertrade.types.js';
import type { AnnsDEntity, AnnsDParams } from './types/anns_d.types.js';
import type { FxObasicEntity, FxObasicParams } from './types/fx_obasic.types.js';
import type { FxDailyEntity, FxDailyParams } from './types/fx_daily.types.js';
import type { TeleplayRecordEntity, TeleplayRecordParams } from './types/teleplay_record.types.js';
import type { IndexClassifyEntity, IndexClassifyParams } from './types/index_classify.types.js';
import type { StkLimitEntity, StkLimitParams } from './types/stk_limit.types.js';
import type { CbBasicEntity, CbBasicParams } from './types/cb_basic.types.js';
import type { CbIssueEntity, CbIssueParams } from './types/cb_issue.types.js';
import type { CbDailyEntity, CbDailyParams } from './types/cb_daily.types.js';
import type { HkHoldEntity, HkHoldParams } from './types/hk_hold.types.js';
import type { FutMappingEntity, FutMappingParams } from './types/fut_mapping.types.js';
import type { HkBasicEntity, HkBasicParams } from './types/hk_basic.types.js';
import type { HkDailyEntity, HkDailyParams } from './types/hk_daily.types.js';
import type { StkManagersEntity, StkManagersParams } from './types/stk_managers.types.js';
import type { StkRewardsEntity, StkRewardsParams } from './types/stk_rewards.types.js';
import type { MajorNewsEntity, MajorNewsParams } from './types/major_news.types.js';
import type { GgtDailyEntity, GgtDailyParams } from './types/ggt_daily.types.js';
import type { GgtMonthlyEntity, GgtMonthlyParams } from './types/ggt_monthly.types.js';
import type { FundAdjEntity, FundAdjParams } from './types/fund_adj.types.js';
import type { YcCbEntity, YcCbParams } from './types/yc_cb.types.js';
import type { FundShareEntity, FundShareParams } from './types/fund_share.types.js';
import type { FundManagerEntity, FundManagerParams } from './types/fund_manager.types.js';
import type { IndexGlobalEntity, IndexGlobalParams } from './types/index_global.types.js';
import type { SuspendDEntity, SuspendDParams } from './types/suspend_d.types.js';
import type { DailyInfoEntity, DailyInfoParams } from './types/daily_info.types.js';
import type { FutWeeklyDetailEntity, FutWeeklyDetailParams } from './types/fut_weekly_detail.types.js';
import type { UsTycrEntity, UsTycrParams } from './types/us_tycr.types.js';
import type { UsTrycrEntity, UsTrycrParams } from './types/us_trycr.types.js';
import type { UsTbrEntity, UsTbrParams } from './types/us_tbr.types.js';
import type { UsTltrEntity, UsTltrParams } from './types/us_tltr.types.js';
import type { UsTrltrEntity, UsTrltrParams } from './types/us_trltr.types.js';
import type { CnGdpEntity, CnGdpParams } from './types/cn_gdp.types.js';
import type { CnCpiEntity, CnCpiParams } from './types/cn_cpi.types.js';
import type { EcoCalEntity, EcoCalParams } from './types/eco_cal.types.js';
import type { CoinBarEntity, CoinBarParams } from './types/coin_bar.types.js';
import type { CnMEntity, CnMParams } from './types/cn_m.types.js';
import type { CnPpiEntity, CnPpiParams } from './types/cn_ppi.types.js';
import type { CbPriceChgEntity, CbPriceChgParams } from './types/cb_price_chg.types.js';
import type { CbShareEntity, CbShareParams } from './types/cb_share.types.js';
import type { HkTradecalEntity, HkTradecalParams } from './types/hk_tradecal.types.js';
import type { UsBasicEntity, UsBasicParams } from './types/us_basic.types.js';
import type { UsTradecalEntity, UsTradecalParams } from './types/us_tradecal.types.js';
import type { UsDailyEntity, UsDailyParams } from './types/us_daily.types.js';
import type { BakDailyEntity, BakDailyParams } from './types/bak_daily.types.js';
import type { RepoDailyEntity, RepoDailyParams } from './types/repo_daily.types.js';
import type { CoinPairEntity, CoinPairParams } from './types/coin_pair.types.js';
import type { ThsIndexEntity, ThsIndexParams } from './types/ths_index.types.js';
import type { ThsDailyEntity, ThsDailyParams } from './types/ths_daily.types.js';
import type { ThsMemberEntity, ThsMemberParams } from './types/ths_member.types.js';
import type { BakBasicEntity, BakBasicParams } from './types/bak_basic.types.js';
import type { FundSalesRatioEntity, FundSalesRatioParams } from './types/fund_sales_ratio.types.js';
import type { FundSalesVolEntity, FundSalesVolParams } from './types/fund_sales_vol.types.js';
import type { BrokerRecommendEntity, BrokerRecommendParams } from './types/broker_recommend.types.js';
import type { SzDailyInfoEntity, SzDailyInfoParams } from './types/sz_daily_info.types.js';
import type { CbCallEntity, CbCallParams } from './types/cb_call.types.js';
import type { BondBlkEntity, BondBlkParams } from './types/bond_blk.types.js';
import type { BondBlkDetailEntity, BondBlkDetailParams } from './types/bond_blk_detail.types.js';
import type { CcassHoldDetailEntity, CcassHoldDetailParams } from './types/ccass_hold_detail.types.js';
import type { StkSurvEntity, StkSurvParams } from './types/stk_surv.types.js';
import type { SgeBasicEntity, SgeBasicParams } from './types/sge_basic.types.js';
import type { SgeDailyEntity, SgeDailyParams } from './types/sge_daily.types.js';
import type { ReportRcEntity, ReportRcParams } from './types/report_rc.types.js';
import type { CyqPerfEntity, CyqPerfParams } from './types/cyq_perf.types.js';
import type { CyqChipsEntity, CyqChipsParams } from './types/cyq_chips.types.js';
import type { CcassHoldEntity, CcassHoldParams } from './types/ccass_hold.types.js';
import type { StkFactorEntity, StkFactorParams } from './types/stk_factor.types.js';
import type { LimitListDEntity, LimitListDParams } from './types/limit_list_d.types.js';
import type { HkMinsEntity, HkMinsParams } from './types/hk_mins.types.js';
import type { CbRateEntity, CbRateParams } from './types/cb_rate.types.js';
import type { CiDailyEntity, CiDailyParams } from './types/ci_daily.types.js';
import type { SfMonthEntity, SfMonthParams } from './types/sf_month.types.js';
import type { HmListEntity, HmListParams } from './types/hm_list.types.js';
import type { HmDetailEntity, HmDetailParams } from './types/hm_detail.types.js';
import type { FtMinsEntity, FtMinsParams } from './types/ft_mins.types.js';
import type { ThsHotEntity, ThsHotParams } from './types/ths_hot.types.js';
import type { DcHotEntity, DcHotParams } from './types/dc_hot.types.js';
import type { BcOtcqtEntity, BcOtcqtParams } from './types/bc_otcqt.types.js';
import type { BcBestotcqtEntity, BcBestotcqtParams } from './types/bc_bestotcqt.types.js';
import type { CnPmiEntity, CnPmiParams } from './types/cn_pmi.types.js';
import type { MarginSecsEntity, MarginSecsParams } from './types/margin_secs.types.js';
import type { SwDailyEntity, SwDailyParams } from './types/sw_daily.types.js';
import type { StkFactorProEntity, StkFactorProParams } from './types/stk_factor_pro.types.js';
import type { StkPremarketEntity, StkPremarketParams } from './types/stk_premarket.types.js';
import type { SlbLenEntity, SlbLenParams } from './types/slb_len.types.js';
import type { SlbSecEntity, SlbSecParams } from './types/slb_sec.types.js';
import type { SlbSecDetailEntity, SlbSecDetailParams } from './types/slb_sec_detail.types.js';
import type { SlbLenMmEntity, SlbLenMmParams } from './types/slb_len_mm.types.js';
import type { IndexMemberAllEntity, IndexMemberAllParams } from './types/index_member_all.types.js';
import type { StkWeeklyMonthlyEntity, StkWeeklyMonthlyParams } from './types/stk_weekly_monthly.types.js';
import type { FutWeeklyMonthlyEntity, FutWeeklyMonthlyParams } from './types/fut_weekly_monthly.types.js';
import type { UsDailyAdjEntity, UsDailyAdjParams } from './types/us_daily_adj.types.js';
import type { HkDailyAdjEntity, HkDailyAdjParams } from './types/hk_daily_adj.types.js';
import type { RtFutMinEntity, RtFutMinParams } from './types/rt_fut_min.types.js';
import type { OptMinsEntity, OptMinsParams } from './types/opt_mins.types.js';
import type { MoneyflowIndThsEntity, MoneyflowIndThsParams } from './types/moneyflow_ind_ths.types.js';
import type { MoneyflowIndDcEntity, MoneyflowIndDcParams } from './types/moneyflow_ind_dc.types.js';
import type { MoneyflowMktDcEntity, MoneyflowMktDcParams } from './types/moneyflow_mkt_dc.types.js';
import type { KplListEntity, KplListParams } from './types/kpl_list.types.js';
import type { MoneyflowThsEntity, MoneyflowThsParams } from './types/moneyflow_ths.types.js';
import type { MoneyflowDcEntity, MoneyflowDcParams } from './types/moneyflow_dc.types.js';
import type { KplConceptEntity, KplConceptParams } from './types/kpl_concept.types.js';
import type { KplConceptConsEntity, KplConceptConsParams } from './types/kpl_concept_cons.types.js';
import type { StkAuctionOEntity, StkAuctionOParams } from './types/stk_auction_o.types.js';
import type { StkAuctionCEntity, StkAuctionCParams } from './types/stk_auction_c.types.js';
import type { LimitListThsEntity, LimitListThsParams } from './types/limit_list_ths.types.js';
import type { LimitStepEntity, LimitStepParams } from './types/limit_step.types.js';
import type { LimitCptListEntity, LimitCptListParams } from './types/limit_cpt_list.types.js';
import type { IdxFactorProEntity, IdxFactorProParams } from './types/idx_factor_pro.types.js';
import type { FundFactorProEntity, FundFactorProParams } from './types/fund_factor_pro.types.js';
import type { DcIndexEntity, DcIndexParams } from './types/dc_index.types.js';
import type { DcMemberEntity, DcMemberParams } from './types/dc_member.types.js';
import type { StkNineturnEntity, StkNineturnParams } from './types/stk_nineturn.types.js';
import type { StkWeekMonthAdjEntity, StkWeekMonthAdjParams } from './types/stk_week_month_adj.types.js';
import type { IrmQaShEntity, IrmQaShParams } from './types/irm_qa_sh.types.js';
import type { IrmQaSzEntity, IrmQaSzParams } from './types/irm_qa_sz.types.js';
import type { FtLimitEntity, FtLimitParams } from './types/ft_limit.types.js';
import type { StkAuctionEntity, StkAuctionParams } from './types/stk_auction.types.js';
import type { StkMinsEntity, StkMinsParams } from './types/stk_mins.types.js';
import type { MoneyflowCntThsEntity, MoneyflowCntThsParams } from './types/moneyflow_cnt_ths.types.js';
import type { RtKEntity, RtKParams } from './types/rt_k.types.js';
import type { CiIndexMemberEntity, CiIndexMemberParams } from './types/ci_index_member.types.js';
import type { RtMinEntity, RtMinParams } from './types/rt_min.types.js';
import type { BseMappingEntity, BseMappingParams } from './types/bse_mapping.types.js';
import type { TdxIndexEntity, TdxIndexParams } from './types/tdx_index.types.js';
import type { TdxMemberEntity, TdxMemberParams } from './types/tdx_member.types.js';
import type { TdxDailyEntity, TdxDailyParams } from './types/tdx_daily.types.js';
import type { DcDailyEntity, DcDailyParams } from './types/dc_daily.types.js';
import type { RtHkKEntity, RtHkKParams } from './types/rt_hk_k.types.js';
import type { EtfBasicEntity, EtfBasicParams } from './types/etf_basic.types.js';
import type { EtfIndexEntity, EtfIndexParams } from './types/etf_index.types.js';
import type { HkFinaIndicatorEntity, HkFinaIndicatorParams } from './types/hk_fina_indicator.types.js';
import type { HkIncomeEntity, HkIncomeParams } from './types/hk_income.types.js';
import type { HkBalancesheetEntity, HkBalancesheetParams } from './types/hk_balancesheet.types.js';
import type { HkCashflowEntity, HkCashflowParams } from './types/hk_cashflow.types.js';
import type { CbFactorProEntity, CbFactorProParams } from './types/cb_factor_pro.types.js';
import type { UsFinaIndicatorEntity, UsFinaIndicatorParams } from './types/us_fina_indicator.types.js';
import type { UsIncomeEntity, UsIncomeParams } from './types/us_income.types.js';
import type { UsBalancesheetEntity, UsBalancesheetParams } from './types/us_balancesheet.types.js';
import type { UsCashflowEntity, UsCashflowParams } from './types/us_cashflow.types.js';
import type { StockStEntity, StockStParams } from './types/stock_st.types.js';
import type { StockHsgtEntity, StockHsgtParams } from './types/stock_hsgt.types.js';
import type { StkAhComparisonEntity, StkAhComparisonParams } from './types/stk_ah_comparison.types.js';

export const registry = {
  auto: {
    getFundBasic: list<FundBasicEntity, FundBasicParams>('fund_basic'),
    getStockBasic: list<StockBasicEntity, StockBasicParams>('stock_basic'),
    getTradeCal: list<TradeCalEntity, TradeCalParams>('trade_cal'),
    getDaily: list<DailyEntity, DailyParams>('daily'),
    getAdjFactor: list<AdjFactorEntity, AdjFactorParams>('adj_factor'),
    getDailyBasic: list<DailyBasicEntity, DailyBasicParams>('daily_basic'),
    getIncome: list<IncomeEntity, IncomeParams>('income'),
    getBalancesheet: list<BalancesheetEntity, BalancesheetParams>('balancesheet'),
    getCashflow: list<CashflowEntity, CashflowParams>('cashflow'),
    getForecast: list<ForecastEntity, ForecastParams>('forecast'),
    getExpress: list<ExpressEntity, ExpressParams>('express'),
    getMoneyflowHsgt: list<MoneyflowHsgtEntity, MoneyflowHsgtParams>('moneyflow_hsgt'),
    getHsgtTop10: list<HsgtTop10Entity, HsgtTop10Params>('hsgt_top10'),
    getGgtTop10: list<GgtTop10Entity, GgtTop10Params>('ggt_top10'),
    getCoinpair: list<CoinpairEntity, CoinpairParams>('coinpair'),
    getCoinlist: list<CoinlistEntity, CoinlistParams>('coinlist'),
    getCoincap: list<CoincapEntity, CoincapParams>('coincap'),
    getMargin: list<MarginEntity, MarginParams>('margin'),
    getMarginDetail: list<MarginDetailEntity, MarginDetailParams>('margin_detail'),
    getTop10Holders: list<Top10HoldersEntity, Top10HoldersParams>('top10_holders'),
    getTop10Floatholders: list<Top10FloatholdersEntity, Top10FloatholdersParams>('top10_floatholders'),
    getCoinfees: list<CoinfeesEntity, CoinfeesParams>('coinfees'),
    getCoinexchanges: list<CoinexchangesEntity, CoinexchangesParams>('coinexchanges'),
    getJinse: list<JinseEntity, JinseParams>('jinse'),
    getBtc8: list<Btc8Entity, Btc8Params>('btc8'),
    getBishijie: list<BishijieEntity, BishijieParams>('bishijie'),
    getExchangeAnn: list<ExchangeAnnEntity, ExchangeAnnParams>('exchange_ann'),
    getBtcMarketcap: list<BtcMarketcapEntity, BtcMarketcapParams>('btc_marketcap'),
    getBtcPricevol: list<BtcPricevolEntity, BtcPricevolParams>('btc_pricevol'),
    getFinaIndicator: list<FinaIndicatorEntity, FinaIndicatorParams>('fina_indicator'),
    getFinaAudit: list<FinaAuditEntity, FinaAuditParams>('fina_audit'),
    getFinaMainbz: list<FinaMainbzEntity, FinaMainbzParams>('fina_mainbz'),
    getTmtTwincomedetail: list<TmtTwincomedetailEntity, TmtTwincomedetailParams>('tmt_twincomedetail'),
    getTmtTwincome: list<TmtTwincomeEntity, TmtTwincomeParams>('tmt_twincome'),
    getExchangeTwitter: list<ExchangeTwitterEntity, ExchangeTwitterParams>('exchange_twitter'),
    getIndexBasic: list<IndexBasicEntity, IndexBasicParams>('index_basic'),
    getIndexDaily: list<IndexDailyEntity, IndexDailyParams>('index_daily'),
    getIndexWeight: list<IndexWeightEntity, IndexWeightParams>('index_weight'),
    getUbindexConstituents: list<UbindexConstituentsEntity, UbindexConstituentsParams>('ubindex_constituents'),
    getNamechange: list<NamechangeEntity, NamechangeParams>('namechange'),
    getDividend: list<DividendEntity, DividendParams>('dividend'),
    getTwitterKol: list<TwitterKolEntity, TwitterKolParams>('twitter_kol'),
    getTopList: list<TopListEntity, TopListParams>('top_list'),
    getTopInst: list<TopInstEntity, TopInstParams>('top_inst'),
    getPledgeStat: list<PledgeStatEntity, PledgeStatParams>('pledge_stat'),
    getPledgeDetail: list<PledgeDetailEntity, PledgeDetailParams>('pledge_detail'),
    getStockCompany: list<StockCompanyEntity, StockCompanyParams>('stock_company'),
    getBoMonthly: list<BoMonthlyEntity, BoMonthlyParams>('bo_monthly'),
    getBoWeekly: list<BoWeeklyEntity, BoWeeklyParams>('bo_weekly'),
    getBoDaily: list<BoDailyEntity, BoDailyParams>('bo_daily'),
    getBoCinema: list<BoCinemaEntity, BoCinemaParams>('bo_cinema'),
    getFundCompany: list<FundCompanyEntity, FundCompanyParams>('fund_company'),
    getFundNav: list<FundNavEntity, FundNavParams>('fund_nav'),
    getFundDiv: list<FundDivEntity, FundDivParams>('fund_div'),
    getFundPortfolio: list<FundPortfolioEntity, FundPortfolioParams>('fund_portfolio'),
    getNewShare: list<NewShareEntity, NewShareParams>('new_share'),
    getRepurchase: list<RepurchaseEntity, RepurchaseParams>('repurchase'),
    getConcept: list<ConceptEntity, ConceptParams>('concept'),
    getConceptDetail: list<ConceptDetailEntity, ConceptDetailParams>('concept_detail'),
    getFundDaily: list<FundDailyEntity, FundDailyParams>('fund_daily'),
    getIndexDailybasic: list<IndexDailybasicEntity, IndexDailybasicParams>('index_dailybasic'),
    getFutBasic: list<FutBasicEntity, FutBasicParams>('fut_basic'),
    getFutDaily: list<FutDailyEntity, FutDailyParams>('fut_daily'),
    getFutHolding: list<FutHoldingEntity, FutHoldingParams>('fut_holding'),
    getFutWsr: list<FutWsrEntity, FutWsrParams>('fut_wsr'),
    getFutSettle: list<FutSettleEntity, FutSettleParams>('fut_settle'),
    getNews: list<NewsEntity, NewsParams>('news'),
    getWeekly: list<WeeklyEntity, WeeklyParams>('weekly'),
    getMonthly: list<MonthlyEntity, MonthlyParams>('monthly'),
    getShibor: list<ShiborEntity, ShiborParams>('shibor'),
    getShiborQuote: list<ShiborQuoteEntity, ShiborQuoteParams>('shibor_quote'),
    getShiborLpr: list<ShiborLprEntity, ShiborLprParams>('shibor_lpr'),
    getLibor: list<LiborEntity, LiborParams>('libor'),
    getHibor: list<HiborEntity, HiborParams>('hibor'),
    getCctvNews: list<CctvNewsEntity, CctvNewsParams>('cctv_news'),
    getFilmRecord: list<FilmRecordEntity, FilmRecordParams>('film_record'),
    getOptBasic: list<OptBasicEntity, OptBasicParams>('opt_basic'),
    getOptDaily: list<OptDailyEntity, OptDailyParams>('opt_daily'),
    getShareFloat: list<ShareFloatEntity, ShareFloatParams>('share_float'),
    getBlockTrade: list<BlockTradeEntity, BlockTradeParams>('block_trade'),
    getDisclosureDate: list<DisclosureDateEntity, DisclosureDateParams>('disclosure_date'),
    getStkAccount: list<StkAccountEntity, StkAccountParams>('stk_account'),
    getStkAccountOld: list<StkAccountOldEntity, StkAccountOldParams>('stk_account_old'),
    getStkHoldernumber: list<StkHoldernumberEntity, StkHoldernumberParams>('stk_holdernumber'),
    getMoneyflow: list<MoneyflowEntity, MoneyflowParams>('moneyflow'),
    getIndexWeekly: list<IndexWeeklyEntity, IndexWeeklyParams>('index_weekly'),
    getIndexMonthly: list<IndexMonthlyEntity, IndexMonthlyParams>('index_monthly'),
    getWzIndex: list<WzIndexEntity, WzIndexParams>('wz_index'),
    getGzIndex: list<GzIndexEntity, GzIndexParams>('gz_index'),
    getStkHoldertrade: list<StkHoldertradeEntity, StkHoldertradeParams>('stk_holdertrade'),
    getAnnsD: list<AnnsDEntity, AnnsDParams>('anns_d'),
    getFxObasic: list<FxObasicEntity, FxObasicParams>('fx_obasic'),
    getFxDaily: list<FxDailyEntity, FxDailyParams>('fx_daily'),
    getTeleplayRecord: list<TeleplayRecordEntity, TeleplayRecordParams>('teleplay_record'),
    getIndexClassify: list<IndexClassifyEntity, IndexClassifyParams>('index_classify'),
    getStkLimit: list<StkLimitEntity, StkLimitParams>('stk_limit'),
    getCbBasic: list<CbBasicEntity, CbBasicParams>('cb_basic'),
    getCbIssue: list<CbIssueEntity, CbIssueParams>('cb_issue'),
    getCbDaily: list<CbDailyEntity, CbDailyParams>('cb_daily'),
    getHkHold: list<HkHoldEntity, HkHoldParams>('hk_hold'),
    getFutMapping: list<FutMappingEntity, FutMappingParams>('fut_mapping'),
    getHkBasic: list<HkBasicEntity, HkBasicParams>('hk_basic'),
    getHkDaily: list<HkDailyEntity, HkDailyParams>('hk_daily'),
    getStkManagers: list<StkManagersEntity, StkManagersParams>('stk_managers'),
    getStkRewards: list<StkRewardsEntity, StkRewardsParams>('stk_rewards'),
    getMajorNews: list<MajorNewsEntity, MajorNewsParams>('major_news'),
    getGgtDaily: list<GgtDailyEntity, GgtDailyParams>('ggt_daily'),
    getGgtMonthly: list<GgtMonthlyEntity, GgtMonthlyParams>('ggt_monthly'),
    getFundAdj: list<FundAdjEntity, FundAdjParams>('fund_adj'),
    getYcCb: list<YcCbEntity, YcCbParams>('yc_cb'),
    getFundShare: list<FundShareEntity, FundShareParams>('fund_share'),
    getFundManager: list<FundManagerEntity, FundManagerParams>('fund_manager'),
    getIndexGlobal: list<IndexGlobalEntity, IndexGlobalParams>('index_global'),
    getSuspendD: list<SuspendDEntity, SuspendDParams>('suspend_d'),
    getDailyInfo: list<DailyInfoEntity, DailyInfoParams>('daily_info'),
    getFutWeeklyDetail: list<FutWeeklyDetailEntity, FutWeeklyDetailParams>('fut_weekly_detail'),
    getUsTycr: list<UsTycrEntity, UsTycrParams>('us_tycr'),
    getUsTrycr: list<UsTrycrEntity, UsTrycrParams>('us_trycr'),
    getUsTbr: list<UsTbrEntity, UsTbrParams>('us_tbr'),
    getUsTltr: list<UsTltrEntity, UsTltrParams>('us_tltr'),
    getUsTrltr: list<UsTrltrEntity, UsTrltrParams>('us_trltr'),
    getCnGdp: list<CnGdpEntity, CnGdpParams>('cn_gdp'),
    getCnCpi: list<CnCpiEntity, CnCpiParams>('cn_cpi'),
    getEcoCal: list<EcoCalEntity, EcoCalParams>('eco_cal'),
    getCoinBar: list<CoinBarEntity, CoinBarParams>('coin_bar'),
    getCnM: list<CnMEntity, CnMParams>('cn_m'),
    getCnPpi: list<CnPpiEntity, CnPpiParams>('cn_ppi'),
    getCbPriceChg: list<CbPriceChgEntity, CbPriceChgParams>('cb_price_chg'),
    getCbShare: list<CbShareEntity, CbShareParams>('cb_share'),
    getHkTradecal: list<HkTradecalEntity, HkTradecalParams>('hk_tradecal'),
    getUsBasic: list<UsBasicEntity, UsBasicParams>('us_basic'),
    getUsTradecal: list<UsTradecalEntity, UsTradecalParams>('us_tradecal'),
    getUsDaily: list<UsDailyEntity, UsDailyParams>('us_daily'),
    getBakDaily: list<BakDailyEntity, BakDailyParams>('bak_daily'),
    getRepoDaily: list<RepoDailyEntity, RepoDailyParams>('repo_daily'),
    getCoinPair: list<CoinPairEntity, CoinPairParams>('coin_pair'),
    getThsIndex: list<ThsIndexEntity, ThsIndexParams>('ths_index'),
    getThsDaily: list<ThsDailyEntity, ThsDailyParams>('ths_daily'),
    getThsMember: list<ThsMemberEntity, ThsMemberParams>('ths_member'),
    getBakBasic: list<BakBasicEntity, BakBasicParams>('bak_basic'),
    getFundSalesRatio: list<FundSalesRatioEntity, FundSalesRatioParams>('fund_sales_ratio'),
    getFundSalesVol: list<FundSalesVolEntity, FundSalesVolParams>('fund_sales_vol'),
    getBrokerRecommend: list<BrokerRecommendEntity, BrokerRecommendParams>('broker_recommend'),
    getSzDailyInfo: list<SzDailyInfoEntity, SzDailyInfoParams>('sz_daily_info'),
    getCbCall: list<CbCallEntity, CbCallParams>('cb_call'),
    getBondBlk: list<BondBlkEntity, BondBlkParams>('bond_blk'),
    getBondBlkDetail: list<BondBlkDetailEntity, BondBlkDetailParams>('bond_blk_detail'),
    getCcassHoldDetail: list<CcassHoldDetailEntity, CcassHoldDetailParams>('ccass_hold_detail'),
    getStkSurv: list<StkSurvEntity, StkSurvParams>('stk_surv'),
    getSgeBasic: list<SgeBasicEntity, SgeBasicParams>('sge_basic'),
    getSgeDaily: list<SgeDailyEntity, SgeDailyParams>('sge_daily'),
    getReportRc: list<ReportRcEntity, ReportRcParams>('report_rc'),
    getCyqPerf: list<CyqPerfEntity, CyqPerfParams>('cyq_perf'),
    getCyqChips: list<CyqChipsEntity, CyqChipsParams>('cyq_chips'),
    getCcassHold: list<CcassHoldEntity, CcassHoldParams>('ccass_hold'),
    getStkFactor: list<StkFactorEntity, StkFactorParams>('stk_factor'),
    getLimitListD: list<LimitListDEntity, LimitListDParams>('limit_list_d'),
    getHkMins: list<HkMinsEntity, HkMinsParams>('hk_mins'),
    getCbRate: list<CbRateEntity, CbRateParams>('cb_rate'),
    getCiDaily: list<CiDailyEntity, CiDailyParams>('ci_daily'),
    getSfMonth: list<SfMonthEntity, SfMonthParams>('sf_month'),
    getHmList: list<HmListEntity, HmListParams>('hm_list'),
    getHmDetail: list<HmDetailEntity, HmDetailParams>('hm_detail'),
    getFtMins: list<FtMinsEntity, FtMinsParams>('ft_mins'),
    getThsHot: list<ThsHotEntity, ThsHotParams>('ths_hot'),
    getDcHot: list<DcHotEntity, DcHotParams>('dc_hot'),
    getBcOtcqt: list<BcOtcqtEntity, BcOtcqtParams>('bc_otcqt'),
    getBcBestotcqt: list<BcBestotcqtEntity, BcBestotcqtParams>('bc_bestotcqt'),
    getCnPmi: list<CnPmiEntity, CnPmiParams>('cn_pmi'),
    getMarginSecs: list<MarginSecsEntity, MarginSecsParams>('margin_secs'),
    getSwDaily: list<SwDailyEntity, SwDailyParams>('sw_daily'),
    getStkFactorPro: list<StkFactorProEntity, StkFactorProParams>('stk_factor_pro'),
    getStkPremarket: list<StkPremarketEntity, StkPremarketParams>('stk_premarket'),
    getSlbLen: list<SlbLenEntity, SlbLenParams>('slb_len'),
    getSlbSec: list<SlbSecEntity, SlbSecParams>('slb_sec'),
    getSlbSecDetail: list<SlbSecDetailEntity, SlbSecDetailParams>('slb_sec_detail'),
    getSlbLenMm: list<SlbLenMmEntity, SlbLenMmParams>('slb_len_mm'),
    getIndexMemberAll: list<IndexMemberAllEntity, IndexMemberAllParams>('index_member_all'),
    getStkWeeklyMonthly: list<StkWeeklyMonthlyEntity, StkWeeklyMonthlyParams>('stk_weekly_monthly'),
    getFutWeeklyMonthly: list<FutWeeklyMonthlyEntity, FutWeeklyMonthlyParams>('fut_weekly_monthly'),
    getUsDailyAdj: list<UsDailyAdjEntity, UsDailyAdjParams>('us_daily_adj'),
    getHkDailyAdj: list<HkDailyAdjEntity, HkDailyAdjParams>('hk_daily_adj'),
    getRtFutMin: list<RtFutMinEntity, RtFutMinParams>('rt_fut_min'),
    getOptMins: list<OptMinsEntity, OptMinsParams>('opt_mins'),
    getMoneyflowIndThs: list<MoneyflowIndThsEntity, MoneyflowIndThsParams>('moneyflow_ind_ths'),
    getMoneyflowIndDc: list<MoneyflowIndDcEntity, MoneyflowIndDcParams>('moneyflow_ind_dc'),
    getMoneyflowMktDc: list<MoneyflowMktDcEntity, MoneyflowMktDcParams>('moneyflow_mkt_dc'),
    getKplList: list<KplListEntity, KplListParams>('kpl_list'),
    getMoneyflowThs: list<MoneyflowThsEntity, MoneyflowThsParams>('moneyflow_ths'),
    getMoneyflowDc: list<MoneyflowDcEntity, MoneyflowDcParams>('moneyflow_dc'),
    getKplConcept: list<KplConceptEntity, KplConceptParams>('kpl_concept'),
    getKplConceptCons: list<KplConceptConsEntity, KplConceptConsParams>('kpl_concept_cons'),
    getStkAuctionO: list<StkAuctionOEntity, StkAuctionOParams>('stk_auction_o'),
    getStkAuctionC: list<StkAuctionCEntity, StkAuctionCParams>('stk_auction_c'),
    getLimitListThs: list<LimitListThsEntity, LimitListThsParams>('limit_list_ths'),
    getLimitStep: list<LimitStepEntity, LimitStepParams>('limit_step'),
    getLimitCptList: list<LimitCptListEntity, LimitCptListParams>('limit_cpt_list'),
    getIdxFactorPro: list<IdxFactorProEntity, IdxFactorProParams>('idx_factor_pro'),
    getFundFactorPro: list<FundFactorProEntity, FundFactorProParams>('fund_factor_pro'),
    getDcIndex: list<DcIndexEntity, DcIndexParams>('dc_index'),
    getDcMember: list<DcMemberEntity, DcMemberParams>('dc_member'),
    getStkNineturn: list<StkNineturnEntity, StkNineturnParams>('stk_nineturn'),
    getStkWeekMonthAdj: list<StkWeekMonthAdjEntity, StkWeekMonthAdjParams>('stk_week_month_adj'),
    getIrmQaSh: list<IrmQaShEntity, IrmQaShParams>('irm_qa_sh'),
    getIrmQaSz: list<IrmQaSzEntity, IrmQaSzParams>('irm_qa_sz'),
    getFtLimit: list<FtLimitEntity, FtLimitParams>('ft_limit'),
    getStkAuction: list<StkAuctionEntity, StkAuctionParams>('stk_auction'),
    getStkMins: list<StkMinsEntity, StkMinsParams>('stk_mins'),
    getMoneyflowCntThs: list<MoneyflowCntThsEntity, MoneyflowCntThsParams>('moneyflow_cnt_ths'),
    getRtK: list<RtKEntity, RtKParams>('rt_k'),
    getCiIndexMember: list<CiIndexMemberEntity, CiIndexMemberParams>('ci_index_member'),
    getRtMin: list<RtMinEntity, RtMinParams>('rt_min'),
    getBseMapping: list<BseMappingEntity, BseMappingParams>('bse_mapping'),
    getTdxIndex: list<TdxIndexEntity, TdxIndexParams>('tdx_index'),
    getTdxMember: list<TdxMemberEntity, TdxMemberParams>('tdx_member'),
    getTdxDaily: list<TdxDailyEntity, TdxDailyParams>('tdx_daily'),
    getDcDaily: list<DcDailyEntity, DcDailyParams>('dc_daily'),
    getRtHkK: list<RtHkKEntity, RtHkKParams>('rt_hk_k'),
    getEtfBasic: list<EtfBasicEntity, EtfBasicParams>('etf_basic'),
    getEtfIndex: list<EtfIndexEntity, EtfIndexParams>('etf_index'),
    getHkFinaIndicator: list<HkFinaIndicatorEntity, HkFinaIndicatorParams>('hk_fina_indicator'),
    getHkIncome: list<HkIncomeEntity, HkIncomeParams>('hk_income'),
    getHkBalancesheet: list<HkBalancesheetEntity, HkBalancesheetParams>('hk_balancesheet'),
    getHkCashflow: list<HkCashflowEntity, HkCashflowParams>('hk_cashflow'),
    getCbFactorPro: list<CbFactorProEntity, CbFactorProParams>('cb_factor_pro'),
    getUsFinaIndicator: list<UsFinaIndicatorEntity, UsFinaIndicatorParams>('us_fina_indicator'),
    getUsIncome: list<UsIncomeEntity, UsIncomeParams>('us_income'),
    getUsBalancesheet: list<UsBalancesheetEntity, UsBalancesheetParams>('us_balancesheet'),
    getUsCashflow: list<UsCashflowEntity, UsCashflowParams>('us_cashflow'),
    getStockSt: list<StockStEntity, StockStParams>('stock_st'),
    getStockHsgt: list<StockHsgtEntity, StockHsgtParams>('stock_hsgt'),
    getStkAhComparison: list<StkAhComparisonEntity, StkAhComparisonParams>('stk_ah_comparison'),
  },
} as const;