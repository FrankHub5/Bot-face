
import React from 'react';
import Dashboard from './components/Dashboard';
import { useBotSimulator } from './hooks/useBotSimulator';

const App: React.FC = () => {
    const botState = useBotSimulator();

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200">
            <Dashboard {...botState} />
        </div>
    );
};

export default App;
