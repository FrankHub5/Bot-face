
import React from 'react';
import Card from './ui/Card';
import { BotConfig } from '../types';
import { ICONS } from '../constants';

interface ConfigPanelProps {
    config: BotConfig;
}

const ConfigItem: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <div className="flex justify-between text-sm py-1 border-b border-gray-700/50">
        <span className="text-gray-400">{label}</span>
        <span className="font-mono font-medium">{String(value)}</span>
    </div>
);


const ConfigPanel: React.FC<ConfigPanelProps> = ({ config }) => {
    return (
        <Card title="Configuration" icon={ICONS.config}>
            <div className="space-y-1 max-h-64 overflow-y-auto pr-2">
                <ConfigItem label="Mode" value={config.TESTNET ? "TESTNET" : "REAL"} />
                <ConfigItem label="Max Open Pos" value={config.MAX_OPEN_POS} />
                <ConfigItem label="Max Trades/Day" value={config.MAX_TRADES_PER_DAY} />
                <ConfigItem label="Cooldown (s)" value={config.COOLDOWN_S} />
                <ConfigItem label="Vol Spike Low" value={`${config.VOL_SPIKE_LOW * 100}%`} />
                <ConfigItem label="Vol Spike High" value={`${config.VOL_SPIKE_HIGH * 100}%`} />
                <ConfigItem label="Trigger %" value={config.TRIGGER_PCT} />
                <ConfigItem label="ATR Trigger Mult" value={config.TRIGGER_K_ATR} />
                <ConfigItem label="Min Trail %" value={config.MIN_TRAIL_PCT} />
                <ConfigItem label="ATR Trail Mult" value={config.MULT_ATR} />
            </div>
        </Card>
    );
};

export default ConfigPanel;
