import React, { useState } from 'react';
import { ALL_DAYS, CAPSTONE_PROJECTS, MODULES, PILLAR_LABELS } from '../data/curriculumCatalog';
import { LearnerProgress, SkillPillar } from '../types/curriculum';
import { Lock, CheckCircle2, ArrowRight, BookOpen, Compass, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';
import { FinancialTechTree } from './games/FinancialTechTree';

interface Props {
  progress: LearnerProgress;
  onSelectDay: (day: number) => void;
  onToggleCapstone: (capstoneId: string) => void;
  onOpenSandbox: () => void;
}

const MACRO_PILLARS: {
  group: string;
  title: string;
  modules: string;
  image: string;
  description: string;
}[] = [
  {
    group: 'Foundations & Macro',
    title: 'Monetary Systems, Macro & Banking',
    modules: 'Modules 1 – 3 · Days 1–32',
    image: '/src/assets/images/pillar_banking_macro_1797028086451.jpg',
    description: 'Evolution of money, central bank transmission (CBK, Fed, ECB), credit creation, SACCOs, and sovereign debt.',
  },
  {
    group: 'Markets & Currencies',
    title: 'Equities, Forex, Crypto & Derivatives',
    modules: 'Modules 4 – 6, 10–12 · Days 33–68 & 103–140',
    image: '/src/assets/images/pillar_markets_forex_1797028088186.jpg',
    description: 'NSE & NYSE mechanics, 3-statement valuation, currency parity, blockchain economics, options Greeks, and backtesting.',
  },
  {
    group: 'Real Assets & Credit',
    title: 'Real Estate, Commodities & Fixed Income',
    modules: 'Modules 7 – 9 · Days 69–102',
    image: '/src/assets/images/pillar_real_estate_assets_1797028086775.jpg',
    description: 'NOI, cap rates, Kenyan property law & stamp duty, crude oil & gold futures, T-Bills, yield curves, and duration.',
  },
  {
    group: 'Quant, Law & History',
    title: 'Quantitative Python, Corporate Finance & Law',
    modules: 'Modules 13 – 17 · Days 141–180',
    image: '/src/assets/images/pillar_quant_engineering_1797028087051.jpg',
    description: 'Stochastic volatility, Monte Carlo risk, WACC & DCF modeling, fintech rails, CMA/SEC regulation, and financial crises.',
  },
];

function getAcademicRank(xp: number): { title: string; nextTitle: string; nextXp: number } {
  if (xp < 300) return { title: 'Apprentice Analyst', nextTitle: 'Junior Associate', nextXp: 300 };
  if (xp < 1000) return { title: 'Junior Associate', nextTitle: 'Market Strategist', nextXp: 1000 };
  if (xp < 2500) return { title: 'Market Strategist', nextTitle: 'Quantitative Fellow', nextXp: 2500 };
  if (xp < 5000) return { title: 'Quantitative Fellow', nextTitle: 'Chief Financial Architect', nextXp: 5000 };
  return { title: 'Chief Financial Architect', nextTitle: 'Mastery Complete', nextXp: 5000 };
}

export const CurriculumAtlas: React.FC<Props> = ({
  progress,
  onSelectDay,
  onToggleCapstone,
  onOpenSandbox,
}) => {
  const [selectedModuleId, setSelectedModuleId] = useState<number>(1);
  const [pillarFilter, setPillarFilter] = useState<string>('ALL');

  const rank = getAcademicRank(progress.xp);
  const completedCount = progress.completedDays.length;
  const pctComplete = Math.round((completedCount / 180) * 100);

  const visibleModules =
    pillarFilter === 'ALL' ? MODULES : MODULES.filter((m) => m.macroGroup === pillarFilter);

  const activeModule = MODULES.find((m) => m.id === selectedModuleId) || MODULES[0];
  const moduleDays = ALL_DAYS.filter((d) => d.moduleId === activeModule.id);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between py-2 space-y-6">
          <div className="space-y-4">
            <div className="text-xs font-medium text-slate-500">
              <span>180-Day University Curriculum</span>
              <span aria-hidden="true"> · </span>
              <span>17 Core Disciplines</span>
              <span aria-hidden="true"> · </span>
              <span>Kenya &amp; Global Markets</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-semibold text-slate-900 leading-[1.12] tracking-tight text-balance">
              Master the architecture of global money, markets, and quantitative finance.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              Progress from first principles to institutional valuation, real estate underwriting, derivatives math, and
              Python backtesting. Advance only by demonstrating analytical precision on worked assessments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onSelectDay(progress.currentDay)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Play Day {progress.currentDay} Quest</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenSandbox}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-blue-700" />
              <span>Play Crisis Arcade</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-200 min-h-[260px] bg-slate-900">
          <img
            src="/src/assets/images/hero_financial_atlas_1797028088043.jpg"
            alt="Architectural economics hall with engraved global currency compass"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent flex flex-col justify-end p-6">
            <div className="text-xs text-slate-300 font-mono tabular-nums">
              Current Standing · {rank.title}
            </div>
            <div className="text-lg font-semibold text-white mt-1">
              Day {progress.currentDay} of 180 · {progress.xp.toLocaleString()} Mastery XP
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Mastery KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Curriculum Mastery</div>
          <div className="text-2xl font-mono font-semibold text-slate-900 tabular-nums mt-1">
            {completedCount} / 180 Days
          </div>
          <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-700 transition-all duration-300" style={{ width: `${Math.max(2, pctComplete)}%` }} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Scholarly Rank</div>
          <div className="text-xl font-semibold text-slate-900 mt-1 truncate">{rank.title}</div>
          <div className="text-xs font-mono text-slate-500 tabular-nums mt-1">
            {progress.xp} / {rank.nextXp} XP to {rank.nextTitle}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Unlocked Frontier</div>
          <div className="text-2xl font-mono font-semibold text-blue-700 tabular-nums mt-1">
            Day {progress.unlockedMaxDay}
          </div>
          <div className="text-xs text-slate-500 mt-1">Gated by ≥75% assessment score</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Capstones Completed</div>
          <div className="text-2xl font-mono font-semibold text-slate-900 tabular-nums mt-1">
            {progress.completedCapstones.length} / {CAPSTONE_PROJECTS.length}
          </div>
          <div className="text-xs text-slate-500 mt-1">Practical institutional deliverables</div>
        </div>
      </section>

      {/* Weak Areas & Targeted Revision Strip (only if flagged) */}
      {progress.weakAreas.length > 0 && (
        <section className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-800">
              <AlertTriangle className="w-4 h-4" />
              <span>Active Revision Queue ({progress.weakAreas.length} Flagged Topics)</span>
            </div>
            <p className="text-sm text-slate-800">{progress.weakAreas.join(' · ')}</p>
          </div>
          <button
            onClick={() => onSelectDay(progress.currentDay)}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-amber-700 text-white hover:bg-amber-800 transition-colors cursor-pointer"
          >
            Review with Professor
          </button>
        </section>
      )}

      {/* RPG Financial Empire Tech Tree */}
      <FinancialTechTree progress={progress} onSelectDay={onSelectDay} />

      {/* 4 Macro Discipline Pillars */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Four Pillars of Financial Mastery</h2>
            <p className="text-sm text-slate-600 mt-1">Filter the 17-module programme by foundational discipline.</p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {['ALL', 'Foundations & Macro', 'Markets & Currencies', 'Real Assets & Credit', 'Quant, Law & History'].map(
              (group) => (
                <button
                  key={group}
                  onClick={() => setPillarFilter(group)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    pillarFilter === group ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {group === 'ALL' ? 'All 17 Modules' : group}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {MACRO_PILLARS.map((pillar) => (
            <button
              key={pillar.group}
              onClick={() => setPillarFilter(pillar.group)}
              className={`text-left bg-white border rounded-xl overflow-hidden transition-all cursor-pointer flex flex-col ${
                pillarFilter === pillar.group ? 'border-blue-700 ring-2 ring-blue-700/15' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-1.5 flex-1">
                <div className="text-xs text-slate-500 font-mono">{pillar.modules}</div>
                <h3 className="text-sm font-semibold text-slate-900">{pillar.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{pillar.description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Interactive 17-Module Syllabus Explorer & 180-Day Progression Map */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">180-Day Programme Syllabus &amp; Progression Map</h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Select any module to inspect daily seminars. Pass assessments sequentially, or preview any seminar topic for study.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Module List */}
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-200 divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
            {visibleModules.map((mod) => {
              const modDays = ALL_DAYS.filter((d) => d.moduleId === mod.id);
              const doneInMod = modDays.filter((d) => progress.completedDays.includes(d.day)).length;
              const isSelected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => setSelectedModuleId(mod.id)}
                  className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                    isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                    <span>
                      Module {String(mod.id).padStart(2, '0')} · Days {mod.dayStart}–{mod.dayEnd}
                    </span>
                    <span className="tabular-nums">
                      {doneInMod}/{modDays.length} cleared
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 mt-1">{mod.title}</div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{mod.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Selected Module Daily Schedule */}
          <div className="lg:col-span-7 p-6 bg-[#FAFBFD] space-y-5">
            <div className="space-y-1">
              <div className="text-xs text-slate-500 font-mono">
                Module {String(activeModule.id).padStart(2, '0')} · {activeModule.macroGroup} · {PILLAR_LABELS[activeModule.pillar]}
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{activeModule.title}</h3>
              <p className="text-sm text-slate-600">{activeModule.summary}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {moduleDays.map((dayItem) => {
                const isCompleted = progress.completedDays.includes(dayItem.day);
                const isUnlocked = dayItem.day <= progress.unlockedMaxDay;
                const record = progress.assessments[dayItem.day];

                return (
                  <motion.button
                    key={dayItem.day}
                    whileHover={{ y: -1 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => onSelectDay(dayItem.day)}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                      dayItem.day === progress.currentDay
                        ? 'bg-white border-blue-700 ring-1 ring-blue-700/20'
                        : isCompleted
                        ? 'bg-white border-emerald-200'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-500">
                        Day {dayItem.day} · {dayItem.lessonCode}
                      </span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {record ? `${record.score}%` : 'PASSED'}
                        </span>
                      ) : !isUnlocked ? (
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <Lock className="w-3 h-3" />
                          Preview
                        </span>
                      ) : (
                        <span className="text-blue-700 font-semibold">Active</span>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 leading-snug">{dayItem.title}</div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Skill Competency Breakdown */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Analytical Competency Matrix</h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Skills advance only through passed assessments and completed practical models—never passively.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(Object.keys(PILLAR_LABELS) as SkillPillar[]).map((pillarKey) => {
            const val = progress.skills[pillarKey] || 0;
            return (
              <div key={pillarKey} className="p-4 bg-slate-50 border border-slate-200/80 rounded-lg space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-800">{PILLAR_LABELS[pillarKey]}</span>
                  <span className="font-mono text-slate-900 tabular-nums">{val}%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-700 transition-all duration-300" style={{ width: `${Math.max(4, val)}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8 Final Capstone Projects */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Eight Institutional Capstone Projects</h2>
          <p className="text-sm text-slate-600 mt-1">
            Comprehensive real-world research reports, valuation models, and Python toolkits built across the 180 days.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CAPSTONE_PROJECTS.map((cap) => {
            const done = progress.completedCapstones.includes(cap.id);
            return (
              <div key={cap.id} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                    <span>
                      Capstone 0{cap.number} · {cap.deliverableType}
                    </span>
                    <span>Target Day {cap.unlockDay}</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{cap.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{cap.description}</p>
                  <ul className="text-xs text-slate-700 space-y-1 pt-2 list-disc list-inside">
                    {cap.checklist.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <button
                    onClick={onOpenSandbox}
                    className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
                  >
                    Open Linked Lab
                  </button>
                  <button
                    onClick={() => onToggleCapstone(cap.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      done
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {done ? 'Deliverable Completed' : 'Mark Deliverable Done'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
