import { ALL_DAYS, MODULES } from './curriculumCatalog';
import { FLAGSHIP_LESSONS } from './flagshipLessons';
import { FullLessonContent } from '../types/curriculum';

export function getInitialLessonForDay(dayNumber: number): FullLessonContent {
  if (FLAGSHIP_LESSONS[dayNumber]) {
    return FLAGSHIP_LESSONS[dayNumber];
  }

  const summary = ALL_DAYS.find((d) => d.day === dayNumber) || ALL_DAYS[0];
  const mod = MODULES.find((m) => m.id === summary.moduleId) || MODULES[0];

  return {
    day: summary.day,
    lessonCode: summary.lessonCode,
    moduleId: summary.moduleId,
    title: summary.title,
    subtitle: `${mod.title} — ${mod.summary}`,
    estimatedHours: 6.0,
    recommendedSim: summary.recommendedSim,
    schedule: [
      {
        phase: 'Theoretical Learning',
        durationHours: 1.5,
        objective: `Master the structural mechanisms and terminology underlying ${summary.title}.`,
      },
      {
        phase: 'Mathematical Learning',
        durationHours: 1.0,
        objective: `Work through core quantitative identities and sensitivity formulas for ${mod.title}.`,
      },
      {
        phase: 'Practical Exercises',
        durationHours: 1.25,
        objective: `Test parameters in the linked interactive financial simulator and evaluate Kenyan vs global cases.`,
      },
      {
        phase: 'Financial Research',
        durationHours: 0.75,
        objective: `Examine primary institutional reports (CBK, CMA, NSE, Fed, SEC, or BIS).`,
      },
      {
        phase: 'Python & Quantitative Work',
        durationHours: 1.0,
        objective: `Execute and adapt quantitative Python models in the embedded Quant Lab.`,
      },
      {
        phase: 'Revision & Assessment',
        durationHours: 0.5,
        objective: `Complete mathematical, scenario, and critical-thinking mastery questions (>= 75% pass threshold).`,
      },
    ],
    glossary: [
      {
        term: summary.title,
        definition: `Core analytical unit within Module ${mod.id}: ${mod.title}.`,
        mechanism: `Connects capital allocation, pricing efficiency, and risk management across domestic (Kenya/NSE/CBK) and global financial markets.`,
      },
      {
        term: 'Risk-Adjusted Return',
        definition: 'Return evaluated relative to the volatility, liquidity constraints, and tail risk assumed to earn it.',
        mechanism: 'Prevents mistaking leverage-driven or uncompensated risk for genuine investment skill.',
      },
    ],
    theoreticalSections: [
      {
        heading: `1. Core Architecture of ${summary.title}`,
        body: [
          `In Module ${mod.id} (${mod.title}), ${summary.title} examines how capital, pricing signals, and institutional constraints interact in real markets. Rather than memorizing static definitions, focus on how incentives, balance sheets, and liquidity flows govern outcomes.`,
          `Click "Generate Full Professor Lecture" below to have the University Finance Professor synthesize a complete, equation-rich seminar tailored to Day ${summary.day}, including worked numerical examples, Kenyan and international comparative cases, and custom Python exercises.`,
        ],
        mechanismHighlight: `Module Focus: ${mod.summary}`,
      },
    ],
    workedExamples: [
      {
        title: `Quantitative Benchmark: Risk-Return & Cost of Capital Check`,
        formula: 'Excess Return = E[R_asset] - R_risk_free   |   Sharpe = (R_p - R_f) / σ_p',
        whyItWorks: 'Every risky investment across stocks, real estate, forex, or crypto must justify its volatility and illiquidity relative to sovereign Treasury bills.',
        inputs: [
          { label: 'Expected Asset Return', value: '18.0%' },
          { label: 'Risk-Free Sovereign Benchmark', value: '12.5%' },
          { label: 'Annualized Volatility (σ)', value: '14.0%' },
        ],
        steps: [
          'Compute excess return over risk-free rate: 18.0% - 12.5% = +5.5%.',
          'Divide by annualized standard deviation: 5.5% / 14.0% = 0.39 Sharpe Ratio.',
        ],
        result: 'Excess Return = +5.5% | Sharpe Ratio = 0.39',
      },
    ],
    comparativeCases: [
      {
        title: `${summary.title}: Kenya & Global Market Lens`,
        kenyaContext: `Evaluates regulatory structure (CBK / CMA / NSE / Land Registry), local cost of capital, and shilling liquidity dynamics.`,
        globalContext: `Compares against deep institutional benchmarks (Fed, ECB, NYSE, CME, BIS) to isolate structural differences in market depth and spreads.`,
        keyTakeaway: `Always adjust global textbook formulas for local inflation, tax withholding, currency risk, and market liquidity.`,
      },
    ],
    misconceptions: [
      {
        myth: `Surface-level price indicators or nominal yields guarantee future profitability in ${summary.title}.`,
        reality: `Financial markets price forward expectations under uncertainty; disciplined investors separate mathematical definitions, empirical tendencies, and unverified speculation.`,
        epistemicStatus: 'Established Principle',
      },
    ],
    practicalAssignment: {
      title: `Practical Lab — Day ${summary.day}: ${summary.title}`,
      context: `Use the linked Market Simulation and Python Quant Lab to model sensitivity under realistic transaction costs and macro shocks.`,
      deliverables: [
        `Document the primary risk drivers and cash-flow sensitivity for ${summary.title}.`,
        `Test at least two adverse scenarios (higher discount rate or lower liquidity) and record your findings.`,
      ],
    },
    researchBrief: {
      topic: `${summary.title} — Primary Institutional Data`,
      sourcesToConsult: [
        'Central Bank of Kenya Statistical Bulletins & Capital Markets Authority (CMA) Quarterly Soundness Reports',
        'Bank for International Settlements (BIS) & IMF Working Papers',
      ],
      guidingQuestions: [
        `How do institutional constraints shape pricing efficiency in ${summary.title}?`,
        `What macro indicators move this market most sharply?`,
      ],
    },
    pythonModule: {
      title: `Python Lab ${String(summary.day).padStart(3, '0')}: Quantitative Return & Risk Audit`,
      explanation: `Run this baseline return, volatility, and Sharpe analyzer in the Quant Lab, then customize the inputs for Day ${summary.day}.`,
      presetId: 'lesson_generic_quant',
      code: `# Day ${summary.day}: ${summary.title} — Quantitative Risk & Return Audit
returns = [0.024, -0.011, 0.032, 0.015, -0.028, 0.019, 0.008, -0.006]
rf_monthly = 0.12 / 12

mean_r = sum(returns) / len(returns)
variance = sum([(r - mean_r) ** 2 for r in returns]) / (len(returns) - 1)
vol_monthly = variance ** 0.5
sharpe_annual = ((mean_r - rf_monthly) / vol_monthly) * (12 ** 0.5)

print("Mean Monthly Return:", round(mean_r * 100, 2), "%")
print("Monthly Volatility:", round(vol_monthly * 100, 2), "%")
print("Annualized Sharpe Ratio:", round(sharpe_annual, 2))`,
      lineByLine: [
        { lines: 'variance = sum([(r - mean_r) ** 2 ...]) / (len(returns) - 1)', meaning: 'Computes sample variance using Bessel correction (n - 1).' },
        { lines: 'sharpe_annual = ((mean_r - rf_monthly) / vol_monthly) * (12 ** 0.5)', meaning: 'Annualizes monthly excess return per unit of risk using sqrt(12) time-scaling.' },
      ],
    },
    assessment: [
      {
        id: `d${summary.day}_q1`,
        type: 'math',
        prompt: `An asset connected to ${summary.title} generates an expected return of 19.5% with an annualized volatility of 16.0%, while the sovereign risk-free benchmark yields 13.0%. Compute the Sharpe Ratio and explain what it measures.`,
        expectedConcepts: ['0.41', 'excess return per unit of volatility'],
        modelAnswer: 'Excess return = 19.5% - 13.0% = 6.5%. Sharpe Ratio = 6.5% / 16.0% = 0.406 (approx 0.41), measuring excess return earned per unit of total volatility.',
        maxPoints: 35,
      },
      {
        id: `d${summary.day}_q2`,
        type: 'scenario',
        prompt: `Describe how an unexpected 250 basis point (+2.5%) central bank rate hike affects valuation, borrowing costs, and liquidity within ${summary.title}.`,
        expectedConcepts: ['discount rate', 'higher borrowing cost', 'tighter liquidity'],
        modelAnswer: 'A +250 bps rate hike raises the risk-free discount rate, increases debt financing costs, compresses valuation multiples on future cash flows, and tightens market liquidity.',
        maxPoints: 35,
      },
      {
        id: `d${summary.day}_q3`,
        type: 'critical_thinking',
        prompt: `Identify one common retail investor misconception in ${summary.title} and explain the underlying institutional mechanism that disproves it.`,
        expectedConcepts: ['mechanism', 'risk vs return', 'liquidity or cost friction'],
        modelAnswer: 'Retail participants often extrapolate recent nominal returns without adjusting for inflation, fees, slippage, or leverage tail risk; institutional pricing incorporates risk-adjusted opportunity cost and balance-sheet constraints.',
        maxPoints: 30,
      },
    ],
  };
}
