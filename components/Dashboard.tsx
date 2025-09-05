
import React from 'react';
import Header from './Header';
import ConfigPanel from './ConfigPanel';
import WatchlistPanel from './WatchlistPanel';
import OpenPositionsPanel from './OpenPositionsPanel';
import MarketAnalysisPanel from './MarketAnalysisPanel';
import TradeHistoryPanel from './TradeHistoryPanel';
import NotificationFeed from './NotificationFeed';
import { BotSimulatorHook } from '../types';

const Dashboard: React.FC<BotSimulatorHook> = (props) => {
    return (
        <div className="flex flex-col h-screen">
            <Header
                status={props.status}
                startBot={props.startBot}
                stopBot={props.stopBot}
                uptime={props.uptime}
                balance={props.balance}
                tradesToday={props.tradesToday}
                maxTrades={props.config.MAX_TRADES_PER_DAY}
                openPositions={props.openPositions.length}
                maxOpenPositions={props.config.MAX_OPEN_POS}
            />
            <main className="flex-grow p-4 overflow-auto">
                <div className="grid grid-cols-12 gap-4 h-full">
                    {/* Left Column */}
                    <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
                        <ConfigPanel config={props.config} />
                        <WatchlistPanel symbols={props.watchlist} />
                        <NotificationFeed notifications={props.notifications} />
                    </div>

                    {/* Right Column */}
                    <div className="col-span-12 lg:col-span-9 flex flex-col gap-4">
                        <div className="flex-shrink-0">
                           <OpenPositionsPanel positions={props.openPositions} />
                        </div>
                        <div className="flex-grow h-0 min-h-[300px]">
                           <MarketAnalysisPanel analysis={props.marketAnalysis} />
                        </div>
                        <div className="flex-shrink-0">
                           <TradeHistoryPanel history={props.tradeHistory} />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
