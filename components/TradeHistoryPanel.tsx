
import React from 'react';
import Card from './ui/Card';
import { TradeHistory } from '../types';
import { ICONS } from '../constants';
import { formatCurrency, formatPercentage } from '../utils/formatters';

interface TradeHistoryPanelProps {
    history: TradeHistory[];
}

const TradeHistoryPanel: React.FC<TradeHistoryPanelProps> = ({ history }) => {
    return (
        <Card title="Trade History" icon={ICONS.history}>
            <div className="overflow-x-auto max-h-56">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-700/50 sticky top-0">
                        <tr>
                            <th scope="col" className="px-4 py-2">Symbol</th>
                            <th scope="col" className="px-4 py-2 text-right">Buy Price</th>
                            <th scope="col" className="px-4 py-2 text-right">Sell Price</th>
                            <th scope="col" className="px-4 py-2 text-right">PnL</th>
                            <th scope="col" className="px-4 py-2 text-right">PnL %</th>
                            <th scope="col" className="px-4 py-2 text-right">Duration (s)</th>
                            <th scope="col" className="px-4 py-2">Exit Reason</th>
                        </tr>
                    </thead>
                    <tbody className="font-mono text-xs">
                        {history.length > 0 ? history.map(trade => {
                            const pnlColor = trade.pnl_abs > 0 ? 'text-green-500' : trade.pnl_abs < 0 ? 'text-red-500' : 'text-gray-300';
                            return (
                                <tr key={trade.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                    <td className="px-4 py-1.5 font-semibold text-white">{trade.symbol}</td>
                                    <td className="px-4 py-1.5 text-right">{formatCurrency(trade.buy_price, 4)}</td>
                                    <td className="px-4 py-1.5 text-right">{formatCurrency(trade.sell_price, 4)}</td>
                                    <td className={`px-4 py-1.5 text-right font-medium ${pnlColor}`}>{formatCurrency(trade.pnl_abs, 2)}</td>
                                    <td className={`px-4 py-1.5 text-right font-medium ${pnlColor}`}>{formatPercentage(trade.pnl_pct)}</td>
                                    <td className="px-4 py-1.5 text-right">{trade.duration_s.toFixed(0)}</td>
                                    <td className="px-4 py-1.5 text-gray-400">{trade.exit_reason}</td>
                                </tr>
                            )
                        }) : (
                             <tr>
                                <td colSpan={7} className="text-center py-4 text-gray-500">No trades recorded yet</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default TradeHistoryPanel;
