
export enum BotStatus {
    RUNNING = 'RUNNING',
    STOPPED = 'STOPPED',
    ERROR = 'ERROR',
}

export enum NotificationType {
    SUCCESS = 'SUCCESS',
    INFO = 'INFO',
    WARNING = 'WARNING',
    ERROR = 'ERROR',
    HEARTBEAT = 'HEARTBEAT'
}

export interface BotConfig {
    TIMEZONE: string;
    TF_SIGNAL: string;
    TF_CONFIRM: string;
    MAX_OPEN_POS: number;
    MAX_TRADES_PER_DAY: number;
    COOLDOWN_S: number;
    VOL_SMA: number;
    VOL_SPIKE_LOW: number;
    VOL_SPIKE_HIGH: number;
    TRIGGER_PCT: number;
    TRIGGER_K_ATR: number;
    MIN_TRAIL_PCT: number;
    MULT_ATR: number;
    FIXED_SYMBOLS: string[];
    TOPN_VOLUME_24H: number;
    REFRESH_TOPN_MIN: number;
    DRY_RUN: boolean;
    TESTNET: boolean;
    LOG_LEVEL: string;
    HEARTBEAT_MIN: number;
    CSV_DELIM: string;
    CSV_DECIMAL: string;
}

export interface MarketAnalysis {
    id: string;
    datetime_tz: string;
    symbol: string;
    score: number;
    price: number;
    ema5: number;
    ema20: number;
    ema200_1m: number;
    ema200_3m: number;
    rsi: number;
    macd: number;
    macd_signal: number;
    macd_hist: number;
    supertrend_dir: 'up' | 'down';
    atr: number;
    atr_pct: number;
    vol: number;
    vol_sma20: number;
    vol_spike_pct: number;
    discard_reason: string | null;
}

export interface OpenPosition {
    id: string;
    symbol: string;
    buy_datetime: Date;
    buy_price: number;
    current_price: number;
    score_entry: number;
    confluence: 'Low' | 'High';
    atr_pct_entry: number;
    vol_spike_pct_entry: number;
    pnl_abs: number;
    pnl_pct: number;
    duration_s: number;
    trailing_stop_price: number;
    trailing_stop_active: boolean;
}

export interface TradeHistory {
    id: string;
    buy_datetime: Date;
    sell_datetime: Date;
    symbol: string;
    buy_price: number;
    sell_price: number;
    score_entry: number;
    pnl_abs: number;
    pnl_pct: number;
    duration_s: number;
    exit_reason: string;
}

export interface Notification {
    id: string;
    timestamp: Date;
    type: NotificationType;
    message: string;
}

export interface BotState {
    status: BotStatus;
    uptime: number;
    balance: number;
    openPositions: OpenPosition[];
    tradeHistory: TradeHistory[];
    tradesToday: number;
    watchlist: string[];
    marketAnalysis: MarketAnalysis[];
    notifications: Notification[];
    config: BotConfig;
}

export interface BotActions {
    startBot: () => void;
    stopBot: () => void;
}

export type BotSimulatorHook = BotState & BotActions;

