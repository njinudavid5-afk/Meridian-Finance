import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { soundFx } from '../../utils/soundFx';
import { Play, RotateCcw, TrendingUp, TrendingDown, Trophy, ShieldAlert, Coins } from 'lucide-react';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY' | 'GAME_OVER';

interface MacroScenario {
  quarter: number;
  headline: string;
  briefing: string;
  inflationQuarterly: number;
  returns: {
    tbills: number;
    equities: number;
    realEstate: number;
    gold: number;
  };
  lessonDebrief: string;
}

const SCENARIO_DECK: MacroScenario[] = [
  {
    quarter: 1,
    headline: 'Central Bank Hikes Policy Rate +250 bps to Fight Inflation',
    briefing: 'CPI jumps while CBK & Fed tighten liquidity aggressively. Borrowing costs climb sharply.',
    inflationQuarterly: 0.024,
    returns: { tbills: 0.038, equities: -0.065, realEstate: -0.02, gold: 0.015 },
    lessonDebrief: 'Rate hikes immediately lift T-Bill yields while compressing equity P/E multiples and slowing leveraged property.',
  },
  {
    quarter: 2,
    headline: 'Tax-Free Infrastructure Bond & Treasury Auction Demand',
    briefing: 'Sovereign yields peak at 16% annualized; bank lending slows as institutions lock in fixed income.',
    inflationQuarterly: 0.019,
    returns: { tbills: 0.041, equities: -0.015, realEstate: 0.012, gold: -0.005 },
    lessonDebrief: 'High risk-free yields draw institutional capital out of stocks into sovereign debt (crowding-out effect).',
  },
  {
    quarter: 3,
    headline: 'Commodity Supply Shock & Currency Depreciation',
    briefing: 'Crude oil spikes +22% globally; import-heavy currencies weaken against USD.',
    inflationQuarterly: 0.029,
    returns: { tbills: 0.035, equities: -0.04, realEstate: 0.018, gold: 0.095 },
    lessonDebrief: 'Hard commodities like gold hedge against inflation shocks and local currency depreciation.',
  },
  {
    quarter: 4,
    headline: 'Inflation Cools — Central Bank Signals Rate Cuts',
    briefing: 'Supply chains normalize and central banks pivot from tightening toward easing.',
    inflationQuarterly: 0.011,
    returns: { tbills: 0.031, equities: 0.115, realEstate: 0.055, gold: 0.02 },
    lessonDebrief: 'When discount rates peak and start falling, long-duration equities rally ahead of GDP growth.',
  },
  {
    quarter: 5,
    headline: 'East African & Global Corporate Earnings Expansion',
    briefing: 'Fintech payment velocity and lower financing costs boost telecoms, banks, and industrial margins.',
    inflationQuarterly: 0.012,
    returns: { tbills: 0.025, equities: 0.095, realEstate: 0.048, gold: -0.025 },
    lessonDebrief: 'During risk-on expansions, non-yielding gold lags productive equity cash flows.',
  },
  {
    quarter: 6,
    headline: 'Urban Housing Demand & Commercial Leasing Boom',
    briefing: 'Falling mortgage rates unlock property refinancing and raise Net Operating Income.',
    inflationQuarterly: 0.014,
    returns: { tbills: 0.022, equities: 0.035, realEstate: 0.088, gold: 0.005 },
    lessonDebrief: 'Lower mortgage financing costs create positive leverage and cap rate compression for real estate.',
  },
  {
    quarter: 7,
    headline: 'Global Liquidity Squeeze & FX Volatility',
    briefing: 'Foreign portfolio outflows hit emerging equities; cash and short T-Bills command a liquidity premium.',
    inflationQuarterly: 0.018,
    returns: { tbills: 0.033, equities: -0.085, realEstate: -0.01, gold: 0.045 },
    lessonDebrief: 'Maintaining liquid T-Bill reserves prevents forced selling during equity drawdowns.',
  },
  {
    quarter: 8,
    headline: 'Balanced Recovery & Institutional Rebalancing',
    briefing: 'Macro stability returns; disciplined multi-asset portfolios compound smoothly.',
    inflationQuarterly: 0.013,
    returns: { tbills: 0.028, equities: 0.072, realEstate: 0.042, gold: 0.012 },
    lessonDebrief: 'Consistent rebalancing across uncorrelated assets protects real purchasing power over cycles.',
  },
];

interface Props {
  onEarnXp?: (xp: number) => void;
}

export const CapitalCommandGame: React.FC<Props> = ({ onEarnXp }) => {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [quarterIdx, setQuarterIdx] = useState(0);
  const [nominalCapital, setNominalCapital] = useState(1000000);
  const [cumulativeInflation, setCumulativeInflation] = useState(1);
  const [history, setHistory] = useState<{ q: number; nominal: number; real: number; deltaPct: number }[]>([
    { q: 0, nominal: 1000000, real: 1000000, deltaPct: 0 },
  ]);

  const [alloc, setAlloc] = useState({ tbills: 40, equities: 30, realEstate: 20, gold: 10 });
  const [lastQuarterReturn, setLastQuarterReturn] = useState(0);

  const scenario = SCENARIO_DECK[quarterIdx] || SCENARIO_DECK[0];
  const totalAlloc = alloc.tbills + alloc.equities + alloc.realEstate + alloc.gold;
  const realCapital = nominalCapital / cumulativeInflation;

  const setBucket = (key: keyof typeof alloc, val: number) => {
    setAlloc((prev) => ({ ...prev, [key]: val }));
  };

  const normalizeAlloc = () => {
    if (totalAlloc === 0) {
      setAlloc({ tbills: 25, equities: 25, realEstate: 25, gold: 25 });
      return;
    }
    const factor = 100 / totalAlloc;
    const t = Math.round(alloc.tbills * factor);
    const e = Math.round(alloc.equities * factor);
    const r = Math.round(alloc.realEstate * factor);
    const g = 100 - t - e - r;
    setAlloc({ tbills: t, equities: e, realEstate: r, gold: Math.max(0, g) });
  };

  const startCampaign = () => {
    soundFx.click();
    setGameState('PLAYING');
    setQuarterIdx(0);
    setNominalCapital(1000000);
    setCumulativeInflation(1);
    setHistory([{ q: 0, nominal: 1000000, real: 1000000, deltaPct: 0 }]);
    setAlloc({ tbills: 40, equities: 30, realEstate: 20, gold: 10 });
  };

  const executeQuarter = () => {
    if (totalAlloc !== 100) {
      normalizeAlloc();
    }
    const wT = alloc.tbills / Math.max(1, totalAlloc);
    const wE = alloc.equities / Math.max(1, totalAlloc);
    const wR = alloc.realEstate / Math.max(1, totalAlloc);
    const wG = alloc.gold / Math.max(1, totalAlloc);

    const portReturn =
      wT * scenario.returns.tbills +
      wE * scenario.returns.equities +
      wR * scenario.returns.realEstate +
      wG * scenario.returns.gold;

    const nextNominal = nominalCapital * (1 + portReturn);
    const nextInflation = cumulativeInflation * (1 + scenario.inflationQuarterly);
    const nextReal = nextNominal / nextInflation;

    if (portReturn >= 0) soundFx.correct();
    else soundFx.wrong();

    setLastQuarterReturn(portReturn * 100);
    setNominalCapital(nextNominal);
    setCumulativeInflation(nextInflation);
    setHistory((prev) => [
      ...prev,
      { q: scenario.quarter, nominal: nextNominal, real: nextReal, deltaPct: portReturn * 100 },
    ]);
    setGameState('ROUND_SUMMARY');
  };

  const nextQuarter = () => {
    soundFx.click();
    if (quarterIdx + 1 < SCENARIO_DECK.length) {
      setQuarterIdx((prev) => prev + 1);
      setGameState('PLAYING');
    } else {
      soundFx.victory();
      setGameState('GAME_OVER');
      if (onEarnXp) {
        onEarnXp(realCapital > 1050000 ? 150 : 75);
      }
    }
  };

  const chartPath = useMemo(() => {
    const vals = history.map((h) => h.real);
    const minV = Math.min(...vals, 850000);
    const maxV = Math.max(...vals, 1250000);
    const range = Math.max(1, maxV - minV);
    return history
      .map((h, i) => {
        const x = 24 + (i / 8) * 352;
        const y = 135 - ((h.real - minV) / range) * 110;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  }, [history]);

  return (
    <div className="bg-slate-900 text-slate-100 rounded-xl border border-slate-800 overflow-hidden shadow-lg">
      {/* Arcade HUD Header */}
      <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Coins className="w-5 h-5 text-amber-400" />
          <div>
            <h3 className="text-base font-semibold text-white">Capital Command — 8-Quarter Portfolio Survival</h3>
            <p className="text-xs text-slate-400">Beat inflation across real macro shocks by balancing yield, growth, and hedges</p>
          </div>
        </div>

        <div className="flex items-center gap-5 text-xs font-mono tabular-nums">
          <span>Quarter: {Math.min(8, quarterIdx + (gameState === 'PLAYING' ? 1 : 1))}/8</span>
          <span className="text-emerald-400 font-semibold">
            Real Net Worth: KES {Math.round(realCapital).toLocaleString()}
          </span>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {gameState === 'TITLE_MENU' && (
            <motion.div
              key="title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center max-w-xl mx-auto py-6 space-y-5"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-950 border border-blue-800 text-blue-400">
                <Trophy className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-bold text-white">Command KES 1,000,000 Through 8 Macro Shocks</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Rate hikes, inflation spikes, currency pressure, and equity booms will hit your portfolio each quarter.
                Rebalance between Kenyan T-Bills, Equities, Real Estate, and Gold to grow your REAL purchasing power.
              </p>
              <button
                onClick={startCampaign}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Start Campaign
              </button>
            </motion.div>
          )}

          {(gameState === 'PLAYING' || gameState === 'ROUND_SUMMARY') && (
            <motion.div
              key={gameState + quarterIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Left: Event Card + Equity Curve */}
              <div className="lg:col-span-6 space-y-4">
                <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="text-xs font-mono text-amber-400">
                    QUARTER {scenario.quarter} MACRO BRIEFING · INFLATION +{(scenario.inflationQuarterly * 100).toFixed(1)}%
                  </div>
                  <h4 className="text-lg font-bold text-white">{scenario.headline}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{scenario.briefing}</p>
                </div>

                {/* Live Real Purchasing Power Chart */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs text-slate-400 font-mono">
                    <span>Real Purchasing Power Trajectory</span>
                    <span>Nominal: KES {Math.round(nominalCapital).toLocaleString()}</span>
                  </div>
                  <svg viewBox="0 0 400 155" className="w-full h-auto bg-slate-900/70 rounded-lg border border-slate-800">
                    <line x1="24" y1="80" x2="376" y2="80" stroke="#334155" strokeDasharray="4 4" />
                    <path d={chartPath} fill="none" stroke="#10B981" strokeWidth="2.5" />
                    {history.map((h, idx) => {
                      const vals = history.map((x) => x.real);
                      const minV = Math.min(...vals, 850000);
                      const maxV = Math.max(...vals, 1250000);
                      const x = 24 + (idx / 8) * 352;
                      const y = 135 - ((h.real - minV) / Math.max(1, maxV - minV)) * 110;
                      return <circle key={idx} cx={x} cy={y} r="4" fill="#34D399" />;
                    })}
                  </svg>
                </div>
              </div>

              {/* Right: Allocation Controls or Quarter Debrief */}
              <div className="lg:col-span-6">
                {gameState === 'PLAYING' ? (
                  <div className="p-5 rounded-xl bg-slate-800/60 border border-slate-700 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-white">Deploy Portfolio Allocation</h4>
                      <span
                        className={`text-xs font-mono font-semibold tabular-nums ${
                          totalAlloc === 100 ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        Total: {totalAlloc}% {totalAlloc !== 100 && '(Must equal 100%)'}
                      </span>
                    </div>

                    {[
                      { key: 'tbills' as const, label: '91-Day T-Bills & MMF (Safe Yield)' },
                      { key: 'equities' as const, label: 'NSE & Global Equities (Growth)' },
                      { key: 'realEstate' as const, label: 'Real Estate & REITs (Rent + Land)' },
                      { key: 'gold' as const, label: 'Gold & Commodities (Crisis Hedge)' },
                    ].map((bucket) => (
                      <div key={bucket.key}>
                        <div className="flex justify-between text-xs mb-1">
                          <label className="text-slate-200">{bucket.label}</label>
                          <span className="font-mono font-semibold text-white tabular-nums">{alloc[bucket.key]}%</span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={alloc[bucket.key]}
                          onChange={(e) => setBucket(bucket.key, Number(e.target.value))}
                          className="w-full accent-blue-500 cursor-pointer"
                        />
                      </div>
                    ))}

                    <div className="flex items-center gap-3 pt-2">
                      {totalAlloc !== 100 && (
                        <button
                          type="button"
                          onClick={normalizeAlloc}
                          className="px-3.5 py-2.5 text-xs font-semibold rounded-lg border border-slate-600 text-slate-200 hover:bg-slate-700 cursor-pointer"
                        >
                          Auto-Balance 100%
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={executeQuarter}
                        className="flex-1 py-2.5 px-4 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors cursor-pointer"
                      >
                        Execute Quarter {scenario.quarter}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 rounded-xl bg-slate-950 border border-slate-700 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-400">QUARTER {scenario.quarter} RESULT</span>
                      <span
                        className={`inline-flex items-center gap-1 text-sm font-mono font-bold ${
                          lastQuarterReturn >= 0 ? 'text-emerald-400' : 'text-red-400'
                        }`}
                      >
                        {lastQuarterReturn >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        {lastQuarterReturn >= 0 ? '+' : ''}
                        {lastQuarterReturn.toFixed(2)}%
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                      <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                        T-Bills: {(scenario.returns.tbills * 100).toFixed(1)}%
                      </div>
                      <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                        Equities: {(scenario.returns.equities * 100).toFixed(1)}%
                      </div>
                      <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                        Real Estate: {(scenario.returns.realEstate * 100).toFixed(1)}%
                      </div>
                      <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                        Gold: {(scenario.returns.gold * 100).toFixed(1)}%
                      </div>
                    </div>

                    <p className="text-xs text-slate-200 leading-relaxed bg-slate-900 p-3 rounded border border-slate-800">
                      <strong>Mechanism Debrief:</strong> {scenario.lessonDebrief}
                    </p>

                    <button
                      type="button"
                      onClick={nextQuarter}
                      className="w-full py-2.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
                    >
                      {quarterIdx + 1 < SCENARIO_DECK.length ? `Advance to Quarter ${scenario.quarter + 1}` : 'View Final Campaign Score'}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {gameState === 'GAME_OVER' && (
            <motion.div
              key="over"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center max-w-xl mx-auto py-6 space-y-5"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-950 border border-emerald-700 text-emerald-400">
                {realCapital >= 1000000 ? <Trophy className="w-7 h-7" /> : <ShieldAlert className="w-7 h-7 text-amber-400" />}
              </div>
              <h4 className="text-2xl font-bold text-white">
                {realCapital >= 1050000
                  ? 'Campaign Victory — Purchasing Power Expanded!'
                  : realCapital >= 1000000
                  ? 'Inflation Beaten — Capital Preserved'
                  : 'Purchasing Power Eroded — Rebalance Stronger Next Run'}
              </h4>
              <div className="grid grid-cols-2 gap-4 text-left bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs">
                <div>
                  <div className="text-slate-400">Final Nominal Value</div>
                  <div className="text-base font-bold text-white mt-0.5">KES {Math.round(nominalCapital).toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-slate-400">Real Value (After Inflation)</div>
                  <div className="text-base font-bold text-emerald-400 mt-0.5">KES {Math.round(realCapital).toLocaleString()}</div>
                </div>
              </div>
              <button
                onClick={startCampaign}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
