import React from 'react';
import { LearnerProgress } from '../../types/curriculum';
import { CheckCircle2, Lock, ArrowRight, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface TechNode {
  id: string;
  tier: number;
  title: string;
  category: string;
  requiredXp: number;
  targetDay: number;
  passiveBonus: string;
}

const TECH_NODES: TechNode[] = [
  { id: 't1_money', tier: 1, title: 'Anatomy of Money & Fiat', category: 'Foundations', requiredXp: 0, targetDay: 1, passiveBonus: 'Unlocks Central Bank Transmission' },
  { id: 't1_tvm', tier: 1, title: 'Time Value & Compounding', category: 'Foundations', requiredXp: 0, targetDay: 3, passiveBonus: 'Unlocks Inflation-Adjusted Valuation' },
  { id: 't2_macro', tier: 2, title: 'Central Banks (CBK / Fed)', category: 'Macro & Banking', requiredXp: 100, targetDay: 16, passiveBonus: '+10% Sovereign Policy Foresight' },
  { id: 't2_stocks', tier: 2, title: 'NSE & Global Equity Markets', category: 'Equities', requiredXp: 150, targetDay: 33, passiveBonus: 'Unlocks 3-Statement Valuation' },
  { id: 't2_bonds', tier: 2, title: 'Bonds, Yield Curves & T-Bills', category: 'Fixed Income', requiredXp: 200, targetDay: 92, passiveBonus: 'Unlocks Duration Hedging' },
  { id: 't3_forex', tier: 3, title: 'Forex Pairs & Rate Parity', category: 'Currencies', requiredXp: 300, targetDay: 46, passiveBonus: 'Unlocks Carry Trade Analytics' },
  { id: 't3_crypto', tier: 3, title: 'Bitcoin & Crypto Origins (1983–Now)', category: 'Crypto', requiredXp: 350, targetDay: 57, passiveBonus: 'Unlocks Halving & Custody Security' },
  { id: 't3_nfts', tier: 3, title: 'NFTs (ERC-721), DeFi & RWA Tokens', category: 'Web3 & NFTs', requiredXp: 400, targetDay: 64, passiveBonus: 'Unlocks Smart Contract & Provenance Audits' },
  { id: 't4_realestate', tier: 4, title: 'Real Estate, Cap Rates & Kenyan Law', category: 'Real Assets', requiredXp: 500, targetDay: 69, passiveBonus: 'Unlocks Mortgage DSCR Underwriting' },
  { id: 't4_commodities', tier: 4, title: 'Gold, Oil & Commodity Supercycles', category: 'Commodities', requiredXp: 600, targetDay: 83, passiveBonus: 'Unlocks Inflation Hedge Allocation' },
  { id: 't5_derivatives', tier: 5, title: 'Options Greeks & Futures Hedging', category: 'Derivatives', requiredXp: 750, targetDay: 103, passiveBonus: 'Unlocks Asymmetric Tail Protection' },
  { id: 't5_quant', tier: 5, title: 'Python Quant, Backtesting & M&A', category: 'Quant Engineering', requiredXp: 900, targetDay: 141, passiveBonus: 'Unlocks Algorithmic Strategy Lab' },
];

interface Props {
  progress: LearnerProgress;
  onSelectDay: (day: number) => void;
}

export const FinancialTechTree: React.FC<Props> = ({ progress, onSelectDay }) => {
  const tiers = [1, 2, 3, 4, 5];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">RPG Financial Empire Tech Tree</h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Earn Mastery XP from Quests, Boss Challenges, Capital Command, and Crisis Swipe to unlock advanced financial instruments.
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-lg">
          <Zap className="w-3.5 h-3.5" />
          <span className="tabular-nums">{progress.xp.toLocaleString()} XP Available</span>
        </div>
      </div>

      <div className="space-y-4">
        {tiers.map((tier) => {
          const nodes = TECH_NODES.filter((n) => n.tier === tier);
          return (
            <div key={tier} className="p-4 rounded-xl bg-[#FAFBFD] border border-slate-200 space-y-3">
              <div className="text-xs font-mono font-semibold text-slate-500">
                TIER 0{tier} · {tier === 1 ? 'FOUNDATIONS' : tier === 2 ? 'PUBLIC CAPITAL' : tier === 3 ? 'FX, CRYPTO & NFTS' : tier === 4 ? 'REAL ASSETS' : 'DERIVATIVES & QUANT'}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {nodes.map((node) => {
                  const unlocked = progress.xp >= node.requiredXp;
                  const completed = progress.completedDays.includes(node.targetDay);
                  return (
                    <motion.button
                      key={node.id}
                      whileHover={{ y: -1 }}
                      onClick={() => onSelectDay(node.targetDay)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                        completed
                          ? 'bg-emerald-50/70 border-emerald-200'
                          : unlocked
                          ? 'bg-white border-slate-200 hover:border-blue-500'
                          : 'bg-slate-100/70 border-slate-200 opacity-85 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-slate-500">{node.category} · Day {node.targetDay}</span>
                        {completed ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            MASTERED
                          </span>
                        ) : unlocked ? (
                          <span className="text-blue-700 font-semibold">UNLOCKED</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-500">
                            <Lock className="w-3 h-3" />
                            {node.requiredXp} XP
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-semibold text-slate-900">{node.title}</div>
                      <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                        <span>{node.passiveBonus}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
