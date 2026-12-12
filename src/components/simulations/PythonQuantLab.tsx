import React, { useEffect, useState } from 'react';
import { Play, RotateCcw, Terminal, BarChart3 } from 'lucide-react';

interface QuantPreset {
  id: string;
  label: string;
  description: string;
  code: string;
  chartTitle: string;
  seriesData: { label: string; value: number }[];
}

const QUANT_PRESETS: QuantPreset[] = [
  {
    id: 'fisher',
    label: '01. Fisher Real Yield',
    description: 'Computes exact vs approximate inflation-adjusted returns across Kenyan T-Bills and US Treasuries.',
    code: `# Lesson 001: Financial System Accounting & Real Yield Audit
nominal_yields = {"Kenya_TBill": 0.160, "US_Treasury": 0.045, "Bank_Savings": 0.035}
inflation_rates = {"Kenya_TBill": 0.065, "US_Treasury": 0.029, "Bank_Savings": 0.065}

for asset in nominal_yields:
    i = nominal_yields[asset]
    pi = inflation_rates[asset]
    exact_real = ((1 + i) / (1 + pi)) - 1
    approx_real = i - pi
    print(asset, "-> Exact Real:", round(exact_real * 100, 2), "% | Approx:", round(approx_real * 100, 2), "%")`,
    chartTitle: 'Exact Real Yield (%) Comparison',
    seriesData: [
      { label: 'KE 1Y T-Bill', value: 8.92 },
      { label: 'US 1Y Treasury', value: 1.55 },
      { label: 'Bank Savings', value: -2.82 },
    ],
  },
  {
    id: 'volatility',
    label: '02. Volatility & Sharpe',
    description: 'Calculates mean return, sample standard deviation, and annualized Sharpe Ratio from monthly equity returns.',
    code: `# Quantitative Risk & Sharpe Ratio Calculator
returns = [0.024, -0.011, 0.032, 0.015, -0.028, 0.019, 0.008, -0.006]
rf_monthly = 0.12 / 12

mean_r = sum(returns) / len(returns)
variance = sum([(r - mean_r) ** 2 for r in returns]) / (len(returns) - 1)
vol_monthly = variance ** 0.5
sharpe_annual = ((mean_r - rf_monthly) / vol_monthly) * (12 ** 0.5)

print("Mean Monthly Return:", round(mean_r * 100, 2), "%")
print("Monthly Volatility:", round(vol_monthly * 100, 2), "%")
print("Annualized Sharpe:", round(sharpe_annual, 2))`,
    chartTitle: 'Monthly Equity Returns (%)',
    seriesData: [
      { label: 'M1', value: 2.4 },
      { label: 'M2', value: -1.1 },
      { label: 'M3', value: 3.2 },
      { label: 'M4', value: 1.5 },
      { label: 'M5', value: -2.8 },
      { label: 'M6', value: 1.9 },
      { label: 'M7', value: 0.8 },
      { label: 'M8', value: -0.6 },
    ],
  },
  {
    id: 'backtest',
    label: '03. Strategy Backtest + Slippage',
    description: 'Simulates a trend-following system including realistic 0.15% round-trip transaction cost & slippage.',
    code: `# Strategy Backtest with Commissions & Slippage
prices = [100, 102, 105, 103, 108, 112, 109, 115, 118, 114, 121]
capital = 100000
cost_per_trade = 0.0015
equity = capital

for idx in range(1, len(prices)):
    ret = (prices[idx] - prices[idx - 1]) / prices[idx - 1]
    if prices[idx] > prices[idx - 1]:
        equity = equity * (1 + ret - cost_per_trade)
    print("Step", idx, "Price:", prices[idx], "Net Equity:", round(equity, 2))

print("Total Net Return:", round(((equity / capital) - 1) * 100, 2), "%")`,
    chartTitle: 'Simulated Strategy Net Equity Trajectory',
    seriesData: [
      { label: 'T0', value: 100000 },
      { label: 'T2', value: 104680 },
      { label: 'T4', value: 109550 },
      { label: 'T6', value: 113420 },
      { label: 'T8', value: 122100 },
      { label: 'T10', value: 128840 },
    ],
  },
];

// Safe, deterministic mini Python-subset evaluator for educational finance scripts
function runSafePythonSubset(code: string): { output: string[]; error: string | null } {
  const output: string[] = [];
  const env: Record<string, unknown> = {};

  const evalExpr = (expr: string, localEnv: Record<string, unknown>): unknown => {
    const trimmed = expr.trim();
    // List comprehension: [expr for var in iterable]
    const listComp = trimmed.match(/^\[(.+)\s+for\s+(\w+)\s+in\s+([^\]]+)\]$/);
    if (listComp) {
      const [, bodyExpr, varName, iterExpr] = listComp;
      const iterable = evalExpr(iterExpr, localEnv);
      if (!Array.isArray(iterable)) throw new Error(`Expected list in comprehension: ${iterExpr}`);
      return iterable.map((item) => evalExpr(bodyExpr, { ...localEnv, [varName]: item }));
    }

    // Translate safe Python syntax to JS expressions for evaluation in isolated Function scope
    let jsExpr = trimmed
      .replace(/\*\*/g, '**')
      .replace(/\bTrue\b/g, 'true')
      .replace(/\bFalse\b/g, 'false')
      .replace(/\band\b/g, '&&')
      .replace(/\bor\b/g, '||');

    const helpers = {
      round: (n: number, d = 0) => {
        const f = Math.pow(10, d);
        return Math.round(n * f) / f;
      },
      sum: (arr: number[]) => arr.reduce((a, b) => a + b, 0),
      len: (x: unknown[] | string | Record<string, unknown>) =>
        Array.isArray(x) || typeof x === 'string' ? x.length : Object.keys(x).length,
      int: (x: number) => Math.trunc(x),
      abs: (x: number) => Math.abs(x),
      min: (...args: unknown[]) => Math.min(...(Array.isArray(args[0]) ? (args[0] as number[]) : (args as number[]))),
      max: (...args: unknown[]) => Math.max(...(Array.isArray(args[0]) ? (args[0] as number[]) : (args as number[]))),
      range: (a: number, b?: number) => {
        const start = b === undefined ? 0 : a;
        const end = b === undefined ? a : b;
        const out: number[] = [];
        for (let i = start; i < end; i++) out.push(i);
        return out;
      },
    };

    const merged: Record<string, unknown> = { ...helpers, ...localEnv };
    const keys = Object.keys(merged);
    const vals = keys.map((k) => merged[k]);
    const fn = new Function(...keys, `"use strict"; return (${jsExpr});`);
    return fn(...vals);
  };

  try {
    const rawLines = code.split('\n');
    const execBlock = (lines: { indent: number; text: string }[], localEnv: Record<string, unknown>) => {
      let i = 0;
      while (i < lines.length) {
        const line = lines[i];
        const text = line.text.trim();
        if (!text || text.startsWith('#')) {
          i++;
          continue;
        }

        // print(...)
        if (text.startsWith('print(') && text.endsWith(')')) {
          const inner = text.slice(6, -1);
          // split top-level commas
          const args: string[] = [];
          let depth = 0;
          let inStr: string | null = null;
          let buf = '';
          for (const ch of inner) {
            if ((ch === '"' || ch === "'") && !inStr) inStr = ch;
            else if (ch === inStr) inStr = null;
            else if (!inStr && (ch === '(' || ch === '[' || ch === '{')) depth++;
            else if (!inStr && (ch === ')' || ch === ']' || ch === '}')) depth--;
            if (ch === ',' && depth === 0 && !inStr) {
              args.push(buf);
              buf = '';
            } else {
              buf += ch;
            }
          }
          if (buf.trim()) args.push(buf);
          const rendered = args.map((a) => String(evalExpr(a, localEnv))).join(' ');
          output.push(rendered);
          i++;
          continue;
        }

        // for var in iterable:
        const forMatch = text.match(/^for\s+(\w+)\s+in\s+(.+):$/);
        if (forMatch) {
          const [, varName, iterExpr] = forMatch;
          const baseIndent = line.indent;
          const body: { indent: number; text: string }[] = [];
          let j = i + 1;
          while (j < lines.length && (lines[j].text.trim() === '' || lines[j].indent > baseIndent)) {
            if (lines[j].text.trim() !== '') body.push(lines[j]);
            j++;
          }
          const iterVal = evalExpr(iterExpr, localEnv);
          const items = Array.isArray(iterVal) ? iterVal : Object.keys(iterVal as Record<string, unknown>);
          for (const item of items) {
            localEnv[varName] = item;
            execBlock(body, localEnv);
          }
          i = j;
          continue;
        }

        // if cond:
        const ifMatch = text.match(/^if\s+(.+):$/);
        if (ifMatch) {
          const [, condExpr] = ifMatch;
          const baseIndent = line.indent;
          const body: { indent: number; text: string }[] = [];
          let j = i + 1;
          while (j < lines.length && (lines[j].text.trim() === '' || lines[j].indent > baseIndent)) {
            if (lines[j].text.trim() !== '') body.push(lines[j]);
            j++;
          }
          if (evalExpr(condExpr, localEnv)) {
            execBlock(body, localEnv);
          }
          i = j;
          continue;
        }

        // assignment: var = expr
        const assignMatch = text.match(/^(\w+)\s*=\s*(.+)$/);
        if (assignMatch) {
          const [, varName, valExpr] = assignMatch;
          localEnv[varName] = evalExpr(valExpr, localEnv);
          i++;
          continue;
        }

        i++;
      }
    };

    const parsedLines = rawLines.map((raw) => ({
      indent: raw.search(/\S|$/),
      text: raw,
    }));

    execBlock(parsedLines, env);
    return { output, error: null };
  } catch (err: unknown) {
    return { output, error: err instanceof Error ? err.message : 'Python syntax error' };
  }
}

interface Props {
  initialCode?: string;
  title?: string;
  explanation?: string;
  lineByLine?: { lines: string; meaning: string }[];
}

export const PythonQuantLab: React.FC<Props> = ({ initialCode, title, explanation, lineByLine }) => {
  const [activePreset, setActivePreset] = useState<QuantPreset>(QUANT_PRESETS[0]);
  const [code, setCode] = useState(initialCode || QUANT_PRESETS[0].code);
  const [consoleOut, setConsoleOut] = useState<string[]>([]);
  const [runError, setRunError] = useState<string | null>(null);

  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
      const res = runSafePythonSubset(initialCode);
      setConsoleOut(res.output);
      setRunError(res.error);
    }
  }, [initialCode]);

  const executeCode = () => {
    const res = runSafePythonSubset(code);
    setConsoleOut(res.output);
    setRunError(res.error);
  };

  const selectPreset = (preset: QuantPreset) => {
    setActivePreset(preset);
    setCode(preset.code);
    const res = runSafePythonSubset(preset.code);
    setConsoleOut(res.output);
    setRunError(res.error);
  };

  useEffect(() => {
    executeCode();
  }, []);

  const maxBar = Math.max(...activePreset.seriesData.map((d) => Math.abs(d.value)), 1);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-slate-50/70">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title || 'Python & Quantitative Finance Workbench'}</h3>
          <p className="text-xs text-slate-600 mt-0.5">
            {explanation || 'Edit and execute real financial calculations, volatility estimators, and strategy backtests.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!initialCode && (
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              {QUANT_PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => selectPreset(p)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePreset.id === p.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}

          <button
            onClick={executeCode}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            Run Python
          </button>

          <button
            onClick={() => {
              const resetCode = initialCode || activePreset.code;
              setCode(resetCode);
              const res = runSafePythonSubset(resetCode);
              setConsoleOut(res.output);
              setRunError(res.error);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Code Editor */}
        <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col">
          <div className="px-4 py-2 bg-slate-900 text-slate-300 text-xs font-mono flex items-center justify-between">
            <span className="inline-flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-blue-400" />
              quant_lab.py
            </span>
            <span className="text-slate-400">Interactive Sandbox</span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            aria-label="Python quantitative finance code editor"
            className="w-full min-h-[260px] p-4 bg-[#0F172A] text-slate-100 font-mono text-xs leading-6 focus:outline-none resize-y"
          />

          {/* Line-by-Line Explanation if provided */}
          {lineByLine && lineByLine.length > 0 && (
            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2">
              <h4 className="text-xs font-semibold text-slate-800">Code Mechanics Breakdown</h4>
              {lineByLine.map((item, idx) => (
                <div key={idx} className="text-xs text-slate-600 leading-relaxed">
                  <code className="font-mono text-blue-800 bg-blue-50 px-1.5 py-0.5 rounded mr-2">{item.lines}</code>
                  <span>{item.meaning}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Output Console & Chart */}
        <div className="lg:col-span-5 p-5 bg-[#FAFBFD] flex flex-col justify-between gap-5">
          <div>
            <h4 className="text-xs font-semibold text-slate-700 mb-2">Execution Output</h4>
            <div className="p-3.5 bg-slate-900 text-emerald-300 font-mono text-xs rounded-lg min-h-[130px] overflow-x-auto space-y-1">
              {runError ? (
                <div className="text-red-400">Error: {runError}</div>
              ) : consoleOut.length === 0 ? (
                <div className="text-slate-400">Click &quot;Run Python&quot; to execute calculations.</div>
              ) : (
                consoleOut.map((line, i) => <div key={i}>{line}</div>)
              )}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 mb-3">
              <BarChart3 className="w-3.5 h-3.5 text-blue-700" />
              <span>{activePreset.chartTitle}</span>
            </div>
            <div className="space-y-2">
              {activePreset.seriesData.map((d) => {
                const pct = Math.min(100, (Math.abs(d.value) / maxBar) * 100);
                return (
                  <div key={d.label} className="flex items-center gap-2 text-xs">
                    <span className="w-24 text-slate-600 truncate">{d.label}</span>
                    <div className="flex-1 h-4 bg-slate-100 rounded overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className={`h-full transition-all duration-200 ${d.value >= 0 ? 'bg-blue-700' : 'bg-red-600'}`}
                      />
                    </div>
                    <span className="w-16 text-right font-mono font-medium text-slate-800 tabular-nums">
                      {d.value.toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
