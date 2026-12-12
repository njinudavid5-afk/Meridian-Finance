import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RotateCcw, AlertTriangle, CheckCircle2, ArrowRightLeft } from 'lucide-react';

interface FlowParams {
  policyRate: number; // % e.g. 12.0
  savingsRate: number; // % e.g. 16.0
  fiscalDeficitPct: number; // % of GDP e.g. 4.5
  reserveRatio: number; // % e.g. 5.25
  mobileVelocity: number; // 1.0 - 3.0x
  inflationRate: number; // % e.g. 6.5
}

const PRESETS: { id: string; label: string; desc: string; params: FlowParams }[] = [
  {
    id: 'kenya_tight',
    label: 'Kenya Tightening (CBK)',
    desc: 'High CBR (13.0%) to defend KES & anchor inflation; high T-Bill yields crowd out private SME credit.',
    params: { policyRate: 13.0, savingsRate: 14.0, fiscalDeficitPct: 5.2, reserveRatio: 4.25, mobileVelocity: 2.3, inflationRate: 6.4 },
  },
  {
    id: 'us_normalization',
    label: 'US Tightening (Fed)',
    desc: '5.25% Fed Funds rate with deep capital markets; attracts global capital inflows and pressures EM currencies.',
    params: { policyRate: 5.25, savingsRate: 18.0, fiscalDeficitPct: 6.0, reserveRatio: 1.0, mobileVelocity: 1.4, inflationRate: 3.1 },
  },
  {
    id: 'stimulus_expansion',
    label: 'Accommodative Expansion',
    desc: 'Low policy rate (3.0%), strong bank credit creation, rising equity multiples, and lower sovereign yields.',
    params: { policyRate: 3.0, savingsRate: 12.0, fiscalDeficitPct: 3.0, reserveRatio: 3.0, mobileVelocity: 1.9, inflationRate: 2.4 },
  },
];

export const FinancialFlowSimulator: React.FC = () => {
  const [params, setParams] = useState<FlowParams>(PRESETS[0].params);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activePreset, setActivePreset] = useState<string>('kenya_tight');
  const [selectedNode, setSelectedNode] = useState<'central_bank' | 'banks' | 'households' | 'businesses' | 'government' | 'markets'>('central_bank');

  const metrics = useMemo(() => {
    const commercialLendingRate = params.policyRate + 4.2 + params.reserveRatio * 0.25;
    const tBillYield = params.policyRate + 1.8 + params.fiscalDeficitPct * 0.35;
    const exactRealTBill = ((1 + tBillYield / 100) / (1 + params.inflationRate / 100) - 1) * 100;
    const moneyMultiplier = 1 / Math.max(0.02, params.reserveRatio / 100 + 0.08);
    const crowdingOutIndex = Math.max(0, Math.min(100, Math.round((tBillYield - 5) * 4 + params.fiscalDeficitPct * 6)));
    const privateCreditGrowth = Math.max(
      1.2,
      Math.min(24.0, 18.5 - (commercialLendingRate - 8) * 0.75 - params.fiscalDeficitPct * 0.65 + params.savingsRate * 0.15)
    );
    const equityMultipleImpact = Math.max(6.5, Math.min(28.0, 26.0 - params.policyRate * 1.05));
    const flowSpeedSec = Math.max(1.1, 3.6 - params.mobileVelocity * 0.75);

    const regimeStatus =
      crowdingOutIndex >= 65
        ? { label: 'CROWDING OUT RISK', tone: 'text-amber-700 bg-amber-50 border-amber-200', icon: AlertTriangle }
        : exactRealTBill < 0
        ? { label: 'NEGATIVE REAL YIELD', tone: 'text-red-700 bg-red-50 border-red-200', icon: AlertTriangle }
        : { label: 'BALANCED TRANSMISSION', tone: 'text-emerald-700 bg-emerald-50 border-emerald-200', icon: CheckCircle2 };

    return {
      commercialLendingRate,
      tBillYield,
      exactRealTBill,
      moneyMultiplier,
      crowdingOutIndex,
      privateCreditGrowth,
      equityMultipleImpact,
      flowSpeedSec,
      regimeStatus,
    };
  }, [params]);

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setActivePreset(preset.id);
    setParams(preset.params);
  };

  const resetDefaults = () => {
    applyPreset(PRESETS[0]);
    setIsPlaying(true);
  };

  const nodeNotes: Record<typeof selectedNode, { title: string; role: string; balanceSheet: string }> = {
    central_bank: {
      title: 'Central Bank (CBK / Federal Reserve)',
      role: `Sets the anchor policy rate (${params.policyRate.toFixed(2)}%) and regulates bank reserves (${params.reserveRatio.toFixed(2)}%). Controls base money (M0) and acts as lender of last resort.`,
      balanceSheet: 'Assets: Foreign FX Reserves, Sovereign Bonds | Liabilities: Physical Currency & Commercial Bank Reserves',
    },
    banks: {
      title: 'Commercial Banks & SACCOs (Indirect Finance)',
      role: `Pool household deposits and originate credit at ${metrics.commercialLendingRate.toFixed(2)}%. Effective money multiplier stands near ${metrics.moneyMultiplier.toFixed(1)}x.`,
      balanceSheet: 'Assets: Corporate Loans, Mortgages, T-Bills | Liabilities: Household & Business Deposits',
    },
    households: {
      title: 'Households (Net Surplus Units)',
      role: `Save ${params.savingsRate.toFixed(1)}% of income across bank deposits, SACCOs, mobile wallets (${params.mobileVelocity.toFixed(1)}x velocity), and NSE/global equities.`,
      balanceSheet: 'Assets: Deposits, T-Bills, Shares, Property | Liabilities: Mortgages & Consumer Credit',
    },
    businesses: {
      title: 'Non-Financial Businesses (Deficit / CapEx Units)',
      role: `Borrow from banks or issue bonds/shares on capital markets to build productive assets. Projected credit growth: ${metrics.privateCreditGrowth.toFixed(1)}% YoY.`,
      balanceSheet: 'Assets: Factories, Inventory, Cash | Liabilities: Bank Loans, Corporate Bonds, Equity',
    },
    government: {
      title: 'Sovereign Government (Fiscal Authority)',
      role: `Runs a ${params.fiscalDeficitPct.toFixed(1)}% GDP deficit financed via Treasury Bills (${metrics.tBillYield.toFixed(2)}%) and long-term bonds.`,
      balanceSheet: 'Inflows: Tax Revenue, Bond Issuance | Outflows: Infrastructure, Public Payroll, Debt Service',
    },
    markets: {
      title: 'Capital Markets (NSE / NYSE / FX / Bonds)',
      role: `Direct finance venue pricing future cash flows. Policy rate anchor implies ~${metrics.equityMultipleImpact.toFixed(1)}x benchmark P/E multiple sensitivity.`,
      balanceSheet: 'Price Discovery: Matches institutional pensions, insurers, and retail investors directly with issuers.',
    },
  };

  const StatusIcon = metrics.regimeStatus.icon;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Top Toolbar */}
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-slate-50/70">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Interactive Global Financial Transmission Simulator
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Adjust central bank rates, fiscal deficits, and savings behavior to trace capital flows across institutions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePreset === p.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause Flow' : 'Resume Flow'}
          </button>

          <button
            onClick={resetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Zone: Interactive Visual Stage (7 cols) */}
        <div className="lg:col-span-7 p-6 border-b lg:border-b-0 lg:border-r border-slate-200 bg-[#FAFBFD] flex flex-col justify-between">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-medium ${metrics.regimeStatus.tone}`}>
              <StatusIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{metrics.regimeStatus.label}</span>
            </div>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              Real T-Bill Yield: {metrics.exactRealTBill >= 0 ? '+' : ''}
              {metrics.exactRealTBill.toFixed(2)}%
            </span>
          </div>

          {/* Interactive Animated Network Diagram */}
          <div className="relative w-full aspect-[16/10] bg-white border border-slate-200 rounded-lg p-3">
            <svg viewBox="0 0 760 440" className="w-full h-full" role="img" aria-label="Global Financial System Capital Flow Diagram">
              <defs>
                <marker id="arrowBlue" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <polygon points="0 0, 7 3.5, 0 7" fill="#1D4ED8" />
                </marker>
                <marker id="arrowEmerald" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <polygon points="0 0, 7 3.5, 0 7" fill="#059669" />
                </marker>
                <marker id="arrowAmber" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <polygon points="0 0, 7 3.5, 0 7" fill="#D97706" />
                </marker>
              </defs>

              {/* Connecting Pathways */}
              {/* Central Bank -> Commercial Banks (Policy Rate & Reserves) */}
              <path id="path-cb-banks" d="M 380 86 L 380 176" stroke="#CBD5E1" strokeWidth="2.5" fill="none" markerEnd="url(#arrowBlue)" />
              {/* Households -> Commercial Banks (Deposits / Savings) */}
              <path id="path-hh-banks" d="M 168 212 L 296 212" stroke="#CBD5E1" strokeWidth="2.5" fill="none" markerEnd="url(#arrowEmerald)" />
              {/* Commercial Banks -> Businesses (Loans / Credit) */}
              <path id="path-banks-biz" d="M 464 212 L 592 212" stroke="#CBD5E1" strokeWidth="2.5" fill="none" markerEnd="url(#arrowBlue)" />
              {/* Households -> Capital Markets (Direct Investment) */}
              <path id="path-hh-mkt" d="M 118 258 C 118 355, 220 380, 294 380" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5 4" fill="none" markerEnd="url(#arrowEmerald)" />
              {/* Capital Markets -> Businesses (Equity & Bond Capital) */}
              <path id="path-mkt-biz" d="M 466 380 C 540 380, 642 355, 642 258" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5 4" fill="none" markerEnd="url(#arrowBlue)" />
              {/* Commercial Banks -> Government (T-Bill Absorption / Crowding Out) */}
              <path
                id="path-banks-gov"
                d="M 445 182 L 592 92"
                stroke={metrics.crowdingOutIndex >= 65 ? '#F59E0B' : '#CBD5E1'}
                strokeWidth={metrics.crowdingOutIndex >= 65 ? '3' : '2'}
                fill="none"
                markerEnd="url(#arrowAmber)"
              />
              {/* Businesses -> Households (Wages & Dividends) */}
              <path id="path-biz-hh" d="M 600 174 C 480 120, 280 120, 160 174" stroke="#E2E8F0" strokeWidth="2" fill="none" markerEnd="url(#arrowEmerald)" />

              {/* Animated Flow Pulses */}
              {isPlaying && (
                <>
                  <circle r="5" fill="#1D4ED8">
                    <animateMotion dur={`${metrics.flowSpeedSec}s`} repeatCount="indefinite" path="M 380 86 L 380 176" />
                  </circle>
                  <circle r="5" fill="#059669">
                    <animateMotion dur={`${metrics.flowSpeedSec * 0.9}s`} repeatCount="indefinite" path="M 168 212 L 296 212" />
                  </circle>
                  <circle r="5" fill="#1D4ED8">
                    <animateMotion dur={`${metrics.flowSpeedSec * 1.1}s`} repeatCount="indefinite" path="M 464 212 L 592 212" />
                  </circle>
                  <circle r="4.5" fill="#059669">
                    <animateMotion dur={`${metrics.flowSpeedSec * 1.25}s`} repeatCount="indefinite" path="M 118 258 C 118 355, 220 380, 294 380" />
                  </circle>
                  <circle r="4.5" fill="#1D4ED8">
                    <animateMotion dur={`${metrics.flowSpeedSec * 1.25}s`} repeatCount="indefinite" path="M 466 380 C 540 380, 642 355, 642 258" />
                  </circle>
                  <circle r={metrics.crowdingOutIndex >= 65 ? '6' : '4'} fill="#D97706">
                    <animateMotion dur={`${Math.max(0.9, metrics.flowSpeedSec * (1 - params.fiscalDeficitPct * 0.04))}s`} repeatCount="indefinite" path="M 445 182 L 592 92" />
                  </circle>
                </>
              )}

              {/* Edge Labels */}
              <text x="392" y="138" fontSize="10" fill="#475569" fontFamily="IBM Plex Mono">
                Policy {params.policyRate.toFixed(1)}%
              </text>
              <text x="184" y="200" fontSize="10" fill="#047857" fontFamily="IBM Plex Mono">
                Savings {params.savingsRate.toFixed(0)}%
              </text>
              <text x="478" y="200" fontSize="10" fill="#1D4ED8" fontFamily="IBM Plex Mono">
                Loans {metrics.commercialLendingRate.toFixed(1)}%
              </text>
              <text x="495" y="128" fontSize="10" fill="#B45309" fontFamily="IBM Plex Mono">
                T-Bill {metrics.tBillYield.toFixed(1)}%
              </text>
              <text x="322" y="124" fontSize="10" fill="#64748B" fontFamily="Plus Jakarta Sans">
                Wages, Profits &amp; Goods
              </text>
              <text x="315" y="422" fontSize="10" fill="#475569" fontFamily="Plus Jakarta Sans">
                Direct Finance (NSE / NYSE / Bonds)
              </text>

              {/* Node: Central Bank */}
              <g
                onClick={() => setSelectedNode('central_bank')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
              >
                <rect
                  x="285"
                  y="20"
                  width="190"
                  height="64"
                  rx="8"
                  fill={selectedNode === 'central_bank' ? '#EFF6FF' : '#FFFFFF'}
                  stroke={selectedNode === 'central_bank' ? '#1D4ED8' : '#CBD5E1'}
                  strokeWidth={selectedNode === 'central_bank' ? '2' : '1.2'}
                />
                <text x="380" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">
                  Central Bank (CBK / Fed)
                </text>
                <text x="380" y="64" textAnchor="middle" fontSize="11" fill="#1D4ED8" fontFamily="IBM Plex Mono">
                  Rate: {params.policyRate.toFixed(2)}% | RR: {params.reserveRatio.toFixed(1)}%
                </text>
              </g>

              {/* Node: Government */}
              <g onClick={() => setSelectedNode('government')} className="cursor-pointer" role="button" tabIndex={0}>
                <rect
                  x="570"
                  y="24"
                  width="165"
                  height="66"
                  rx="8"
                  fill={selectedNode === 'government' ? '#FFFBEB' : '#FFFFFF'}
                  stroke={selectedNode === 'government' ? '#D97706' : '#CBD5E1'}
                  strokeWidth={selectedNode === 'government' ? '2' : '1.2'}
                />
                <text x="652" y="48" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">
                  Government Fiscal
                </text>
                <text x="652" y="68" textAnchor="middle" fontSize="11" fill="#B45309" fontFamily="IBM Plex Mono">
                  Deficit: {params.fiscalDeficitPct.toFixed(1)}% GDP
                </text>
              </g>

              {/* Node: Households */}
              <g onClick={() => setSelectedNode('households')} className="cursor-pointer" role="button" tabIndex={0}>
                <rect
                  x="25"
                  y="178"
                  width="145"
                  height="78"
                  rx="8"
                  fill={selectedNode === 'households' ? '#ECFDF5' : '#FFFFFF'}
                  stroke={selectedNode === 'households' ? '#059669' : '#CBD5E1'}
                  strokeWidth={selectedNode === 'households' ? '2' : '1.2'}
                />
                <text x="97" y="204" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">
                  Households
                </text>
                <text x="97" y="222" textAnchor="middle" fontSize="10" fill="#475569">
                  Surplus Savers
                </text>
                <text x="97" y="240" textAnchor="middle" fontSize="11" fill="#047857" fontFamily="IBM Plex Mono">
                  Vel: {params.mobileVelocity.toFixed(1)}x
                </text>
              </g>

              {/* Node: Commercial Banks & SACCOs */}
              <g onClick={() => setSelectedNode('banks')} className="cursor-pointer" role="button" tabIndex={0}>
                <rect
                  x="298"
                  y="178"
                  width="164"
                  height="78"
                  rx="8"
                  fill={selectedNode === 'banks' ? '#EFF6FF' : '#FFFFFF'}
                  stroke={selectedNode === 'banks' ? '#1D4ED8' : '#CBD5E1'}
                  strokeWidth={selectedNode === 'banks' ? '2' : '1.2'}
                />
                <text x="380" y="203" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">
                  Banks &amp; SACCOs
                </text>
                <text x="380" y="221" textAnchor="middle" fontSize="10" fill="#475569">
                  Indirect Intermediaries
                </text>
                <text x="380" y="240" textAnchor="middle" fontSize="11" fill="#1D4ED8" fontFamily="IBM Plex Mono">
                  Mult: {metrics.moneyMultiplier.toFixed(1)}x
                </text>
              </g>

              {/* Node: Businesses */}
              <g onClick={() => setSelectedNode('businesses')} className="cursor-pointer" role="button" tabIndex={0}>
                <rect
                  x="592"
                  y="178"
                  width="145"
                  height="78"
                  rx="8"
                  fill={selectedNode === 'businesses' ? '#EFF6FF' : '#FFFFFF'}
                  stroke={selectedNode === 'businesses' ? '#1D4ED8' : '#CBD5E1'}
                  strokeWidth={selectedNode === 'businesses' ? '2' : '1.2'}
                />
                <text x="664" y="204" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">
                  Businesses
                </text>
                <text x="664" y="222" textAnchor="middle" fontSize="10" fill="#475569">
                  Productive CapEx
                </text>
                <text x="664" y="240" textAnchor="middle" fontSize="11" fill="#1D4ED8" fontFamily="IBM Plex Mono">
                  Credit: +{metrics.privateCreditGrowth.toFixed(1)}%
                </text>
              </g>

              {/* Node: Capital Markets */}
              <g onClick={() => setSelectedNode('markets')} className="cursor-pointer" role="button" tabIndex={0}>
                <rect
                  x="295"
                  y="338"
                  width="170"
                  height="64"
                  rx="8"
                  fill={selectedNode === 'markets' ? '#EFF6FF' : '#FFFFFF'}
                  stroke={selectedNode === 'markets' ? '#1D4ED8' : '#CBD5E1'}
                  strokeWidth={selectedNode === 'markets' ? '2' : '1.2'}
                />
                <text x="380" y="362" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">
                  Capital Markets
                </text>
                <text x="380" y="382" textAnchor="middle" fontSize="11" fill="#1D4ED8" fontFamily="IBM Plex Mono">
                  Implied P/E: ~{metrics.equityMultipleImpact.toFixed(1)}x
                </text>
              </g>
            </svg>
          </div>

          {/* Selected Institutional Inspector */}
          <motion.div
            key={selectedNode}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-4 p-4 bg-white border border-slate-200 rounded-lg"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-medium text-blue-700 inline-flex items-center gap-1.5">
                <ArrowRightLeft className="w-3.5 h-3.5" />
                Click any node above to inspect its balance sheet
              </span>
            </div>
            <h4 className="text-sm font-semibold text-slate-900">{nodeNotes[selectedNode].title}</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{nodeNotes[selectedNode].role}</p>
            <p className="text-xs font-mono text-slate-500 mt-2">{nodeNotes[selectedNode].balanceSheet}</p>
          </motion.div>
        </div>

        {/* Right Zone: Control & Concept Deck (5 cols) */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-6 bg-white">
          <div className="space-y-5">
            <h4 className="text-sm font-semibold text-slate-900">Policy &amp; Liquidity Controls</h4>

            {/* Slider 1 */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-policy-rate" className="font-medium text-slate-700">
                  Central Bank Policy Rate (CBR / Fed Funds)
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {params.policyRate.toFixed(2)}%
                </span>
              </div>
              <input
                id="sim-policy-rate"
                type="range"
                min={0.5}
                max={16.0}
                step={0.25}
                value={params.policyRate}
                onChange={(e) => setParams({ ...params, policyRate: parseFloat(e.target.value) })}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </div>

            {/* Slider 2 */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-inflation" className="font-medium text-slate-700">
                  Consumer Price Inflation (CPI Annual)
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {params.inflationRate.toFixed(1)}%
                </span>
              </div>
              <input
                id="sim-inflation"
                type="range"
                min={0.5}
                max={18.0}
                step={0.2}
                value={params.inflationRate}
                onChange={(e) => setParams({ ...params, inflationRate: parseFloat(e.target.value) })}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </div>

            {/* Slider 3 */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-deficit" className="font-medium text-slate-700">
                  Government Fiscal Deficit (% of GDP)
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {params.fiscalDeficitPct.toFixed(1)}% GDP
                </span>
              </div>
              <input
                id="sim-deficit"
                type="range"
                min={0.0}
                max={10.0}
                step={0.2}
                value={params.fiscalDeficitPct}
                onChange={(e) => setParams({ ...params, fiscalDeficitPct: parseFloat(e.target.value) })}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </div>

            {/* Slider 4 */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-savings" className="font-medium text-slate-700">
                  Household Net Savings Rate (% Income)
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {params.savingsRate.toFixed(1)}%
                </span>
              </div>
              <input
                id="sim-savings"
                type="range"
                min={4.0}
                max={32.0}
                step={0.5}
                value={params.savingsRate}
                onChange={(e) => setParams({ ...params, savingsRate: parseFloat(e.target.value) })}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </div>

            {/* Slider 5 */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-velocity" className="font-medium text-slate-700">
                  Payment &amp; Mobile Money Velocity (M-Pesa / RTGS)
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {params.mobileVelocity.toFixed(1)}x
                </span>
              </div>
              <input
                id="sim-velocity"
                type="range"
                min={1.0}
                max={3.0}
                step={0.1}
                value={params.mobileVelocity}
                onChange={(e) => setParams({ ...params, mobileVelocity: parseFloat(e.target.value) })}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </div>
          </div>

          {/* Live Calculated Telemetry Grid */}
          <div className="border-t border-slate-200 pt-5">
            <h4 className="text-xs font-semibold text-slate-500 mb-3">Calculated System Outputs</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                <div className="text-xs text-slate-500">91-Day T-Bill Yield</div>
                <div className="text-lg font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {metrics.tBillYield.toFixed(2)}%
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                <div className="text-xs text-slate-500">Bank Lending Rate</div>
                <div className="text-lg font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {metrics.commercialLendingRate.toFixed(2)}%
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                <div className="text-xs text-slate-500">Crowding-Out Index</div>
                <div className="text-lg font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {metrics.crowdingOutIndex} / 100
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                <div className="text-xs text-slate-500">Private Credit Growth</div>
                <div className="text-lg font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  +{metrics.privateCreditGrowth.toFixed(1)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
