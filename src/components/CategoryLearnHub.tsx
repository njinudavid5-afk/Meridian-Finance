import React, { useState } from 'react';
import { ALL_DAYS, MODULES } from '../data/curriculumCatalog';
import { LearnerProgress } from '../types/curriculum';
import {
  Landmark,
  TrendingUp,
  Cpu,
  Building2,
  Code2,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Lock,
  ChevronLeft,
} from 'lucide-react';
import { motion } from 'motion/react';

interface CategoryGroup {
  id: string;
  title: string;
  subtitle: string;
  moduleIds: number[];
  icon: React.ElementType;
  accent: string;
}

const LEARNING_CATEGORIES: CategoryGroup[] = [
  {
    id: 'money_macro',
    title: 'Money, Macro & Banking',
    subtitle: 'Fiat currency, inflation, central banks (CBK/Fed/ECB), credit creation, SACCOs & fintech.',
    moduleIds: [1, 2, 3],
    icon: Landmark,
    accent: 'text-blue-700 bg-blue-50 border-blue-200',
  },
  {
    id: 'markets_trading',
    title: 'Stocks, Forex & Derivatives',
    subtitle: 'NSE/NYSE exchanges, valuation, FX parity, options Greeks, portfolio management & trading.',
    moduleIds: [4, 5, 10, 11, 12],
    icon: TrendingUp,
    accent: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
  {
    id: 'crypto_nfts',
    title: 'Crypto, DeFi & NFTs',
    subtitle: '1983–2008 Bitcoin origins, Ethereum, ERC-721/1155 NFTs, DeFi pools, stablecoins & RWAs.',
    moduleIds: [6],
    icon: Cpu,
    accent: 'text-indigo-700 bg-indigo-50 border-indigo-200',
  },
  {
    id: 'real_estate_credit',
    title: 'Real Estate, Bonds & Commodities',
    subtitle: 'Property valuation, NOI/Cap Rates, Kenyan land law, gold/oil futures, T-Bills & duration.',
    moduleIds: [7, 8, 9],
    icon: Building2,
    accent: 'text-amber-700 bg-amber-50 border-amber-200',
  },
  {
    id: 'quant_law_history',
    title: 'Quant Python, Corporate Finance, Law & History',
    subtitle: 'Python backtesting, Monte Carlo, DCF/WACC, fintech, CMA/SEC regulation & 5,000-year history.',
    moduleIds: [13, 14, 15, 16, 17],
    icon: Code2,
    accent: 'text-slate-700 bg-slate-100 border-slate-300',
  },
];

interface Props {
  progress: LearnerProgress;
  onSelectDay: (day: number) => void;
}

export const CategoryLearnHub: React.FC<Props> = ({ progress, onSelectDay }) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);

  const selectedCategory = LEARNING_CATEGORIES.find((c) => c.id === selectedCategoryId) || null;
  const categoryModules = selectedCategory
    ? MODULES.filter((m) => selectedCategory.moduleIds.includes(m.id))
    : [];
  const activeModule =
    categoryModules.find((m) => m.id === selectedModuleId) || categoryModules[0] || null;
  const activeDays = activeModule ? ALL_DAYS.filter((d) => d.moduleId === activeModule.id) : [];

  const openCategory = (cat: CategoryGroup) => {
    setSelectedCategoryId(cat.id);
    setSelectedModuleId(cat.moduleIds[0]);
  };

  return (
    <div className="space-y-8">
      {/* Compact Hero Banner */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="text-xs font-mono text-slate-500">
            180-Day Mastery Programme · {progress.completedDays.length}/180 Days Cleared · {progress.xp.toLocaleString()} XP
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight text-balance">
            Choose a Financial Category or Continue Your Active Quest
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Everything is organized into five clear subject categories. Open any category to play its daily quests, or jump straight into your current mission.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onSelectDay(progress.currentDay)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Play Day {progress.currentDay} Quest</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 aspect-[16/10] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
          <img
            src="/src/assets/images/hero_financial_atlas_1797028088043.jpg"
            alt="Meridian Finance Academy Hall"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Level 1: 5 Clean Category Cards OR Level 2: Focused Category Drilldown */}
      {!selectedCategory ? (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LEARNING_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const catDays = ALL_DAYS.filter((d) => cat.moduleIds.includes(d.moduleId));
            const clearedInCat = catDays.filter((d) => progress.completedDays.includes(d.day)).length;

            return (
              <motion.button
                key={cat.id}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.15 }}
                onClick={() => openCategory(cat)}
                className="text-left bg-white border border-slate-200 hover:border-blue-600 rounded-xl p-6 flex flex-col justify-between gap-4 transition-colors cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${cat.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {clearedInCat}/{catDays.length} days
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold text-slate-900">{cat.title}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{cat.subtitle}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-semibold text-blue-700">
                  <span>{cat.moduleIds.length} {cat.moduleIds.length === 1 ? 'Module' : 'Modules'}</span>
                  <span className="inline-flex items-center gap-1">
                    Open Category <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </section>
      ) : (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedCategoryId(null)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                All Categories
              </button>
              <h2 className="text-lg font-semibold text-slate-900">{selectedCategory.title}</h2>
            </div>

            {/* Module Tabs within Category */}
            {categoryModules.length > 1 && (
              <div className="flex flex-wrap gap-1 p-1 bg-slate-200/70 rounded-lg">
                {categoryModules.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedModuleId(m.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      activeModule?.id === m.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    M{m.id}: {m.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeModule && (
            <div className="p-6 space-y-5">
              <div className="space-y-1">
                <div className="text-xs font-mono text-slate-500">
                  Module {activeModule.id} · Days {activeModule.dayStart}–{activeModule.dayEnd}
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{activeModule.title}</h3>
                <p className="text-sm text-slate-600">{activeModule.summary}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {activeDays.map((dayItem) => {
                  const isCompleted = progress.completedDays.includes(dayItem.day);
                  const isUnlocked = dayItem.day <= progress.unlockedMaxDay;
                  const record = progress.assessments[dayItem.day];

                  return (
                    <button
                      key={dayItem.day}
                      onClick={() => onSelectDay(dayItem.day)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                        dayItem.day === progress.currentDay
                          ? 'bg-blue-50/40 border-blue-700'
                          : isCompleted
                          ? 'bg-emerald-50/30 border-emerald-200'
                          : 'bg-[#FAFBFD] border-slate-200 hover:border-blue-400'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-500">Day {dayItem.day}</span>
                        {isCompleted ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {record ? `${record.score}%` : 'DONE'}
                          </span>
                        ) : !isUnlocked ? (
                          <span className="inline-flex items-center gap-1 text-slate-400">
                            <Lock className="w-3 h-3" /> Preview
                          </span>
                        ) : (
                          <span className="text-blue-700 font-semibold">Play</span>
                        )}
                      </div>
                      <div className="text-sm font-semibold text-slate-900 leading-snug">{dayItem.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
