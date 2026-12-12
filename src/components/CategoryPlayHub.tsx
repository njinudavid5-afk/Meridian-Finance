import React, { useState } from 'react';
import { LearnerProgress } from '../types/curriculum';
import { CrisisSwipeGame } from './games/CrisisSwipeGame';
import { CapitalCommandGame } from './simulations/CapitalCommandGame';
import { FinancialTechTree } from './games/FinancialTechTree';

type GameTab = 'crisis_swipe' | 'capital_command' | 'tech_tree';

interface Props {
  progress: LearnerProgress;
  onEarnXp: (xp: number) => void;
  onSelectDay: (day: number) => void;
}

export const CategoryPlayHub: React.FC<Props> = ({ progress, onEarnXp, onSelectDay }) => {
  const [tab, setTab] = useState<GameTab>('crisis_swipe');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Play &amp; Master</h1>
          <p className="text-sm text-slate-600 mt-1">
            Select one game mode at a time to test decisions, build portfolios, or unlock financial skills.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {[
            { id: 'crisis_swipe', label: 'Crisis Swipe (Reigns)' },
            { id: 'capital_command', label: 'Capital Command (Tycoon)' },
            { id: 'tech_tree', label: 'RPG Skill Tree' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as GameTab)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'crisis_swipe' && <CrisisSwipeGame onEarnXp={onEarnXp} />}
      {tab === 'capital_command' && <CapitalCommandGame onEarnXp={onEarnXp} />}
      {tab === 'tech_tree' && <FinancialTechTree progress={progress} onSelectDay={onSelectDay} />}
    </div>
  );
};
