import { useState, useEffect, useCallback, useRef } from 'react';
import { BotStatus, BotState, Notification, NotificationType, OpenPosition, MarketAnalysis, TradeHistory, BotSimulatorHook } from '../types';
import { INITIAL_CONFIG } from '../constants';

const ALL_SYMBOLS = ["BTCUSDT", "ETHUSDT", "SOLUSDT", "BNBUSDT", "XRPUSDT", "ADAUSDT", "DOGEUSDT", "AVAXUSDT", "DOTUSDT", "MATICUSDT", "SHIBUSDT", "TRXUSDT", "LTCUSDT", "LINKUSDT", "UNIUSDT"];

export const useBotSimulator = (): BotSimulatorHook => {
    const [status, setStatus] = useState<BotStatus>(BotStatus.STOPPED);
    const [uptime, setUptime] = useState(0);
    const [balance, setBalance] = useState(1000);
    const [openPositions, setOpenPositions] = useState<OpenPosition[]>([]);
    const [tradeHistory, setTradeHistory] = useState<TradeHistory[]>([]);
    const [tradesToday, setTradesToday] = useState(0);
    const [watchlist, setWatchlist] = useState<string[]>(INITIAL_CONFIG.FIXED_SYMBOLS);
    const [marketAnalysis, setMarketAnalysis] = useState<MarketAnalysis[]>([]);
    const [notifications, setNotifications] = useState<Notification[]>([]);

    // FIX: Replaced NodeJS.Timeout with ReturnType<typeof setInterval> for browser compatibility.
    const intervals = useRef<ReturnType<typeof setInterval>[]>([]);

    const addNotification = useCallback((type: NotificationType, message: string) => {
        const newNotif: Notification = { id: new Date().toISOString() + Math.random(), timestamp: new Date(), type, message };
        setNotifications(prev => [newNotif, ...prev.slice(0, 99)]);
    }, []);

    const startBot = useCallback(() => {
        setStatus(BotStatus.RUNNING);
        setUptime(0);
        addNotification(NotificationType.SUCCESS, `🟢 Bot iniciado | saldo: ${balance.toFixed(2)} USDT | modo: ${INITIAL_CONFIG.TESTNET ? 'TESTNET' : 'REAL'}`);
    }, [addNotification, balance]);

    const stopBot = useCallback(() => {
        setStatus(BotStatus.STOPPED);
        intervals.current.forEach(clearInterval);
        intervals.current = [];
        addNotification(NotificationType.WARNING, `🟡 Bot detenido manualmente | uptime: ${new Date(uptime * 1000).toISOString().substr(11, 8)} | abiertos: ${openPositions.length}`);
    }, [addNotification, openPositions.length, uptime]);
    
    // Uptime counter
    useEffect(() => {
        if (status === BotStatus.RUNNING) {
            const timer = setInterval(() => setUptime(prev => prev + 1), 1000);
            intervals.current.push(timer);
            return () => clearInterval(timer);
        }
    }, [status]);
    
    // Main simulation loop
    useEffect(() => {
        if (status !== BotStatus.RUNNING) {
            return;
        }

        const runSimulationTick = () => {
            // 1. Update market analysis
            const newMarketAnalysis: MarketAnalysis[] = watchlist.map(symbol => {
                const lastPrice = marketAnalysis.find(m => m.symbol === symbol)?.price || (Math.random() * 60000 + 1000);
                const price = lastPrice * (1 + (Math.random() - 0.5) * 0.005);
                const ema5 = price * (1 - Math.random() * 0.001);
                const ema20 = price * (1 - Math.random() * 0.002);
                const ema200_1m = price * (1 - Math.random() * 0.005);
                const ema200_3m = price * (1 - Math.random() * 0.01);
                const rsi = Math.random() * 100;
                const macd = (Math.random() - 0.5) * 0.1;
                const vol = Math.random() * 1000000;
                const vol_sma20 = vol * (1 - (Math.random() - 0.5) * 0.5);
                const vol_spike_pct = (vol - vol_sma20) / vol_sma20;
                
                let score = 0;
                const isEmaCross = ema5 > ema20;
                const isVolSpike = vol_spike_pct > INITIAL_CONFIG.VOL_SPIKE_LOW;

                if (isEmaCross) score += 2;
                if (isVolSpike) score += 1;
                if (rsi > 50) score += 1;
                if (macd > 0) score += 1;

                const isTrendOk = price > ema200_3m;
                
                let discard_reason: string | null = null;
                if (!isEmaCross) discard_reason = "ema_cross_failed";
                else if (!isVolSpike) discard_reason = "vol_spike_failed";
                else if (score < 4) discard_reason = "score_too_low";
                else if (!isTrendOk) discard_reason = "confirmacion_3m_fallida";

                return {
                    id: symbol, datetime_tz: new Date().toISOString(), symbol, score, price, ema5, ema20, ema200_1m, ema200_3m, rsi,
                    macd, macd_signal: macd * 0.8, macd_hist: macd * 0.2, supertrend_dir: Math.random() > 0.5 ? 'up' : 'down',
                    atr: price * 0.005, atr_pct: 0.005, vol, vol_sma20, vol_spike_pct, discard_reason
                };
            });
            setMarketAnalysis(newMarketAnalysis);

            // 2. Check for new positions
            if (openPositions.length < INITIAL_CONFIG.MAX_OPEN_POS && tradesToday < INITIAL_CONFIG.MAX_TRADES_PER_DAY) {
                const candidates = newMarketAnalysis.filter(m => m.discard_reason === null && !openPositions.find(p => p.symbol === m.symbol));
                if (candidates.length > 0) {
                    const bestCandidate = candidates.sort((a, b) => b.score - a.score)[0];
                    const confluence = bestCandidate.vol_spike_pct > INITIAL_CONFIG.VOL_SPIKE_HIGH ? 'High' : 'Low';
                    const newPosition: OpenPosition = {
                        id: new Date().toISOString(), symbol: bestCandidate.symbol, buy_datetime: new Date(), buy_price: bestCandidate.price,
                        current_price: bestCandidate.price, score_entry: bestCandidate.score, confluence, atr_pct_entry: bestCandidate.atr_pct,
                        vol_spike_pct_entry: bestCandidate.vol_spike_pct, pnl_abs: 0, pnl_pct: 0, duration_s: 0,
                        trailing_stop_price: 0, trailing_stop_active: false,
                    };
                    setOpenPositions(prev => [...prev, newPosition]);
                    setTradesToday(prev => prev + 1);
                    addNotification(NotificationType.SUCCESS, `🚀 Nueva operación: ${bestCandidate.symbol} @ ${bestCandidate.price.toFixed(2)} | Score: ${bestCandidate.score} | Confluencia: ${confluence}`);
                }
            }
            
            // 3. Update/close open positions
            setOpenPositions(prevPositions => {
                const updatedPositions = [...prevPositions];
                const positionsToClose: { position: OpenPosition, reason: string, sellPrice: number }[] = [];

                for (let i = 0; i < updatedPositions.length; i++) {
                    const pos = { ...updatedPositions[i] };
                    const marketData = newMarketAnalysis.find(m => m.symbol === pos.symbol);
                    if (!marketData) continue;

                    pos.current_price = marketData.price;
                    pos.duration_s = (new Date().getTime() - new Date(pos.buy_datetime).getTime()) / 1000;
                    pos.pnl_abs = (pos.current_price - pos.buy_price) * (balance * 0.15 / pos.buy_price); // Simplified size
                    pos.pnl_pct = (pos.current_price - pos.buy_price) / pos.buy_price;

                    // Trailing stop logic
                    const triggerPrice = pos.buy_price * (1 + INITIAL_CONFIG.TRIGGER_PCT);
                    if (!pos.trailing_stop_active && pos.current_price >= triggerPrice) {
                        pos.trailing_stop_active = true;
                    }

                    if (pos.trailing_stop_active) {
                        const newStopPrice = pos.current_price * (1 - INITIAL_CONFIG.MIN_TRAIL_PCT);
                        if (newStopPrice > pos.trailing_stop_price) {
                            pos.trailing_stop_price = newStopPrice;
                        }
                    }

                    if (pos.trailing_stop_active && pos.current_price < pos.trailing_stop_price) {
                        positionsToClose.push({ position: pos, reason: 'Trailing Stop', sellPrice: pos.trailing_stop_price });
                    } else if (pos.pnl_pct < -0.01) { // Simplified stop loss
                         positionsToClose.push({ position: pos, reason: 'Stop Loss', sellPrice: pos.current_price });
                    }
                    updatedPositions[i] = pos;
                }

                if (positionsToClose.length > 0) {
                    positionsToClose.forEach(({position, reason, sellPrice}) => {
                        const finalPnlAbs = (sellPrice - position.buy_price) * (balance * 0.15 / position.buy_price);
                        const finalPnlPct = (sellPrice - position.buy_price) / position.buy_price;

                        const closedTrade: TradeHistory = {
                            id: position.id, buy_datetime: position.buy_datetime, sell_datetime: new Date(), symbol: position.symbol,
                            buy_price: position.buy_price, sell_price: sellPrice, score_entry: position.score_entry,
                            pnl_abs: finalPnlAbs, pnl_pct: finalPnlPct, duration_s: position.duration_s, exit_reason: reason
                        };

                        setTradeHistory(prev => [closedTrade, ...prev.slice(0, 49)]);
                        setBalance(prev => prev + finalPnlAbs);
                        addNotification(
                            finalPnlPct > 0 ? NotificationType.SUCCESS : NotificationType.ERROR,
                            `💰 Cierre de operación: ${position.symbol} @ ${sellPrice.toFixed(2)} | PnL: ${formatPercentage(finalPnlPct)} | Duración: ${position.duration_s.toFixed(0)}s`
                        );
                    });
                    return updatedPositions.filter(p => !positionsToClose.some(c => c.position.id === p.id));
                }

                return updatedPositions;
            });
        };
        
        const mainInterval = setInterval(runSimulationTick, 2000);
        intervals.current.push(mainInterval);
        
        const watchlistInterval = setInterval(() => {
             const topN = ALL_SYMBOLS.sort(() => 0.5 - Math.random()).slice(0, INITIAL_CONFIG.TOPN_VOLUME_24H);
             setWatchlist(Array.from(new Set([...INITIAL_CONFIG.FIXED_SYMBOLS, ...topN])));
        }, INITIAL_CONFIG.REFRESH_TOPN_MIN * 60 * 1000);
        intervals.current.push(watchlistInterval);

        const heartbeatInterval = setInterval(() => {
            addNotification(NotificationType.HEARTBEAT, `⏱️ Bot OK | uptime: ${new Date(uptime * 1000).toISOString().substr(11, 8)} | abiertos: ${openPositions.length} | trades hoy: ${tradesToday}`);
        }, INITIAL_CONFIG.HEARTBEAT_MIN * 60 * 1000);
        intervals.current.push(heartbeatInterval);


        return () => {
            intervals.current.forEach(clearInterval);
            intervals.current = [];
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status, addNotification]);
    
    const formatPercentage = (value: number): string => `${(value * 100).toFixed(2)}%`;


    return { status, uptime, balance, openPositions, tradeHistory, tradesToday, watchlist, marketAnalysis, notifications, config: INITIAL_CONFIG, startBot, stopBot };
};