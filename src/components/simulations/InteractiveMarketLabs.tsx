import React, { useMemo, useState } from 'react';
import { SimulationKind } from '../../types/curriculum';
import { FinancialFlowSimulator } from './FinancialFlowSimulator';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

interface Props {
  activeLab?: SimulationKind;
}

export const InteractiveMarketLabs: React.FC<Props> = ({ activeLab = 'financial_flow' }) => {
  const [selectedTab, setSelectedTab] = useState<
    'financial_flow' | 'tvm_compounding' | 'real_estate_analyzer' | 'bond_duration' | 'options_payoff'
  >(activeLab === 'python_quant' ? 'financial_flow' : activeLab);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {[
            { id: 'financial_flow', label: 'Macro Capital Flow' },
            { id: 'tvm_compounding', label: 'TVM & Purchasing Power' },
            { id: 'real_estate_analyzer', label: 'Real Estate & Kenya Yields' },
            { id: 'bond_duration', label: 'Bond Yield & Duration' },
            { id: 'options_payoff', label: 'Options Payoff & Hedging' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedTab === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {selectedTab === 'financial_flow' && <FinancialFlowSimulator />}
      {selectedTab === 'tvm_compounding' && <TVMSimulator />}
      {selectedTab === 'real_estate_analyzer' && <RealEstateAnalyzer />}
      {selectedTab === 'bond_duration' && <BondDurationLab />}
      {selectedTab === 'options_payoff' && <OptionsPayoffLab />}
    </div>
  );
};

/* 1. TVM & Inflation Purchasing Power Simulator */
const TVMSimulator: React.FC = () => {
  const [currency, setCurrency] = useState<'KES' | 'USD'>('KES');
  const [principal, setPrincipal] = useState(500000);
  const [monthlyContrib, setMonthlyContrib] = useState(25000);
  const [nominalReturn, setNominalReturn] = useState(12.5);
  const [inflationRate, setInflationRate] = useState(6.5);
  const [years, setYears] = useState(20);

  const series = useMemo(() => {
    const pts: { year: number; nominal: number; real: number; contributed: number }[] = [];
    let nom = principal;
    let contrib = principal;
    const rMonthly = nominalReturn / 100 / 12;
    for (let y = 0; y <= years; y++) {
      const real = nom / Math.pow(1 + inflationRate / 100, y);
      pts.push({ year: y, nominal: nom, real, contributed: contrib });
      for (let m = 0; m < 12; m++) {
        nom = nom * (1 + rMonthly) + monthlyContrib;
        contrib += monthlyContrib;
      }
    }
    return pts;
  }, [principal, monthlyContrib, nominalReturn, inflationRate, years]);

  const finalPoint = series[series.length - 1];
  const maxVal = Math.max(1, finalPoint.nominal);
  const exactRealRate = ((1 + nominalReturn / 100) / (1 + inflationRate / 100) - 1) * 100;

  const fmt = (val: number) =>
    currency === 'KES'
      ? `KES ${Math.round(val).toLocaleString()}`
      : `$${Math.round(val).toLocaleString()}`;

  const nominalPath = series
    .map((p, idx) => {
      const x = 40 + (idx / Math.max(1, years)) * 540;
      const y = 240 - (p.nominal / maxVal) * 200;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  const realPath = series
    .map((p, idx) => {
      const x = 40 + (idx / Math.max(1, years)) * 540;
      const y = 240 - (p.real / maxVal) * 200;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-slate-50/70">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Time Value of Money &amp; Purchasing Power Simulator</h3>
          <p className="text-xs text-slate-600 mt-0.5">Compare nominal compounding against inflation-adjusted real wealth.</p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {(['KES', 'USD'] as const).map((c) => (
            <button
              key={c}
              onClick={() => {
                setCurrency(c);
                if (c === 'USD' && principal > 100000) {
                  setPrincipal(10000);
                  setMonthlyContrib(500);
                } else if (c === 'KES' && principal < 50000) {
                  setPrincipal(500000);
                  setMonthlyContrib(25000);
                }
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                currency === c ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 border-b lg:border-b-0 lg:border-r border-slate-200 bg-[#FAFBFD]">
          <svg viewBox="0 0 620 275" className="w-full h-auto bg-white border border-slate-200 rounded-lg p-2">
            <line x1="40" y1="240" x2="585" y2="240" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="40" y1="30" x2="40" y2="240" stroke="#CBD5E1" strokeWidth="1" />
            <path d={nominalPath} fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
            <path d={realPath} fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="6 4" />
            <text x="50" y="26" fontSize="11" fill="#1D4ED8" fontWeight="600">
              — Nominal Balance
            </text>
            <text x="195" y="26" fontSize="11" fill="#059669" fontWeight="600">
              -- Real Purchasing Power (Today&apos;s Money)
            </text>
            <text x="40" y="260" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono">
              Year 0
            </text>
            <text x="550" y="260" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono">
              Year {years}
            </text>
          </svg>

          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="p-3 bg-white border border-slate-200 rounded-lg">
              <div className="text-xs text-slate-500">Final Nominal Value</div>
              <div className="text-sm font-mono font-semibold text-blue-700 tabular-nums mt-1">{fmt(finalPoint.nominal)}</div>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg">
              <div className="text-xs text-slate-500">Final Real Value</div>
              <div className="text-sm font-mono font-semibold text-emerald-700 tabular-nums mt-1">{fmt(finalPoint.real)}</div>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg">
              <div className="text-xs text-slate-500">Exact Real Annual Return</div>
              <div className="text-sm font-mono font-semibold text-slate-900 tabular-nums mt-1">
                {exactRealRate >= 0 ? '+' : ''}
                {exactRealRate.toFixed(2)}%
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="tvm-principal" className="font-medium text-slate-700">Initial Capital</label>
              <span className="font-mono font-semibold tabular-nums">{fmt(principal)}</span>
            </div>
            <input
              id="tvm-principal"
              type="range"
              min={currency === 'KES' ? 50000 : 1000}
              max={currency === 'KES' ? 5000000 : 200000}
              step={currency === 'KES' ? 50000 : 1000}
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="tvm-contrib" className="font-medium text-slate-700">Monthly Contribution</label>
              <span className="font-mono font-semibold tabular-nums">{fmt(monthlyContrib)}/mo</span>
            </div>
            <input
              id="tvm-contrib"
              type="range"
              min={0}
              max={currency === 'KES' ? 200000 : 5000}
              step={currency === 'KES' ? 5000 : 100}
              value={monthlyContrib}
              onChange={(e) => setMonthlyContrib(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="tvm-nom" className="font-medium text-slate-700">Annual Nominal Return</label>
              <span className="font-mono font-semibold tabular-nums">{nominalReturn.toFixed(1)}%</span>
            </div>
            <input
              id="tvm-nom"
              type="range"
              min={2}
              max={24}
              step={0.5}
              value={nominalReturn}
              onChange={(e) => setNominalReturn(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="tvm-inf" className="font-medium text-slate-700">Annual Inflation</label>
              <span className="font-mono font-semibold tabular-nums">{inflationRate.toFixed(1)}%</span>
            </div>
            <input
              id="tvm-inf"
              type="range"
              min={0}
              max={18}
              step={0.5}
              value={inflationRate}
              onChange={(e) => setInflationRate(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="tvm-yrs" className="font-medium text-slate-700">Investment Horizon</label>
              <span className="font-mono font-semibold tabular-nums">{years} Years</span>
            </div>
            <input
              id="tvm-yrs"
              type="range"
              min={5}
              max={40}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* 2. Real Estate & Kenyan Property Analyzer */
const RealEstateAnalyzer: React.FC = () => {
  const [price, setPrice] = useState(12500000);
  const [downPct, setDownPct] = useState(25);
  const [mortgageRate, setMortgageRate] = useState(13.5);
  const [termYears] = useState(15);
  const [monthlyRent, setMonthlyRent] = useState(95000);
  const [vacancyPct, setVacancyPct] = useState(8);
  const [opexPct, setOpexPct] = useState(22);
  const [urbanStampDuty, setUrbanStampDuty] = useState(true);

  const metrics = useMemo(() => {
    const stampDuty = price * (urbanStampDuty ? 0.04 : 0.02);
    const legalFees = price * 0.015;
    const downPayment = price * (downPct / 100);
    const totalCashRequired = downPayment + stampDuty + legalFees;
    const loanPrincipal = price - downPayment;

    const r = mortgageRate / 100 / 12;
    const n = termYears * 12;
    const monthlyMortgage =
      loanPrincipal > 0 && r > 0 ? (loanPrincipal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : 0;

    const grossAnnualRent = monthlyRent * 12;
    const effectiveGrossIncome = grossAnnualRent * (1 - vacancyPct / 100);
    const annualOpex = effectiveGrossIncome * (opexPct / 100);
    const noi = effectiveGrossIncome - annualOpex;
    const annualDebtService = monthlyMortgage * 12;
    const annualCashFlow = noi - annualDebtService;

    const grossYield = (grossAnnualRent / price) * 100;
    const capRate = (noi / price) * 100;
    const cashOnCash = (annualCashFlow / totalCashRequired) * 100;
    const dscr = annualDebtService > 0 ? noi / annualDebtService : 99;

    const attractive = capRate >= 6.5 && dscr >= 1.15 && cashOnCash > 0;

    return {
      stampDuty,
      legalFees,
      totalCashRequired,
      monthlyMortgage,
      noi,
      annualCashFlow,
      grossYield,
      capRate,
      cashOnCash,
      dscr,
      attractive,
    };
  }, [price, downPct, mortgageRate, termYears, monthlyRent, vacancyPct, opexPct, urbanStampDuty]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-slate-50/70">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Real Estate &amp; Kenyan Property Underwriting Lab</h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Assess Gross Yield, NOI, Cap Rate, DSCR, Mortgage Amortization, and Kenyan Stamp Duty (4% Urban / 2% Rural).
          </p>
        </div>
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded border text-xs font-medium ${
            metrics.attractive ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-amber-700 bg-amber-50 border-amber-200'
          }`}
        >
          {metrics.attractive ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
          <span>{metrics.attractive ? 'FINANCIALLY VIABLE DEAL' : 'NEGATIVE LEVERAGE / STRESS'}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-6 border-b lg:border-b-0 lg:border-r border-slate-200 space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="re-price" className="font-medium text-slate-700">Acquisition Price</label>
              <span className="font-mono font-semibold tabular-nums">KES {price.toLocaleString()}</span>
            </div>
            <input id="re-price" type="range" min={3000000} max={60000000} step={500000} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="re-rent" className="font-medium text-slate-700">Gross Monthly Rent</label>
              <span className="font-mono font-semibold tabular-nums">KES {monthlyRent.toLocaleString()}/mo</span>
            </div>
            <input id="re-rent" type="range" min={20000} max={450000} step={5000} value={monthlyRent} onChange={(e) => setMonthlyRent(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="re-down" className="font-medium text-slate-700">Down Payment</label>
                <span className="font-mono font-semibold tabular-nums">{downPct}%</span>
              </div>
              <input id="re-down" type="range" min={10} max={100} step={5} value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="re-rate" className="font-medium text-slate-700">Mortgage Rate</label>
                <span className="font-mono font-semibold tabular-nums">{mortgageRate.toFixed(1)}%</span>
              </div>
              <input id="re-rate" type="range" min={5} max={20} step={0.5} value={mortgageRate} onChange={(e) => setMortgageRate(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="re-vac" className="font-medium text-slate-700">Vacancy Allowance</label>
                <span className="font-mono font-semibold tabular-nums">{vacancyPct}%</span>
              </div>
              <input id="re-vac" type="range" min={0} max={25} step={1} value={vacancyPct} onChange={(e) => setVacancyPct(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="re-opex" className="font-medium text-slate-700">OpEx Ratio (% EGI)</label>
                <span className="font-mono font-semibold tabular-nums">{opexPct}%</span>
              </div>
              <input id="re-opex" type="range" min={10} max={45} step={1} value={opexPct} onChange={(e) => setOpexPct(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="text-xs font-medium text-slate-700">Kenyan Stamp Duty Zone</span>
            <div className="flex gap-1 p-1 bg-slate-100 rounded-lg">
              <button onClick={() => setUrbanStampDuty(true)} className={`px-2.5 py-1 text-xs rounded cursor-pointer ${urbanStampDuty ? 'bg-white shadow-sm font-medium' : 'text-slate-600'}`}>
                Urban (4%)
              </button>
              <button onClick={() => setUrbanStampDuty(false)} className={`px-2.5 py-1 text-xs rounded cursor-pointer ${!urbanStampDuty ? 'bg-white shadow-sm font-medium' : 'text-slate-600'}`}>
                Rural / Ag (2%)
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 p-6 bg-[#FAFBFD] space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 bg-white border border-slate-200 rounded-lg">
              <div className="text-xs text-slate-500">Gross Rental Yield</div>
              <div className="text-xl font-mono font-semibold text-slate-900 tabular-nums mt-0.5">{metrics.grossYield.toFixed(2)}%</div>
            </div>
            <div className="p-3.5 bg-white border border-slate-200 rounded-lg">
              <div className="text-xs text-slate-500">Net Cap Rate (NOI / Price)</div>
              <div className="text-xl font-mono font-semibold text-blue-700 tabular-nums mt-0.5">{metrics.capRate.toFixed(2)}%</div>
            </div>
            <div className="p-3.5 bg-white border border-slate-200 rounded-lg">
              <div className="text-xs text-slate-500">Cash-on-Cash Return</div>
              <div className={`text-xl font-mono font-semibold tabular-nums mt-0.5 ${metrics.cashOnCash >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                {metrics.cashOnCash.toFixed(2)}%
              </div>
            </div>
            <div className="p-3.5 bg-white border border-slate-200 rounded-lg">
              <div className="text-xs text-slate-500">DSCR (Bank Threshold ≥ 1.20x)</div>
              <div className="text-xl font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                {metrics.dscr > 50 ? 'Debt-Free' : `${metrics.dscr.toFixed(2)}x`}
              </div>
            </div>
          </div>

          <div className="p-4 bg-white border border-slate-200 rounded-lg text-xs space-y-1.5 font-mono">
            <div className="flex justify-between"><span className="text-slate-500">Total Cash Upfront (Down + Stamp Duty + Legal):</span><span className="font-semibold tabular-nums">KES {Math.round(metrics.totalCashRequired).toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Annual Net Operating Income (NOI):</span><span className="font-semibold tabular-nums">KES {Math.round(metrics.noi).toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Monthly Mortgage Payment ({termYears}y):</span><span className="font-semibold tabular-nums">KES {Math.round(metrics.monthlyMortgage).toLocaleString()}</span></div>
            <div className="flex justify-between border-t border-slate-100 pt-1.5"><span className="text-slate-700 font-sans font-medium">Annual Pre-Tax Cash Flow:</span><span className="font-semibold tabular-nums">KES {Math.round(metrics.annualCashFlow).toLocaleString()}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 3. Bond Yield, Inverse Pricing & Duration Lab */
const BondDurationLab: React.FC = () => {
  const [faceValue] = useState(1000);
  const [couponRate, setCouponRate] = useState(12.0);
  const [marketYield, setMarketYield] = useState(12.0);
  const [maturity, setMaturity] = useState(10);

  const calc = useMemo(() => {
    const c = faceValue * (couponRate / 100);
    const y = marketYield / 100;
    let pv = 0;
    let weightedSum = 0;
    for (let t = 1; t <= maturity; t++) {
      const cf = t === maturity ? c + faceValue : c;
      const pvCf = cf / Math.pow(1 + y, t);
      pv += pvCf;
      weightedSum += t * pvCf;
    }
    const macaulayDuration = weightedSum / pv;
    const modifiedDuration = macaulayDuration / (1 + y);
    const priceAtMinus100 = (() => {
      const yLow = Math.max(0.005, y - 0.01);
      let p = 0;
      for (let t = 1; t <= maturity; t++) {
        const cf = t === maturity ? c + faceValue : c;
        p += cf / Math.pow(1 + yLow, t);
      }
      return p;
    })();
    return { price: pv, macaulayDuration, modifiedDuration, priceAtMinus100 };
  }, [faceValue, couponRate, marketYield, maturity]);

  const points = useMemo(() => {
    const arr: { y: number; p: number }[] = [];
    const c = faceValue * (couponRate / 100);
    for (let yr = 2; yr <= 22; yr += 1) {
      let pv = 0;
      for (let t = 1; t <= maturity; t++) {
        const cf = t === maturity ? c + faceValue : c;
        pv += cf / Math.pow(1 + yr / 100, t);
      }
      arr.push({ y: yr, p: pv });
    }
    return arr;
  }, [faceValue, couponRate, maturity]);

  const maxP = Math.max(...points.map((p) => p.p), 1400);
  const pathStr = points
    .map((pt, idx) => {
      const x = 40 + ((pt.y - 2) / 20) * 520;
      const y = 210 - (pt.p / maxP) * 170;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/70">
        <h3 className="text-lg font-semibold text-slate-900">Bond Price-Yield Convexity &amp; Modified Duration Lab</h3>
        <p className="text-xs text-slate-600 mt-0.5">
          Observe why bond prices move inversely to market yields and why longer maturities carry greater duration risk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 border-b lg:border-b-0 lg:border-r border-slate-200 bg-[#FAFBFD]">
          <svg viewBox="0 0 600 245" className="w-full h-auto bg-white border border-slate-200 rounded-lg p-2">
            <line x1="40" y1="210" x2="565" y2="210" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="40" y1="25" x2="40" y2="210" stroke="#CBD5E1" strokeWidth="1" />
            <path d={pathStr} fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
            <circle
              cx={40 + ((marketYield - 2) / 20) * 520}
              cy={210 - (calc.price / maxP) * 170}
              r="6"
              fill="#059669"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <text x="50" y="24" fontSize="11" fill="#0F172A" fontWeight="600">
              Convex Price-Yield Curve (Par = 1,000)
            </text>
            <text x="40" y="230" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono">
              Yield: 2%
            </text>
            <text x="515" y="230" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono">
              Yield: 22%
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 p-6 space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="b-coupon" className="font-medium text-slate-700">Annual Coupon Rate (e.g. Kenya FXD)</label>
              <span className="font-mono font-semibold tabular-nums">{couponRate.toFixed(1)}%</span>
            </div>
            <input id="b-coupon" type="range" min={2} max={18} step={0.5} value={couponRate} onChange={(e) => setCouponRate(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="b-yield" className="font-medium text-slate-700">Market Yield to Maturity (YTM)</label>
              <span className="font-mono font-semibold tabular-nums">{marketYield.toFixed(1)}%</span>
            </div>
            <input id="b-yield" type="range" min={2} max={22} step={0.5} value={marketYield} onChange={(e) => setMarketYield(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="b-mat" className="font-medium text-slate-700">Years to Maturity</label>
              <span className="font-mono font-semibold tabular-nums">{maturity} Years</span>
            </div>
            <input id="b-mat" type="range" min={1} max={30} step={1} value={maturity} onChange={(e) => setMaturity(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div className="text-xs text-slate-500">Clean Bond Price</div>
              <div className="text-lg font-mono font-semibold text-slate-900 tabular-nums">${calc.price.toFixed(2)}</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div className="text-xs text-slate-500">Modified Duration</div>
              <div className="text-lg font-mono font-semibold text-blue-700 tabular-nums">{calc.modifiedDuration.toFixed(2)} yrs</div>
            </div>
          </div>
          <p className="text-xs text-slate-600">
            If yields fall by 1.00%, bond price rises to <span className="font-mono font-semibold">${calc.priceAtMinus100.toFixed(2)}</span> (+
            {(((calc.priceAtMinus100 - calc.price) / calc.price) * 100).toFixed(2)}%).
          </p>
        </div>
      </div>
    </div>
  );
};

/* 4. Options Payoff & Educational Hedging Lab */
const OptionsPayoffLab: React.FC = () => {
  const [optionType, setOptionType] = useState<'call' | 'put'>('put');
  const [strike, setStrike] = useState(100);
  const [premium, setPremium] = useState(6);
  const [spot, setSpot] = useState(100);

  const expiryPayoff = optionType === 'call' ? Math.max(0, spot - strike) - premium : Math.max(0, strike - spot) - premium;
  const breakEven = optionType === 'call' ? strike + premium : strike - premium;

  const payoffPath = useMemo(() => {
    const pts: string[] = [];
    for (let s = 60; s <= 140; s += 2) {
      const p = optionType === 'call' ? Math.max(0, s - strike) - premium : Math.max(0, strike - s) - premium;
      const x = 40 + ((s - 60) / 80) * 520;
      const y = 135 - p * 2.2;
      pts.push(`${s === 60 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [optionType, strike, premium]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-slate-50/70">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Options Payoff &amp; Portfolio Hedging Simulation</h3>
          <p className="text-xs text-slate-600 mt-0.5">Visualize asymmetric option payoffs at expiration without live leverage exposure.</p>
        </div>
        <div className="flex gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button onClick={() => setOptionType('call')} className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${optionType === 'call' ? 'bg-white shadow-sm' : 'text-slate-600'}`}>
            Long Call (Upside Right)
          </button>
          <button onClick={() => setOptionType('put')} className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${optionType === 'put' ? 'bg-white shadow-sm' : 'text-slate-600'}`}>
            Long Put (Protective Hedge)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 border-b lg:border-b-0 lg:border-r border-slate-200 bg-[#FAFBFD]">
          <svg viewBox="0 0 600 245" className="w-full h-auto bg-white border border-slate-200 rounded-lg p-2">
            <line x1="40" y1="135" x2="565" y2="135" stroke="#94A3B8" strokeWidth="1" strokeDasharray="4 4" />
            <path d={payoffPath} fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
            <circle
              cx={40 + ((spot - 60) / 80) * 520}
              cy={135 - expiryPayoff * 2.2}
              r="6"
              fill={expiryPayoff >= 0 ? '#059669' : '#DC2626'}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <text x="48" y="24" fontSize="11" fill="#0F172A" fontWeight="600">
              Expiration Net P&amp;L Diagram (Zero Line Dashed)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 p-6 space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="opt-spot" className="font-medium text-slate-700">Underlying Price at Expiry</label>
              <span className="font-mono font-semibold tabular-nums">${spot}</span>
            </div>
            <input id="opt-spot" type="range" min={60} max={140} step={1} value={spot} onChange={(e) => setSpot(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="opt-strike" className="font-medium text-slate-700">Strike Price (K)</label>
              <span className="font-mono font-semibold tabular-nums">${strike}</span>
            </div>
            <input id="opt-strike" type="range" min={75} max={125} step={1} value={strike} onChange={(e) => setStrike(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="opt-prem" className="font-medium text-slate-700">Option Premium Paid</label>
              <span className="font-mono font-semibold tabular-nums">${premium}</span>
            </div>
            <input id="opt-prem" type="range" min={1} max={18} step={0.5} value={premium} onChange={(e) => setPremium(Number(e.target.value))} className="w-full accent-blue-700 cursor-pointer" />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div className="text-xs text-slate-500">Net Payoff at Expiry</div>
              <div className={`text-lg font-mono font-semibold tabular-nums ${expiryPayoff >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                {expiryPayoff >= 0 ? '+' : ''}${expiryPayoff.toFixed(2)}
              </div>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div className="text-xs text-slate-500">Break-Even Price</div>
              <div className="text-lg font-mono font-semibold text-slate-900 tabular-nums">${breakEven.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
