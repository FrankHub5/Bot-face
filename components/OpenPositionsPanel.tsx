
import React from 'react';
import Card from './ui/Card';
import { OpenPosition } from '../types';
import { ICONS } from '../constants';
import { formatCurrency, formatPercentage, formatDuration } from '../utils/formatters';

interface OpenPositionsPanelProps {
    positions: OpenPosition[];
}

const OpenPositionsPanel: React.FC<OpenPositionsPanelProps> = ({ positions }) => {
    return (
        <Card title="Open Positions" icon={ICONS.positions}>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
                        <tr>
                            <th scope="col" className="px-4 py-2">Symbol</th>
                            <th scope="col" className="px-4 py-2 text-right">Buy Price</th>
                            <th scope="col" className="px-4 py-2 text-right">Current Price</th>
                            <th scope="col" className="px-4 py-2 text-right">PnL</th>
                            <th scope="col" className="px-4 py-2 text-right">PnL %</th>
                            <th scope="col" className="px-4 py-2 text-right">Duration</th>
                            <th scope="col" className="px-4 py-2">Confluence</th>
                        </tr>
                    </thead>
                    <tbody className="font-mono">
                        {positions.length > 0 ? positions.map(pos => {
                            const pnlColor = pos.pnl_abs > 0 ? 'text-green-500' : pos.pnl_abs < 0 ? 'text-red-500' : 'text-gray-300';
                            return (
                                <tr key={pos.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                    <td className="px-4 py-2 font-semibold text-white">{pos.symbol}</td>
                                    <td className="px-4 py-2 text-right">{formatCurrency(pos.buy_price, 4)}</td>
                                    <td className="px-4 py-2 text-right">{formatCurrency(pos.current_price, 4)}</td>
                                    <td className={`px-4 py-2 text-right font-medium ${pnlColor}`}>{formatCurrency(pos.pnl_abs, 2)}</td>
                                    <td className={`px-4 py-2 text-right font-medium ${pnlColor}`}>{formatPercentage(pos.pnl_pct)}</td>
                                    <td className="px-4 py-2 text-right">{formatDuration(pos.duration_s)}</td>
                                    <td className="px-4 py-2">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${pos.confluence === 'High' ? 'bg-cyan-500/30 text-cyan-300' : 'bg-yellow-500/30 text-yellow-300'}`}>
                                            {pos.confluence}
                                        </span>
                                    </td>
                                </tr>
                            )
                        }) : (
                            <tr>
                                <td colSpan={7} className="text-center py-4 text-gray-500">No open positions</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default OpenPositionsPanel;
