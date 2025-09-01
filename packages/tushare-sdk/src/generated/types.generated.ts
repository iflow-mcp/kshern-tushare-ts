// 中文注释：此文件由 tushare-docgen 自动生成（占位版本）。
// 中文注释：在未运行生成器前，提供最小可用的类型定义以保持编译通过。

// 中文注释：基础数据 - stock_basic 参数与实体（简化的占位版本）
export interface StockBasicParams {
  readonly is_hs?: 'N' | 'H' | 'S';
  readonly list_status?: 'L' | 'D' | 'P';
  readonly exchange?: 'SSE' | 'SZSE' | 'BSE';
}

export interface StockBasicEntity {
  readonly ts_code: string;
  readonly symbol: string;
  readonly name: string;
  readonly area: string;
  readonly industry: string;
  readonly market: string;
  readonly list_date: string;
}

// 中文注释：行情 - 日线
export interface DailyParams {
  readonly ts_code?: string;
  readonly trade_date?: string;
  readonly start_date?: string;
  readonly end_date?: string;
}

export interface DailyEntity {
  readonly ts_code: string;
  readonly trade_date: string;
  readonly open: number;
  readonly high: number;
  readonly low: number;
  readonly close: number;
  readonly pre_close: number | null;
  readonly change: number | null;
  readonly pct_chg: number | null;
  readonly vol: number | null;
  readonly amount: number | null;
}

// 中文注释：财务 - 利润表
export interface IncomeParams {
  readonly ts_code?: string;
  readonly ann_date?: string;
  readonly f_ann_date?: string;
  readonly end_date?: string;
  readonly start_date?: string;
}

export interface IncomeEntity {
  readonly ts_code: string;
  readonly ann_date: string | null;
  readonly f_ann_date: string | null;
  readonly end_date: string | null;
  readonly revenue: number | null;
  readonly operate_profit: number | null;
  readonly total_profit: number | null;
  readonly n_income: number | null;
}
