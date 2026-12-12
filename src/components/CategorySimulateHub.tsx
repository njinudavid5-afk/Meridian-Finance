import React, { useState } from 'react';
import { InteractiveMarketLabs } from './simulations/InteractiveMarketLabs';
import { PythonQuantLab } from './simulations/PythonQuantLab';

type SimTab = 'market_sims' | 'python_quant';

export const CategorySimulateHub: React.FC = () => {
  const [tab, setTab] = useState<SimTab>('market_sims');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Simulate &amp; Build</h1>
          <p className="text-sm text-slate-600 mt-1">
            Hands-on financial calculators, real estate underwriters, options pricing, and Python quantitative backtesting.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {[
            { id: 'market_sims', label: 'Financial Simulators' },
            { id: 'python_quant', label: 'Python Quant Lab' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as SimTab)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'market_sims' ? <InteractiveMarketLabs activeLab="financial_flow" /> : <PythonQuantLab />}
    </div>
  );
};
