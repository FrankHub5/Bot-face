
import React from 'react';
import Card from './ui/Card';
import { ICONS } from '../constants';

interface WatchlistPanelProps {
    symbols: string[];
}

const WatchlistPanel: React.FC<WatchlistPanelProps> = ({ symbols }) => {
    return (
        <Card title="Watchlist" icon={ICONS.watchlist}>
            <div className="grid grid-cols-2 gap-2 text-center max-h-48 overflow-y-auto pr-2">
                {symbols.map(symbol => (
                    <div key={symbol} className="bg-gray-700 rounded py-1 px-2 text-sm font-mono truncate">
                        {symbol}
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default WatchlistPanel;
