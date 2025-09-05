
import React from 'react';
import { BotStatus } from '../types';
import { ICONS } from '../constants';
import { formatCurrency, formatDuration } from '../utils/formatters';

interface HeaderProps {
    status: BotStatus;
    startBot: () => void;
    stopBot: () => void;
    uptime: number;
    balance: number;
    tradesToday: number;
    maxTrades: number;
    openPositions: number;
    maxOpenPositions: number;
}

const StatusIndicator: React.FC<{ status: BotStatus }> = ({ status }) => {
    const statusConfig = {
        [BotStatus.RUNNING]: { text: 'RUNNING', color: 'bg-green-500' },
        [BotStatus.STOPPED]: { text: 'STOPPED', color: 'bg-red-500' },
        [BotStatus.ERROR]: { text: 'ERROR', color: 'bg-yellow-500' },
    };
    const { text, color } = statusConfig[status];
    return (
        <div className="flex items-center gap-2">
            <span className={`relative flex h-3 w-3`}>
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${color} opacity-75`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 ${color}`}></span>
            </span>
            <span className="font-semibold">{text}</span>
        </div>
    );
};

const Header: React.FC<HeaderProps> = ({ status, startBot, stopBot, uptime, balance, tradesToday, maxTrades, openPositions, maxOpenPositions }) => {
    const isRunning = status === BotStatus.RUNNING;
    
    return (
        <header className="bg-gray-800 p-4 shadow-md border-b border-gray-700 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold text-cyan-400">Scalping Bot</h1>
                <StatusIndicator status={status} />
            </div>
            <div className="flex-grow flex items-center justify-center gap-6 text-sm">
                <div className="text-center">
                    <div className="text-gray-400">Balance</div>
                    <div className="font-mono text-lg font-semibold text-white">{formatCurrency(balance, 2)} USDT</div>
                </div>
                <div className="text-center">
                    <div className="text-gray-400">Trades Today</div>
                    <div className="font-mono text-lg font-semibold text-white">{tradesToday} / {maxTrades}</div>
                </div>
                <div className="text-center">
                    <div className="text-gray-400">Open Positions</div>
                    <div className="font-mono text-lg font-semibold text-white">{openPositions} / {maxOpenPositions}</div>
                </div>
                 <div className="text-center">
                    <div className="text-gray-400">Uptime</div>
                    <div className="font-mono text-lg font-semibold text-white">{formatDuration(uptime)}</div>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <button
                    onClick={isRunning ? stopBot : startBot}
                    className={`flex items-center gap-2 px-4 py-2 font-semibold rounded-md transition-all duration-200
                        ${isRunning 
                            ? 'bg-red-500 hover:bg-red-600 text-white' 
                            : 'bg-green-500 hover:bg-green-600 text-white'}`}
                >
                    {isRunning ? ICONS.stop : ICONS.play}
                    {isRunning ? 'Stop Bot' : 'Start Bot'}
                </button>
            </div>
        </header>
    );
};

export default Header;
