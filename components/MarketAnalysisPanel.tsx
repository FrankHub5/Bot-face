
import React from 'react';
import Card from './ui/Card';
import { MarketAnalysis } from '../types';
import { ICONS } from '../constants';
import { formatBigNumber, formatPercentage } from '../utils/formatters';

interface MarketAnalysisPanelProps {
    analysis: MarketAnalysis[];
}

const MarketAnalysisPanel: React.FC<MarketAnalysisPanelProps> = ({ analysis }) => {
    return (
        <Card title="Market Analysis (1m)" icon={ICONS.analysis} className="h-full flex flex-col">
             <div className="overflow-auto flex-grow">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-800 sticky top-0">
                        <tr>
                            <th scope="col" className="px-3 py-2">Symbol</th>
                            <th scope="col" className="px-3 py-2 text-right">Price</th>
                            <th scope="col" className="px-3 py-2 text-center">Score</th>
                            <th scope="col" className="px-3 py-2 text-right">RSI</th>
                            <th scope="col" className="px-3 py-2 text-right">MACD Hist</th>
                            <th scope="col" className="px-3 py-2 text-right">Vol Spike %</th>
                            <th scope="col" className="px-3 py-2 text-right">ATR %</th>
                            <th scope="col" className="px-3 py-2">Reason</th>
                        </tr>
                    </thead>
                    <tbody className="font-mono text-xs">
                        {analysis.map(item => {
                            const canTrade = item.discard_reason === null;
                            const rowClass = canTrade ? 'bg-green-500/10' : 'border-b border-gray-700 hover:bg-gray-700/50';
                            return(
                                <tr key={item.id} className={rowClass}>
                                    <td className="px-3 py-1.5 font-semibold text-white">{item.symbol}</td>
                                    <td className="px-3 py-1.5 text-right">{item.price.toFixed(4)}</td>
                                    <td className={`px-3 py-1.5 text-center font-bold ${canTrade ? 'text-green-400' : 'text-gray-400'}`}>{item.score}</td>
                                    <td className="px-3 py-1.5 text-right">{item.rsi.toFixed(2)}</td>
                                    <td className={`px-3 py-1.5 text-right ${item.macd_hist > 0 ? 'text-green-500' : 'text-red-500'}`}>{item.macd_hist.toFixed(4)}</td>
                                    <td className="px-3 py-1.5 text-right">{formatPercentage(item.vol_spike_pct)}</td>
                                    <td className="px-3 py-1.5 text-right">{formatPercentage(item.atr_pct)}</td>
                                    <td className={`px-3 py-1.5 text-gray-500 truncate max-w-[100px]`}>{item.discard_reason || '✓ Ready'}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
             </div>
        </Card>
    );
};

export default MarketAnalysisPanel;
