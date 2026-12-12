import { FullLessonContent } from '../types/curriculum';

export const FLAGSHIP_LESSONS: Record<number, FullLessonContent> = {
  1: {
    day: 1,
    lessonCode: 'LESSON 001',
    moduleId: 1,
    title: 'The Anatomy of the Global Financial System',
    subtitle: 'How money, credit, savings, and risk flow between households, businesses, governments, financial intermediaries, and capital markets.',
    estimatedHours: 6.5,
    recommendedSim: 'financial_flow',
    schedule: [
      {
        phase: 'Theoretical Learning',
        durationHours: 1.5,
        objective: 'Master the institutional architecture connecting surplus units, deficit units, intermediaries, central banks, and public markets.',
      },
      {
        phase: 'Mathematical Learning',
        durationHours: 1.0,
        objective: 'Derive the National Savings-Investment Identity, Net Worth Identity, and the Fisher Real Interest Rate approximation.',
      },
      {
        phase: 'Practical Exercises',
        durationHours: 1.5,
        objective: 'Simulate monetary policy shocks and trace capital transmission across Kenya (CBK/NSE/M-Pesa) and the United States (Fed/NYSE).',
      },
      {
        phase: 'Financial Research',
        durationHours: 0.75,
        objective: 'Compare Central Bank of Kenya monetary policy statistics with Federal Reserve balance sheet transmission.',
      },
      {
        phase: 'Python & Quantitative Work',
        durationHours: 1.0,
        objective: 'Write and execute your first Python balance-sheet & macroeconomic flow audit script.',
      },
      {
        phase: 'Revision & Assessment',
        durationHours: 0.75,
        objective: 'Pass the 3-part Mastery Assessment (Mathematical, Applied Scenario, Critical Thinking) with >= 75% rigor.',
      },
    ],
    glossary: [
      {
        term: 'Financial System',
        definition: 'The integrated network of institutions, markets, instruments, payment rails, and laws that channels capital from savers to productive borrowers and prices risk.',
        mechanism: 'Resolves three frictions between savers and borrowers: maturity mismatch (savers want short-term access; factories need 10-year capital), size mismatch, and information asymmetry.',
      },
      {
        term: 'Surplus Unit vs. Deficit Unit',
        definition: 'A surplus unit spends less than its income and holds net savings (typically households or cash-rich exporters); a deficit unit spends more than current income to invest or consume (businesses building factories, governments funding infrastructure).',
        mechanism: 'Without a financial system, surplus units would hold idle cash and deficit units could not fund productive projects that generate future returns.',
      },
      {
        term: 'Financial Intermediary',
        definition: 'An institution (commercial bank, SACCO, pension fund, insurance company) that stands between savers and borrowers, transforming short-term liquid deposits into long-term illiquid loans.',
        mechanism: 'Earns a spread (Net Interest Margin) by pooling thousands of deposits, screening borrowers, diversifying default risk, and holding liquid reserves against withdrawals.',
      },
      {
        term: 'Direct vs. Indirect Finance',
        definition: 'Direct finance occurs when a borrower raises capital straight from investors via securities markets (e.g., Safaricom or Apple issuing bonds/shares). Indirect finance routes funds through a bank balance sheet.',
        mechanism: 'In emerging economies like Kenya, indirect bank & SACCO finance dominates credit allocation; in the US, deep capital markets handle the majority of corporate funding.',
      },
      {
        term: 'Liquidity',
        definition: 'The speed, certainty, and transaction cost at which an asset can be converted into spendable cash without sacrificing market value.',
        mechanism: 'Cash and 91-day Treasury bills are highly liquid; residential real estate in Karen or Manhattan is illiquid because sale takes months and incurs heavy legal/brokerage costs.',
      },
      {
        term: 'Central Bank',
        definition: 'The sovereign monetary authority (e.g., Central Bank of Kenya, Federal Reserve, ECB) responsible for issuing base currency, regulating commercial banks, and steering short-term interest rates.',
        mechanism: 'Sets the policy anchor rate (such as the Central Bank Rate in Kenya or Fed Funds Rate in the US), which ripples across bank lending rates, bond yields, and exchange rates.',
      },
    ],
    theoreticalSections: [
      {
        heading: '1. Why the Financial System Exists: Solving Three Fundamental Frictions',
        body: [
          'Imagine an economy with no banks, no bond markets, and no stock exchanges. A software engineer or tea farmer in Kericho saves KES 500,000, while an entrepreneur in Nairobi needs KES 50,000,000 to build a cold-storage logistics facility. In isolation, neither party can transact efficiently.',
          'The global financial system exists to solve three structural problems simultaneously: (1) Denomination Transformation—pooling thousands of small household savings into multi-million-dollar industrial loans; (2) Maturity Transformation—allowing depositors to withdraw money tomorrow while borrowers repay equipment loans over ten years; and (3) Risk & Information Screening—evaluating creditworthiness, monitoring collateral, and diversifying defaults across hundreds of borrowers.',
          'Every financial instrument you will study over the next 180 days—whether a Kenyan 91-day Treasury Bill, an Apple share, a Nairobi apartment mortgage, a Eurodollar futures contract, or a Bitcoin ledger entry—is simply a standardized legal claim on future cash flows or real assets designed to bridge time and uncertainty.',
        ],
        mechanismHighlight: 'Core Mechanism: Finance does not create real goods out of thin air; it reallocates purchasing power across time and across risk-bearing preferences so real productive capital can be built.',
      },
      {
        heading: '2. The Five Institutional Pillars & How Money Flows Between Them',
        body: [
          'At the macro level, five institutional sectors continuously exchange money and claims: Households (net savers providing labor and buying goods), Non-Financial Businesses (producing goods and borrowing to invest in equipment), Governments (collecting taxes, issuing sovereign debt, and funding public infrastructure), Financial Intermediaries (commercial banks, SACCOs, insurers, and pension funds), and the Central Bank (the apex issuer of settlement reserves and currency).',
          'Money flows along two parallel tracks. In Indirect Finance, a household deposits funds at a commercial bank (like KCB, Equity Bank, or JPMorgan Chase) or a SACCO. The deposit becomes a liability on the bank’s balance sheet and an asset to the household. The bank then originates loans to businesses or homebuyers—creating new deposit money in the process, constrained by capital adequacy and liquidity rules.',
          'In Direct Finance, institutional asset managers (like pension funds or mutual funds) and retail investors buy shares or bonds directly on organized exchanges such as the Nairobi Securities Exchange (NSE) or New York Stock Exchange (NYSE). Because every market is connected through the cost of capital—anchored by risk-free government bond yields—a rate decision by the Federal Reserve or Central Bank of Kenya instantaneously reprices stocks, real estate cap rates, and currency pairs worldwide.',
        ],
        mechanismHighlight: 'Transmission Link: Central Bank Policy Rate -> Interbank Overnight Rate -> Sovereign T-Bill Yield -> Commercial Mortgage & Corporate Borrowing Rates -> Equity Valuation & Exchange Rates.',
      },
      {
        heading: '3. How All Global Markets Interconnect',
        body: [
          'Beginners often study stocks, real estate, forex, and crypto as isolated silos. In reality, they form a single interconnected liquidity ecosystem governed by relative risk-adjusted yield. Suppose the US Federal Reserve raises interest rates sharply to fight inflation. US Treasury yields climb from 2% to 5%.',
          'Global pension funds immediately reassess risk: why hold volatile emerging-market equities or non-yielding gold if risk-free US Treasuries pay 5%? Capital flows out of riskier assets toward USD fixed income, strengthening the US dollar, raising borrowing costs for Kenyan or European corporations, and compressing valuation multiples on tech stocks and commercial real estate.',
          'Conversely, mobile money infrastructure in Kenya (such as M-Pesa) and real-time interbank settlement systems (RTGS / SWIFT) dramatically increase the velocity of money—how rapidly each unit of currency circulates—linking everyday retail commerce directly to sovereign money markets and treasury bills.',
        ],
        mechanismHighlight: 'Unifying Principle: Every asset competes against every other asset for finite global capital based on expected cash flow, liquidity, and perceived default/inflation risk.',
      },
    ],
    workedExamples: [
      {
        title: 'Equation 1: The Fundamental Macroeconomic Savings-Investment Identity',
        formula: 'S - I = (G - T) + (X - M)',
        whyItWorks: 'In national income accounting, every unit of output Y is either consumed (C), invested (I), spent by government (G), or exported net of imports (X - M). Subtracting C + T from both sides yields Private Savings (S = Y - T - C), proving that domestic private savings minus domestic investment must equal the government deficit plus the trade surplus (net capital outflow).',
        inputs: [
          { label: 'Private Savings (S)', value: '$420B (or KES equivalent)' },
          { label: 'Private Investment (I)', value: '$390B' },
          { label: 'Government Deficit (G - T)', value: '+$80B' },
        ],
        steps: [
          'Compute net private surplus: S - I = 420 - 390 = +$30B.',
          'Compare against fiscal deficit: Government requires $80B of borrowing, but domestic private sector only has $30B surplus after funding domestic investment.',
          'Solve for Net Exports / Foreign Capital Needed: (X - M) = (S - I) - (G - T) = 30 - 80 = -$50B.',
          'Interpretation: A -$50B trade deficit means the country must import $50B of net foreign capital (via foreign bond purchases or FDI) to balance the system.',
        ],
        result: 'Net Foreign Capital Inflow Required = $50B',
      },
      {
        title: 'Equation 2: Real Interest Rate & Purchasing Power (Fisher Equation)',
        formula: '1 + r_real = (1 + i_nominal) / (1 + π_inflation)   ≈   r_real ≈ i_nominal - π',
        whyItWorks: 'A lender cares about goods purchasable at loan maturity, not raw currency units. Dividing the nominal gross return (1 + i) by the price level growth (1 + π) gives the exact multiplicative gain in real purchasing power.',
        inputs: [
          { label: 'Kenyan 1-Year T-Bill Yield (i)', value: '16.0% (0.16)' },
          { label: 'Annual Consumer Inflation (π)', value: '6.5% (0.065)' },
        ],
        steps: [
          'Exact gross real return: (1 + 0.16) / (1 + 0.065) = 1.16 / 1.065 = 1.08920.',
          'Subtract 1 to express as percentage: 1.08920 - 1 = 0.08920 = +8.92% exact real return.',
          'Compare with linear approximation: 16.0% - 6.5% = 9.50% (overstates slightly because inflation also erodes the earned interest, not just principal).',
        ],
        result: 'Exact Real Yield = +8.92% per year (Approximation = 9.50%)',
      },
      {
        title: 'Equation 3: Balance Sheet Net Worth & Cash Flow Surplus',
        formula: 'Net Worth = Total Assets - Total Liabilities   |   ΔNet Worth ≈ Net Savings + Asset Revaluation',
        whyItWorks: 'Assets represent economic resources you control; liabilities represent legal claims outsiders hold on those resources. Income flows (Statement of Cash Flows) only build long-term wealth when positive surplus cash flow converts into productive assets or retires debt.',
        inputs: [
          { label: 'Liquid Cash & T-Bills', value: 'KES 850,000' },
          { label: 'NSE Equities & SACCO Shares', value: 'KES 1,450,000' },
          { label: 'Mortgage / Personal Loan Balance', value: 'KES 900,000' },
        ],
        steps: [
          'Sum Total Assets: 850,000 + 1,450,000 = KES 2,300,000.',
          'Subtract Total Liabilities: 2,300,000 - 900,000 = KES 1,400,000.',
          'Assess Liquidity Coverage: Liquid cash (850,000) covers 94.4% of total debt, indicating low solvency risk.',
        ],
        result: 'Net Worth = KES 1,400,000',
      },
    ],
    comparativeCases: [
      {
        title: 'Dual Financial Architecture: Kenya vs. United States',
        kenyaContext: 'Bank-centric & mobile-money driven: Commercial banks, SACCOs, and M-Pesa/Fuliza handle high-velocity retail payments and credit. Government Treasury bills & Infrastructure Bonds absorb significant bank liquidity, while the Nairobi Securities Exchange (NSE) provides equity capital for large blue-chips like Safaricom, Equity Group, and KCB.',
        globalContext: 'Capital-market centric: In the US, corporate borrowers rely heavily on deep corporate bond markets, venture capital, private credit, and equity issuance on the NYSE/NASDAQ. Money market funds compete directly with commercial bank deposits when Federal Reserve rates rise.',
        keyTakeaway: 'When sovereign T-bill yields are very high (e.g., 14–16% in Kenya), commercial banks often prefer lending to the government rather than risky SMEs—a real-world mechanism known as "crowding out."',
      },
    ],
    misconceptions: [
      {
        myth: 'Banks simply take physical deposits sitting in a vault and lend out only those exact banknotes.',
        reality: 'Modern commercial banks create new deposit money on their balance sheets when they originate loans, constrained by capital adequacy ratios, credit demand, and central bank reserve/policy rate costs.',
        epistemicStatus: 'Established Principle',
      },
      {
        myth: 'Stock markets and the real economy always move in lockstep day-to-day.',
        reality: 'Stock prices reflect discounted expectations of future corporate cash flows and liquidity conditions—often moving 6–12 months ahead of GDP data or diverging sharply during central bank liquidity cycles.',
        epistemicStatus: 'Empirical Regularity',
      },
      {
        myth: 'A high nominal interest rate automatically means lenders are getting rich.',
        reality: 'Only the real interest rate after inflation (and taxes) grows purchasing power. A 15% bond during 18% inflation loses real wealth.',
        epistemicStatus: 'Established Principle',
      },
    ],
    practicalAssignment: {
      title: 'Assignment 001: Construct a Dual-Sector Balance Sheet & Shock Trace',
      context: 'Use the Interactive Financial Flow Simulator above to trigger two real-world scenarios and record the quantitative transmission effects.',
      deliverables: [
        '1. Set the Central Bank Policy Rate from 8.0% to 13.0% in the simulator. Record what happens to Commercial Lending Rates, Sovereign Bond Yields, and Business CapEx Borrowing.',
        '2. Increase Government Fiscal Deficit Spending while keeping Household Savings low. Observe the Crowding-Out Warning and external capital requirement.',
        '3. Map your own personal or hypothetical household Balance Sheet (Assets, Liabilities, Net Worth) and Monthly Cash Flow Surplus using the Net Worth Identity.',
      ],
    },
    researchBrief: {
      topic: 'Institutional Monetary Policy Reports',
      sourcesToConsult: [
        'Central Bank of Kenya (CBK) Monetary Policy Committee (MPC) Press Releases & Weekly Treasury Bill Auction Results',
        'Federal Reserve Bank of New York — Open Market Operations & Monetary Policy Implementation',
        'International Monetary Fund (IMF) Global Financial Stability Report (GFSR) Executive Summary',
      ],
      guidingQuestions: [
        'What is the current Central Bank Rate (CBR) in Kenya compared to the US Federal Funds Target Range, and what explains the spread?',
        'How does a shift in US Treasury yields affect capital flows into Sub-Saharan African Eurobonds and local currency markets?',
      ],
    },
    pythonModule: {
      title: 'Python Lab 001: Balance Sheet Auditor & Exact Fisher Real Yield Calculator',
      explanation: 'Every quantitative analyst begins by expressing accounting identities and purchasing-power adjustments cleanly in code. Run and edit this Python script to verify exact vs approximate real returns across global markets.',
      presetId: 'lesson_001_fisher',
      code: `# Lesson 001: Financial System Accounting & Real Yield Audit
# Computes exact Fisher real returns and household net worth ratio

nominal_yields = {"Kenya_TBill": 0.160, "US_Treasury": 0.045, "Bank_Savings": 0.035}
inflation_rates = {"Kenya_TBill": 0.065, "US_Treasury": 0.029, "Bank_Savings": 0.065}

for asset in nominal_yields:
    i = nominal_yields[asset]
    pi = inflation_rates[asset]
    exact_real = ((1 + i) / (1 + pi)) - 1
    approx_real = i - pi
    print(asset, "-> Exact Real:", round(exact_real * 100, 2), "% | Approx:", round(approx_real * 100, 2), "%")

# Household Balance Sheet Check (KES)
assets = 2300000
liabilities = 900000
net_worth = assets - liabilities
debt_to_asset = (liabilities / assets) * 100
print("Net Worth (KES):", net_worth, "| Leverage Ratio:", round(debt_to_asset, 1), "%")`,
      lineByLine: [
        { lines: 'nominal_yields = {...}', meaning: 'Dictionaries store key-value pairs mapping financial instruments to their annualized nominal returns as decimals.' },
        { lines: 'exact_real = ((1 + i) / (1 + pi)) - 1', meaning: 'Implements the exact multiplicative Fisher equation rather than naive subtraction, preserving precision at high inflation or high interest rates.' },
        { lines: 'debt_to_asset = (liabilities / assets) * 100', meaning: 'Calculates balance sheet leverage—the fraction of total assets funded by debt claims.' },
      ],
    },
    assessment: [
      {
        id: 'd1_q1_math',
        type: 'math',
        prompt: 'An investor buys a Kenyan 1-year government security yielding 15.5% nominal return while annual inflation averages 7.2%. Calculate the EXACT real rate of return using the Fisher Equation (show your steps), and state why naive subtraction (15.5% - 7.2%) slightly overstates the true gain.',
        hint: 'Use (1 + i) / (1 + pi) - 1.',
        expectedConcepts: ['1.155 / 1.072', '7.74%', 'inflation erodes interest earned'],
        modelAnswer: 'Exact real return = (1.155 / 1.072) - 1 = 1.077425 - 1 = 7.74%. Naive subtraction yields 8.30%, which overstates real return by 0.56 percentage points because inflation erodes both the original principal and the nominal interest earned.',
        maxPoints: 35,
      },
      {
        id: 'd1_q2_scenario',
        type: 'scenario',
        prompt: 'Suppose a country runs a persistent government fiscal deficit (G > T) while domestic private households save less than domestic businesses want to invest (S < I). Using the macroeconomic identity S - I = (G - T) + (X - M), explain how this deficit must be financed and what risk that creates for the local currency and commercial borrowing rates.',
        hint: 'Solve for (X - M) and trace capital inflows + crowding out.',
        expectedConcepts: ['capital inflow', 'trade deficit', 'crowding out', 'higher interest rates', 'currency pressure'],
        modelAnswer: 'Since S - I is negative and G - T is positive, (X - M) must be strongly negative—meaning the country runs a current account / trade deficit financed by borrowing foreign capital. Domestically, heavy government borrowing competes with private businesses for finite savings, pushing yields up (crowding out) and leaving the currency vulnerable if foreign capital inflows reverse.',
        maxPoints: 35,
      },
      {
        id: 'd1_q3_critical',
        type: 'critical_thinking',
        prompt: 'Why can a country with high mobile money adoption (like Kenya with M-Pesa) still face severe credit constraints for small manufacturing businesses? Distinguish clearly between payment velocity/rails and long-term maturity transformation.',
        hint: 'Think about the difference between moving money quickly vs locking up capital for 7-year factory loans.',
        expectedConcepts: ['payment velocity vs credit creation', 'maturity mismatch', 'collateral / information asymmetry', 'T-bill crowding out'],
        modelAnswer: 'Mobile money solves payment friction and raises transaction velocity, but it does not automatically supply long-term patient capital. Short-term digital wallet floats cannot safely fund 7-year industrial loans without maturity transformation, credit underwriting against asymmetric information, and competitive pricing against high-yielding risk-free government Treasury bills.',
        maxPoints: 30,
      },
    ],
  },

  2: {
    day: 2,
    lessonCode: 'LESSON 002',
    moduleId: 1,
    title: 'History and Evolution of Money',
    subtitle: 'From barter myths and commodity money to ledgers, banknotes, and sovereign monetary trust.',
    estimatedHours: 6.0,
    recommendedSim: 'financial_flow',
    schedule: [
      { phase: 'Theoretical Learning', durationHours: 1.5, objective: 'Examine credit ledgers in ancient Mesopotamia, commodity coinage, and the three core functions of money.' },
      { phase: 'Mathematical Learning', durationHours: 1.0, objective: 'Model the Quantity Theory of Money (MV = PY) and transaction velocity.' },
      { phase: 'Practical Exercises', durationHours: 1.25, objective: 'Evaluate historical monetary collapses caused by currency debasement.' },
      { phase: 'Financial Research', durationHours: 0.75, objective: 'Contrast M0, M1, M2, and M3 monetary aggregates in CBK and Fed statistics.' },
      { phase: 'Python & Quantitative Work', durationHours: 1.0, objective: 'Simulate monetary velocity and price level sensitivity in Python.' },
      { phase: 'Revision & Assessment', durationHours: 0.5, objective: 'Complete Day 2 assessment with >= 75% mastery.' },
    ],
    glossary: [
      {
        term: 'Three Functions of Money',
        definition: 'Medium of Exchange, Unit of Account, and Store of Value.',
        mechanism: 'A Unit of Account reduces N*(N-1)/2 bilateral barter prices down to N prices; Store of Value allows deferred consumption across time.',
      },
      {
        term: 'Seigniorage',
        definition: 'The profit earned by a sovereign issuer equal to the face value of newly issued currency minus its production cost.',
        mechanism: 'When abused through excessive money printing without output growth, seigniorage acts as an inflation tax on existing holders.',
      },
      {
        term: 'Velocity of Money (V)',
        definition: 'The average number of times a unit of currency changes hands to purchase final goods and services in a given period.',
        mechanism: 'Expressed in the identity M × V = P × Y; falling velocity can offset money supply expansion during liquidity traps.',
      },
    ],
    theoreticalSections: [
      {
        heading: '1. Credit Before Coinage: What Anthropology Actually Shows',
        body: [
          'Contrary to textbook myths of pure barter economies, archaeological clay tablets from Mesopotamia (3000 BCE) reveal that ledger-based credit systems preceded minted coins by centuries. Communities tracked obligations in grain or silver weights on clay records and settled net balances at harvest.',
          'Coinage emerged later as portable, verifiable bearer instruments for long-distance trade and state taxation where trust between strangers was absent.',
        ],
        mechanismHighlight: 'Insight: Money is fundamentally a social accounting technology—an enforceable claim on future economic output.',
      },
      {
        heading: '2. Monetary Aggregates: M0, M1, M2, and M3',
        body: [
          'Not all money is physical cash. Central banks classify money by liquidity: M0 (monetary base: physical banknotes + commercial bank reserves at the central bank), M1 (currency in circulation + demand/checking deposits), and M2/M3 (adding savings deposits, money market funds, and short-term time deposits).',
          'Commercial bank deposits inside M2 typically exceed physical banknotes by 5x to 15x in modern economies.',
        ],
        mechanismHighlight: 'Distinction: Central banks directly control M0 (Base Money), whereas commercial bank lending and public cash preferences drive broad money (M2/M3).',
      },
    ],
    workedExamples: [
      {
        title: 'Quantity Theory of Money: M × V = P × Y',
        formula: '%ΔM + %ΔV ≈ %ΔP + %ΔY',
        whyItWorks: 'Total nominal spending (Money Supply × Velocity) must equal total nominal GDP (Price Level × Real Output). In log-differences, growth rates are additive.',
        inputs: [
          { label: 'Broad Money Growth (%ΔM)', value: '+11.0%' },
          { label: 'Velocity Change (%ΔV)', value: '-2.0%' },
          { label: 'Real GDP Growth (%ΔY)', value: '+5.0%' },
        ],
        steps: [
          'Sum money and velocity growth: 11.0% + (-2.0%) = +9.0% nominal spending growth.',
          'Subtract real output growth: 9.0% - 5.0% = +4.0% implied inflation (%ΔP).',
        ],
        result: 'Implied Price Inflation = +4.0%',
      },
    ],
    comparativeCases: [
      {
        title: 'Bilateral Pricing Complexity Reduction',
        kenyaContext: 'With 1,000 goods traded in Nairobi markets, barter requires 499,500 relative exchange ratios; pricing everything in KES reduces this to 1,000 prices.',
        globalContext: 'Global trade settles predominantly in USD because a single dominant unit of account cuts FX conversion triangles across 180+ national currencies.',
        keyTakeaway: 'Network effects create strong natural monopolies in unit-of-account currencies.',
      },
    ],
    misconceptions: [
      {
        myth: 'Printing more money automatically causes immediate 1-for-1 hyperinflation.',
        reality: 'Inflation depends on money growth relative to real output capacity and velocity (V). During recessions when banks hoard reserves and V falls, M0 expansion may produce little immediate CPI inflation.',
        epistemicStatus: 'Empirical Regularity',
      },
    ],
    practicalAssignment: {
      title: 'Assignment 002: Monetary Aggregate Mapping',
      context: 'Compare M0 vs broad money M3 expansion and examine why falling velocity dampened post-2008 CPI inflation despite quantitative easing.',
      deliverables: [
        'Compute pairwise barter prices for a 50-good village economy vs a single unit-of-account currency.',
        'Solve MV = PY under a +14% money expansion and -5% velocity shock.',
      ],
    },
    researchBrief: {
      topic: 'Monetary Aggregates & Velocity Trends',
      sourcesToConsult: ['Federal Reserve Economic Data (FRED) — M2V Velocity', 'Central Bank of Kenya Monthly Economic Indicators (M3 tables)'],
      guidingQuestions: ['Why did M2 velocity drop sharply after 2008 and 2020?'],
    },
    pythonModule: {
      title: 'Python Lab 002: Quantity Theory & Barter Complexity',
      explanation: 'Verify how unit-of-account standardization collapses exchange-rate pairs and test MV = PY inflation sensitivity.',
      presetId: 'lesson_002_qtm',
      code: `# Lesson 002: Quantity Theory of Money & Pricing Complexity
n_goods = 100
barter_pairs = n_goods * (n_goods - 1) / 2
print("Barter Price Pairs for 100 goods:", int(barter_pairs), "vs Monetary Prices:", n_goods)

M_growth = [0.04, 0.08, 0.12, 0.18]
V_change = -0.015
Y_growth = 0.045
for m in M_growth:
    inflation = m + V_change - Y_growth
    print("M growth:", round(m*100,1), "% -> Implied Inflation:", round(inflation*100,2), "%")`,
      lineByLine: [
        { lines: 'barter_pairs = n_goods * (n_goods - 1) / 2', meaning: 'Combinatorial formula nC2 showing quadratic explosion of relative prices without money.' },
        { lines: 'inflation = m + V_change - Y_growth', meaning: 'Applies the log-linearized Equation of Exchange to estimate price level pressure.' },
      ],
    },
    assessment: [
      {
        id: 'd2_q1',
        type: 'math',
        prompt: 'If Broad Money (M) grows by 13%, Velocity (V) declines by 3%, and Real GDP (Y) grows by 4.5%, what is the implied inflation rate using %ΔM + %ΔV ≈ %ΔP + %ΔY?',
        expectedConcepts: ['5.5%', '13 - 3 - 4.5'],
        modelAnswer: 'Implied inflation %ΔP = 13% - 3% - 4.5% = 5.5%.',
        maxPoints: 35,
      },
      {
        id: 'd2_q2',
        type: 'scenario',
        prompt: 'A commercial bank receives KES 1,000,000 in physical cash deposits (M0). Explain why broad money (M2) in the economy can expand beyond KES 1,000,000 without the central bank printing any additional paper notes.',
        expectedConcepts: ['credit creation', 'deposits', 'bank lending'],
        modelAnswer: 'When commercial banks extend loans, they credit borrowers with newly created checking deposits (part of M1/M2). Thus broad money expands endogenously through bank credit even when physical currency in circulation stays fixed.',
        maxPoints: 35,
      },
      {
        id: 'd2_q3',
        type: 'critical_thinking',
        prompt: 'Why can an asset serve well as a Medium of Exchange for daily purchases while failing as a long-term Store of Value?',
        expectedConcepts: ['inflation erosion', 'purchasing power', 'velocity'],
        modelAnswer: 'In high-inflation regimes, households still accept local fiat currency for immediate daily transactions due to legal tender laws and network liquidity, yet spend or convert it immediately because its future purchasing power steadily erodes.',
        maxPoints: 30,
      },
    ],
  },

  3: {
    day: 3,
    lessonCode: 'LESSON 003',
    moduleId: 1,
    title: 'Time Value of Money & Compound Interest',
    subtitle: 'Why a shilling or dollar today is worth more than tomorrow—and the mathematical engine behind every asset valuation.',
    estimatedHours: 6.5,
    recommendedSim: 'tvm_compounding',
    schedule: [
      { phase: 'Theoretical Learning', durationHours: 1.5, objective: 'Understand opportunity cost, risk premium, and discounting future cash flows.' },
      { phase: 'Mathematical Learning', durationHours: 1.5, objective: 'Derive Future Value, Present Value, Effective Annual Rate (EAR), and continuous compounding e^(rt).' },
      { phase: 'Practical Exercises', durationHours: 1.25, objective: 'Compare compounding frequencies and real purchasing power in the TVM Simulator.' },
      { phase: 'Financial Research', durationHours: 0.75, objective: 'Inspect how pension funds and insurers use discount rates to value long-term liabilities.' },
      { phase: 'Python & Quantitative Work', durationHours: 1.0, objective: 'Plot nominal vs real compounding trajectories over 30 years in Python.' },
      { phase: 'Revision & Assessment', durationHours: 0.5, objective: 'Solve multi-period discounting problems and pass >= 75%.' },
    ],
    glossary: [
      {
        term: 'Time Value of Money (TVM)',
        definition: 'The foundational financial principle that money available today is worth more than an identical nominal amount in the future due to its earning capacity, inflation erosion, and uncertainty.',
        mechanism: 'Enables comparison of cash flows occurring at different dates by compounding forward (FV) or discounting backward (PV).',
      },
      {
        term: 'Discount Rate (r)',
        definition: 'The required annual rate of return used to translate future cash flows into Present Value, reflecting opportunity cost and risk.',
        mechanism: 'Higher discount rates dramatically reduce the Present Value of distant cash flows—explaining why interest rate hikes hit long-duration growth stocks and bonds hardest.',
      },
    ],
    theoreticalSections: [
      {
        heading: '1. Compounding vs. Discounting: Two Directions of the Same Bridge',
        body: [
          'Every financial valuation—whether pricing a 30-year Kenyan Infrastructure Bond, valuing Safaricom shares via DCF, or underwriting a rental apartment—rests on a single mathematical engine: Time Value of Money.',
          'Compounding moves cash flows forward in time: earning interest not just on principal, but on accumulated prior interest. Discounting runs that film in reverse: asking how much capital you would need to invest today at rate r to produce a promised future cash flow.',
        ],
        mechanismHighlight: 'Crucial Mechanism: Because r sits in the denominator raised to power t, PV = CF / (1 + r)^t, time acts exponentially against distant promises.',
      },
    ],
    workedExamples: [
      {
        title: 'Present Value & Effective Annual Rate (EAR)',
        formula: 'PV = FV / (1 + r/m)^(m*t)   |   EAR = (1 + r/m)^m - 1',
        whyItWorks: 'Dividing nominal rate r by compounding periods m per year and raising to total periods m*t accounts for intra-year interest-on-interest.',
        inputs: [
          { label: 'Future Target (FV)', value: 'KES 1,000,000 in 5 years' },
          { label: 'Nominal Annual Rate (r)', value: '12.0% compounded monthly (m=12)' },
        ],
        steps: [
          'Compute monthly rate: 0.12 / 12 = 0.01 (1% per month).',
          'Total periods: 12 × 5 = 60 months.',
          'Present Value needed today: 1,000,000 / (1.01)^60 = 1,000,000 / 1.816697 = KES 550,450.',
          'Effective Annual Rate: (1.01)^12 - 1 = 12.6825%.',
        ],
        result: 'PV = KES 550,450 | EAR = 12.68%',
      },
    ],
    comparativeCases: [
      {
        title: 'Discount Rate Sensitivity Across Asset Classes',
        kenyaContext: 'When Kenyan risk-free T-bill yields sit near 15%, a 5-year business cash flow is discounted heavily; projects must clear >20% IRR to justify equity risk.',
        globalContext: 'During 2020-2021 near-0% US policy rates, distant 2030 tech earnings looked enormously valuable; when rates normalized to 4.5%+, long-duration tech valuations contracted sharply.',
        keyTakeaway: 'Never evaluate an investment return in isolation from the prevailing risk-free discount rate.',
      },
    ],
    misconceptions: [
      {
        myth: '12% nominal interest compounded monthly equals 12% effective return per year.',
        reality: 'Monthly compounding produces an Effective Annual Rate of 12.68%. Borrowers paying quoted "flat" rates often underestimate true Effective Annual Rates.',
        epistemicStatus: 'Established Principle',
      },
    ],
    practicalAssignment: {
      title: 'Assignment 003: Real vs. Nominal Compounding Stress Test',
      context: 'Open the TVM & Purchasing Power Simulator tab to model 25-year wealth accumulation under varying inflation regimes.',
      deliverables: [
        'Compare KES 500,000 invested at 11% nominal return with 4% inflation vs 8% inflation over 20 years.',
        'Compute the Effective Annual Rate of a 14% loan compounded daily.',
      ],
    },
    researchBrief: {
      topic: 'APR vs EAR Disclosure Rules',
      sourcesToConsult: ['CBK Annual Percentage Rate (APR) Cost of Credit Calculator', 'SEC Investor.gov Compound Interest Frameworks'],
      guidingQuestions: ['Why do predatory short-term digital loans appear cheap on a monthly rate basis while carrying triple-digit EAR?'],
    },
    pythonModule: {
      title: 'Python Lab 003: TVM Compounding & Inflation Erosion',
      explanation: 'Compute multi-year nominal vs inflation-adjusted wealth trajectories and Effective Annual Rate across compounding frequencies.',
      presetId: 'lesson_003_tvm',
      code: `# Lesson 003: Time Value of Money & Inflation Erosion
principal = 500000
nominal_rate = 0.12
inflation = 0.065

for year in [1, 5, 10, 20, 30]:
    fv_nominal = principal * ((1 + nominal_rate) ** year)
    fv_real = fv_nominal / ((1 + inflation) ** year)
    print("Year", year, "-> Nominal:", round(fv_nominal), "| Real Purchasing Power:", round(fv_real))

ear_monthly = ((1 + nominal_rate / 12) ** 12) - 1
print("Effective Annual Rate (Monthly):", round(ear_monthly * 100, 2), "%")`,
      lineByLine: [
        { lines: 'fv_nominal = principal * ((1 + nominal_rate) ** year)', meaning: 'Applies discrete annual compounding over t years.' },
        { lines: 'fv_real = fv_nominal / ((1 + inflation) ** year)', meaning: 'Deflates future nominal balance back into today’s constant purchasing power.' },
      ],
    },
    assessment: [
      {
        id: 'd3_q1',
        type: 'math',
        prompt: 'What is the Present Value of receiving USD 25,000 in 4 years if your required annual discount rate is 9% compounded annually? And what is the Effective Annual Rate of a 14% nominal rate compounded quarterly?',
        expectedConcepts: ['17,710', '14.75%'],
        modelAnswer: 'PV = 25,000 / (1.09)^4 = 25,000 / 1.41158 = USD 17,710.63. EAR = (1 + 0.14/4)^4 - 1 = (1.035)^4 - 1 = 14.752%.',
        maxPoints: 35,
      },
      {
        id: 'd3_q2',
        type: 'scenario',
        prompt: 'A mobile lender offers a 1-month loan at "only 8% per month." Calculate the Effective Annual Rate (EAR) if rolled over for 12 months, and explain why borrowers often misjudge short-term compounding.',
        expectedConcepts: ['151.8%', '(1.08)^12 - 1', 'exponential compounding'],
        modelAnswer: 'EAR = (1.08)^12 - 1 = 2.51817 - 1 = 151.82% per year. Borrowers mentally multiply 8% × 12 = 96%, ignoring exponential interest-on-interest compounding.',
        maxPoints: 35,
      },
      {
        id: 'd3_q3',
        type: 'critical_thinking',
        prompt: 'Explain mathematically why raising interest rates from 2% to 6% lowers the fair value of a 30-year cash flow far more severely than a 2-year cash flow.',
        expectedConcepts: ['exponent t', 'duration', 'denominator sensitivity'],
        modelAnswer: 'In PV = CF / (1 + r)^t, the discount factor compounds by exponent t. Over t = 2 years, (1.06/1.02)^2 increases discounting by ~8%; over t = 30 years, (1.06/1.02)^30 cuts Present Value by more than 68%.',
        maxPoints: 30,
      },
    ],
  },

  57: {
    day: 57,
    lessonCode: 'LESSON 057',
    moduleId: 6,
    title: 'Origins of Crypto (1983 DigiCash to 2008 Bitcoin Genesis Block)',
    subtitle: 'How cryptographic cash experiments solved the double-spending problem without a central clearinghouse.',
    estimatedHours: 6.5,
    recommendedSim: 'python_quant',
    schedule: [
      { phase: 'Theoretical Learning', durationHours: 1.5, objective: 'Trace DigiCash (1983), Hashcash (1997), B-Money, and Satoshi’s 2008 Byzantine Fault Tolerant ledger.' },
      { phase: 'Mathematical Learning', durationHours: 1.0, objective: 'Compute Bitcoin halving issuance decay and geometric supply cap (21M BTC).' },
      { phase: 'Practical Exercises', durationHours: 1.25, objective: 'Compare UTXO transaction inputs/outputs vs bank account ledger balances.' },
      { phase: 'Financial Research', durationHours: 0.75, objective: 'Examine the Genesis Block coinbase message referencing the 2008 bank bailouts.' },
      { phase: 'Python & Quantitative Work', durationHours: 1.25, objective: 'Model Bitcoin’s 4-year halving emission curve and stock-to-flow mechanics in Python.' },
      { phase: 'Revision & Assessment', durationHours: 0.75, objective: 'Clear Day 57 Boss Challenge (>= 75%).' },
    ],
    glossary: [
      {
        term: 'Double-Spending Problem',
        definition: 'The risk that a digital file or token is copied and spent twice in the absence of a central clearing bank.',
        mechanism: 'Solved by combining cryptographic signatures with a public, timestamped Proof-of-Work blockchain ledger.',
      },
      {
        term: 'UTXO (Unspent Transaction Output)',
        definition: 'Bitcoin’s accounting model where balances are discrete chunks of unspent outputs rather than mutable account totals.',
        mechanism: 'Each transaction consumes prior UTXOs completely and creates new outputs (including change back to the sender).',
      },
      {
        term: 'Halving Schedule',
        definition: 'Programmatic 50% reduction in block subsidy every 210,000 blocks (~4 years), capping total supply near 21 million BTC.',
        mechanism: 'Creates deterministic, disinflationary issuance independent of central bank monetary policy.',
      },
    ],
    theoreticalSections: [
      {
        heading: '1. From 1983 Cypherpunks to January 3, 2009',
        body: [
          'Cryptocurrency did not materialize overnight in 2009. In 1983, cryptographer David Chaum invented blind signatures and DigiCash, which failed because it relied on centralized bank servers. Adam Back introduced Hashcash (1997) using CPU proof-of-work to deter email spam, and Wei Dai (b-money) and Nick Szabo (Bit Gold) proposed decentralized digital scarcity.',
          'On October 31, 2008—amid the Global Financial Crisis—Satoshi Nakamoto combined public-key cryptography, Merkle trees, Hashcash proof-of-work, and difficulty adjustment into Bitcoin. On January 3, 2009, the Genesis Block embedded the London Times headline: "Chancellor on brink of second bailout for banks."',
        ],
        mechanismHighlight: 'Breakthrough: Proof-of-Work ties digital ledger consensus to unforgeable physical energy expenditure rather than trusted human administrators.',
      },
    ],
    workedExamples: [
      {
        title: 'Geometric Supply Cap: Sum of Halving Eras',
        formula: 'Total Supply = 210,000 × 50 × Σ (1/2)^k  for k = 0..32',
        whyItWorks: 'Because the block reward halves every 210,000 blocks from 50 BTC -> 25 -> 12.5 -> 6.25 -> 3.125, the geometric series converges strictly below 21,000,000 BTC.',
        inputs: [
          { label: 'Blocks per Halving Era', value: '210,000 blocks (~4 years)' },
          { label: 'Initial Era 0 Subsidy', value: '50 BTC per block' },
        ],
        steps: [
          'Era 0 (2009–2012): 210,000 × 50 = 10,500,000 BTC (50% of all supply).',
          'Era 1 (2012–2016): 210,000 × 25 = 5,250,000 BTC (cumulative 75%).',
          'Era 4 (2024–2028): 210,000 × 3.125 = 656,250 BTC.',
          'Infinite geometric limit: 10.5M / (1 - 0.5) = 21,000,000 BTC.',
        ],
        result: 'Asymptotic Supply Ceiling = 21,000,000 BTC',
      },
    ],
    comparativeCases: [
      {
        title: 'Cross-Border Settlement & Custody: Kenya vs. Global',
        kenyaContext: 'Remittances and freelance inflows into Kenya increasingly test stablecoin and BTC rails alongside M-Pesa/SWIFT, while the Capital Markets Authority (CMA) & CBK warn against unregulated custody platforms.',
        globalContext: 'Institutional adoption expanded via US Spot Bitcoin ETFs (2024), separating regulated custodial price exposure from self-custodied hardware wallet bearer assets.',
        keyTakeaway: '"Not your keys, not your coins": Exchange collapses (Mt. Gox 2014, FTX 2022) proved counterparty risk remains identical to unregulated banking.',
      },
    ],
    misconceptions: [
      {
        myth: 'Bitcoin transactions are completely anonymous and untraceable.',
        reality: 'Bitcoin is pseudonymous on a permanently public ledger. Forensic on-chain clustering links addresses to regulated KYC exchanges.',
        epistemicStatus: 'Established Principle',
      },
    ],
    practicalAssignment: {
      title: 'Assignment 057: Halving & Custody Risk Audit',
      context: 'Run the Python emission schedule below and audit self-custody seed phrase security risks.',
      deliverables: [
        'Compute cumulative BTC issued after 6 halving epochs.',
        'Contrast custodial exchange IOU risk against hardware multi-sig self-custody.',
      ],
    },
    researchBrief: {
      topic: 'Bitcoin Whitepaper & Exchange Failures',
      sourcesToConsult: ['Satoshi Nakamoto (2008) Bitcoin Whitepaper', 'Bank for International Settlements (BIS) Crypto Market Structure Papers'],
      guidingQuestions: ['How did the 2014 Mt. Gox and 2022 FTX collapses differ from protocol-level failure?'],
    },
    pythonModule: {
      title: 'Python Lab 057: Bitcoin Halving Issuance Simulator',
      explanation: 'Compute exact BTC supply issued across the first 8 halving eras.',
      code: `# Lesson 057: Bitcoin Geometric Halving Supply Curve
blocks_per_era = 210000
reward = 50.0
total_btc = 0.0

for era in range(0, 8):
    issued = blocks_per_era * reward
    total_btc = total_btc + issued
    print("Era", era, "| Reward:", reward, "BTC | Cumulative:", round(total_btc), "BTC")
    reward = reward / 2`,
      lineByLine: [
        { lines: 'reward = reward / 2', meaning: 'Models the deterministic 50% subsidy halving every 210,000 blocks.' },
      ],
    },
    assessment: [
      {
        id: 'd57_q1',
        type: 'math',
        prompt: 'How many total BTC are issued during Era 0 (50 BTC/block) and Era 1 (25 BTC/block) combined across 210,000 blocks per era?',
        expectedConcepts: ['15,750,000', '75%'],
        modelAnswer: 'Era 0 issues 210,000 × 50 = 10,500,000 BTC. Era 1 issues 210,000 × 25 = 5,250,000 BTC. Combined = 15,750,000 BTC (75% of the 21M cap).',
        maxPoints: 35,
      },
      {
        id: 'd57_q2',
        type: 'scenario',
        prompt: 'A crypto exchange offers 12% yield on deposited BTC and later freezes withdrawals when its loans default. Did Bitcoin’s blockchain fail, or did custodial counterparty credit fail?',
        expectedConcepts: ['counterparty risk', 'custodial IOU', 'not protocol failure'],
        modelAnswer: 'Custodial counterparty credit failed—identical to an uninsured fractional-reserve shadow bank failing—while the underlying Bitcoin protocol continued settling blocks normally.',
        maxPoints: 35,
      },
      {
        id: 'd57_q3',
        type: 'critical_thinking',
        prompt: 'Why did DigiCash (1983) fail to create decentralized money while Bitcoin (2009) succeeded?',
        expectedConcepts: ['centralized server', 'double-spend consensus', 'Proof of Work'],
        modelAnswer: 'DigiCash relied on a single issuing bank server to prevent double-spending; Bitcoin solved Byzantine consensus publicly using Proof-of-Work and cryptographic timestamps.',
        maxPoints: 30,
      },
    ],
  },

  64: {
    day: 64,
    lessonCode: 'LESSON 064',
    moduleId: 6,
    title: 'NFTs Since 2014: ERC-721, Provenance, Royalties & Tokenized Real Estate',
    subtitle: 'Understanding non-fungible token standards, metadata architecture, speculative bubbles vs real-world asset (RWA) tokenization.',
    estimatedHours: 6.0,
    recommendedSim: 'python_quant',
    schedule: [
      { phase: 'Theoretical Learning', durationHours: 1.5, objective: 'Trace NFTs from Quantum (2014) & CryptoPunks/CryptoKitties (2017) to ERC-721, ERC-1155, and RWA tokenization.' },
      { phase: 'Mathematical Learning', durationHours: 1.0, objective: 'Model NFT floor liquidity, wash-trading distortion, and creator royalty math.' },
      { phase: 'Practical Exercises', durationHours: 1.25, objective: 'Audit on-chain metadata vs off-chain IPFS/HTTP storage vulnerabilities.' },
      { phase: 'Financial Research', durationHours: 0.75, objective: 'Examine BlackRock BUIDL / tokenized Treasuries and fractional property deeds.' },
      { phase: 'Python & Quantitative Work', durationHours: 1.0, objective: 'Calculate collection illiquidity slippage and bid-ask spread drag in Python.' },
      { phase: 'Revision & Assessment', durationHours: 0.5, objective: 'Clear Day 64 Boss Challenge (>= 75%).' },
    ],
    glossary: [
      {
        term: 'Fungible (ERC-20) vs. Non-Fungible (ERC-721)',
        definition: 'Fungible tokens (1 USDC = 1 USDC) are interchangeable; ERC-721 NFTs assign a unique tokenId on a smart contract for distinct provenance.',
        mechanism: 'Maps unique uint256 tokenIds to owner addresses via ownerOf(tokenId), enabling verifiable digital scarcity and programmable transfers.',
      },
      {
        term: 'On-Chain vs. Off-Chain Metadata',
        definition: 'The tokenId lives on the blockchain, while media/attributes often sit on IPFS or centralized servers pointed to by tokenURI.',
        mechanism: 'If an NFT’s image sits on a centralized HTTP server that shuts down, the owner holds an empty pointer—making IPFS/on-chain SVG critical.',
      },
      {
        term: 'RWA (Real-World Asset) Tokenization',
        definition: 'Representing legal claims on Treasury bills, real estate shares, or carbon credits as verifiable blockchain tokens.',
        mechanism: 'Combines programmable settlement efficiency with off-chain legal enforceability (SPVs, land registries, regulated custodians).',
      },
    ],
    theoreticalSections: [
      {
        heading: '1. Complete History of NFTs: 2014 to Real-World Assets',
        body: [
          'The first NFT ("Quantum" by Kevin McCoy) was minted on the Namecoin blockchain in May 2014. In 2017, Larva Labs launched CryptoPunks on Ethereum, followed by Dapper Labs creating the formal ERC-721 standard for CryptoKitties—which famously congested the entire Ethereum network.',
          'Between 2021 and 2022, speculative JPEGs and metaverse land surged into a classic mania driven by zero-rate liquidity and wash trading, collapsing 80–95% when rates rose. Since 2023, institutional focus shifted toward utility: ERC-1155 gaming assets, verifiable event ticketing, creator IP licensing, and tokenized Real-World Assets (Treasury bills, private credit, and fractional property).',
        ],
        mechanismHighlight: 'Critical Distinction: A smart contract proves token ownership on-chain, but real-world property rights require enforceable legal title outside the blockchain.',
      },
    ],
    workedExamples: [
      {
        title: 'NFT Bid-Ask Illiquidity & Marketplace Fee Drag',
        formula: 'Net Round-Trip Breakeven = Floor / ((1 - MarketplaceFee - RoyaltyFee) × (1 - BidSpread))',
        whyItWorks: 'Unlike stocks with tight 0.05% spreads, NFTs are discrete illiquid assets where selling into the highest instant bid incurs heavy spread + fee drag.',
        inputs: [
          { label: 'Purchase Floor Price', value: '2.00 ETH' },
          { label: 'Marketplace + Royalty Fees', value: '2.5% + 5.0% = 7.5%' },
          { label: 'Instant Bid Discount vs Floor', value: '12.0%' },
        ],
        steps: [
          'Instant bid level if selling immediately: 2.00 × (1 - 0.12) = 1.76 ETH.',
          'Net proceeds after 7.5% combined fees: 1.76 × (1 - 0.075) = 1.628 ETH.',
          'Immediate mark-to-market liquidity loss: (1.628 - 2.00) / 2.00 = -18.6%.',
        ],
        result: 'Immediate Round-Trip Friction = -18.6% (Requires +22.9% floor rise just to break even)',
      },
    ],
    comparativeCases: [
      {
        title: 'Tokenized Property vs. Kenyan Land Registry (Ardhisasa)',
        kenyaContext: 'Digitizing Kenyan land titles via Ardhisasa reduces forged green cards and double-allocation fraud, while CMA-regulated D-REITs/I-REITs already allow fractional real estate ownership.',
        globalContext: 'Global pilots tokenize US Treasuries and commercial buildings on Ethereum/Layer-2s via regulated SPVs, enabling 24/7 atomic settlement.',
        keyTakeaway: 'Blockchain tokens cannot override national land registries—legal title linkage (SPV + statutory registry) is mandatory.',
      },
    ],
    misconceptions: [
      {
        myth: 'Buying an NFT automatically transfers legal copyright of the underlying artwork or physical house.',
        reality: 'Unless explicitly granted in an accompanying license or legal deed, an NFT only grants ownership of the cryptographic token pointer.',
        epistemicStatus: 'Established Principle',
      },
    ],
    practicalAssignment: {
      title: 'Assignment 064: NFT Friction & RWA Legal Audit',
      context: 'Run the Python illiquidity drag calculator and verify what happens when creator royalties vs bid-ask spreads widen.',
      deliverables: [
        'Compute exact break-even price appreciation needed under 10% spread + 5% royalty.',
        'List the 3 legal layers needed to tokenize a Nairobi rental apartment safely.',
      ],
    },
    researchBrief: {
      topic: 'ERC-721 Standards & RWA Tokenization',
      sourcesToConsult: ['Ethereum EIP-721 Specification', 'BCG & ADDX Asset Tokenization Outlook'],
      guidingQuestions: ['Why did wash trading inflate 2021–2022 NFT volume metrics?'],
    },
    pythonModule: {
      title: 'Python Lab 064: Illiquid Asset & NFT Round-Trip Friction',
      explanation: 'Measure the true break-even appreciation required when buying illiquid NFTs or real estate.',
      code: `# Lesson 064: Illiquidity Spread & Fee Drag Calculator
buy_price = 2.0
fees = [0.025, 0.05, 0.075]
bid_discount = 0.12

for f in fees:
    net_exit = buy_price * (1 - bid_discount) * (1 - f)
    drag_pct = ((net_exit - buy_price) / buy_price) * 100
    breakeven_gain = ((buy_price / net_exit) - 1) * 100
    print("Fee:", round(f*100,1), "% -> Exit Drag:", round(drag_pct,1), "% | Breakeven Needed: +", round(breakeven_gain,1), "%")`,
      lineByLine: [
        { lines: 'net_exit = buy_price * (1 - bid_discount) * (1 - f)', meaning: 'Models sequential drag from instant-bid slippage and marketplace/royalty fees.' },
      ],
    },
    assessment: [
      {
        id: 'd64_q1',
        type: 'math',
        prompt: 'You buy an asset at 10 ETH, instant bids sit 15% below floor, and combined fees total 5%. What is your net exit proceeds and immediate percentage drag?',
        expectedConcepts: ['8.075', '-19.25%'],
        modelAnswer: 'Bid = 10 × 0.85 = 8.50 ETH. After 5% fee: 8.50 × 0.95 = 8.075 ETH. Immediate round-trip drag = -19.25%.',
        maxPoints: 35,
      },
      {
        id: 'd64_q2',
        type: 'scenario',
        prompt: 'A promoter claims buying their "Nairobi Land NFT" on a decentralized marketplace gives you legal ownership of a plot in Ruiru without visiting the Lands Ministry or Ardhisasa. Explain the fatal flaw.',
        expectedConcepts: ['statutory title', 'Ardhisasa', 'off-chain legal enforcement'],
        modelAnswer: 'Kenyan land ownership is governed exclusively by statutory title registration under Kenyan land law (Ardhisasa/Ministry of Lands). Without an underlying SPV or statutory title transfer, an on-chain NFT confers zero legal property title.',
        maxPoints: 35,
      },
      {
        id: 'd64_q3',
        type: 'critical_thinking',
        prompt: 'Distinguish ERC-20 fungible tokens from ERC-721 non-fungible tokens and explain why ERC-721 metadata on centralized HTTP servers creates counterparty risk.',
        expectedConcepts: ['unique tokenId', 'off-chain HTTP link rot', 'IPFS'],
        modelAnswer: 'ERC-20 tokens are identical and divisible, whereas ERC-721 assigns unique tokenIds. If metadata/art sits on a private HTTP server rather than on-chain or IPFS, the server host can alter or delete the asset.',
        maxPoints: 30,
      },
    ],
  },

  69: {
    day: 69,
    lessonCode: 'LESSON 069',
    moduleId: 7,
    title: 'Real Estate Finance: Origins, Valuation, Yields & Kenyan Property Law',
    subtitle: 'From ancient Roman deeds and modern REITs to NOI, Cap Rates, DSCR underwriting, and Kenyan due diligence.',
    estimatedHours: 6.5,
    recommendedSim: 'real_estate_analyzer',
    schedule: [
      { phase: 'Theoretical Learning', durationHours: 1.5, objective: 'Understand residential, commercial, industrial & agricultural classes plus Freehold vs 99-yr Leasehold.' },
      { phase: 'Mathematical Learning', durationHours: 1.25, objective: 'Master Gross Yield, OpEx Ratio, NOI, Cap Rate, Cash-on-Cash, and DSCR.' },
      { phase: 'Practical Exercises', durationHours: 1.5, objective: 'Stress-test a Nairobi rental property in the Real Estate Analyzer.' },
      { phase: 'Financial Research', durationHours: 0.75, objective: 'Review Kenyan Stamp Duty (4%/2%), Capital Gains Tax (15%), and Ardhisasa searches.' },
      { phase: 'Python & Quantitative Work', durationHours: 1.0, objective: 'Compute mortgage amortization and positive vs negative leverage.' },
      { phase: 'Revision & Assessment', durationHours: 0.5, objective: 'Clear Day 69 Boss Challenge (>= 75%).' },
    ],
    glossary: [
      {
        term: 'Net Operating Income (NOI)',
        definition: 'Annual effective rental income minus all operating expenses (maintenance, management, insurance, rates), BEFORE mortgage payments and taxes.',
        mechanism: 'Isolates the property’s intrinsic asset profitability independent of how aggressively the buyer financed it with debt.',
      },
      {
        term: 'Capitalization Rate (Cap Rate)',
        definition: 'NOI divided by total property purchase price (or market value).',
        mechanism: 'Measures unlevered property yield. Buying at a Cap Rate below your mortgage interest rate creates "negative leverage."',
      },
      {
        term: 'Debt Service Coverage Ratio (DSCR)',
        definition: 'NOI divided by Annual Mortgage Principal + Interest Payments.',
        mechanism: 'Banks require DSCR ≥ 1.20x–1.25x so rental cash flow comfortably survives minor vacancies or repairs.',
      },
    ],
    theoreticalSections: [
      {
        heading: '1. How Real Estate Evolved & Why Cash Flow Beats Hype',
        body: [
          'Real property was humanity’s earliest collateral asset—from Mesopotamian boundary stones and Roman mortgages (hypotheca) to the 1960 US REIT Act that democratized commercial skyscrapers, and Kenya’s CMA-regulated I-REITs and D-REITs.',
          'Beginners look only at Gross Rent ÷ Price. Professional underwriters look at Net Operating Income after vacancy and operating expenses, compare Cap Rate against the cost of mortgage debt (negative leverage trap when Kenyan mortgages cost 13–15% while urban apartments cap at 6–7%!), and verify statutory title.',
        ],
        mechanismHighlight: 'Golden Rule of Leverage: Debt only boosts Cash-on-Cash Return when Unlevered Cap Rate > Mortgage Constant; otherwise leverage destroys cash flow.',
      },
    ],
    workedExamples: [
      {
        title: 'Full Underwriting: Nairobi 2-Bedroom Apartment',
        formula: 'NOI = EGI - OpEx   |   Cap Rate = NOI / Price   |   DSCR = NOI / Annual Debt Service',
        whyItWorks: 'Separating property operations (NOI) from financing structure reveals whether a property stands on its own merits before adding debt.',
        inputs: [
          { label: 'Acquisition Price', value: 'KES 12,000,000' },
          { label: 'Gross Monthly Rent (8% Vacancy)', value: 'KES 90,000/mo (KES 1,080,000/yr)' },
          { label: 'Operating Expenses (22% EGI)', value: 'Rates, service charge, repairs' },
        ],
        steps: [
          'Effective Gross Income (EGI): 1,080,000 × (1 - 0.08) = KES 993,600.',
          'Operating Expenses (22%): 993,600 × 0.22 = KES 218,592.',
          'Net Operating Income (NOI): 993,600 - 218,592 = KES 775,008.',
          'Cap Rate: 775,008 / 12,000,000 = 6.46% (vs 9.0% Gross Yield).',
        ],
        result: 'NOI = KES 775,008 | Unlevered Cap Rate = 6.46%',
      },
    ],
    comparativeCases: [
      {
        title: 'Kenyan Property Law & Due Diligence vs. US/UK Standards',
        kenyaContext: 'Mandatory checklist: Official Title Search on Ardhisasa, Registry Index Map (RIM) & beacon verification, Land Rates & Rent Clearance Certificates, Spousal Consent (Matrimonial Property Act), Stamp Duty (4% urban / 2% rural), and 15% Capital Gains Tax.',
        globalContext: 'US/UK transactions use standardized Title Insurance policies and Escrow companies to insure buyers against historical chain-of-title defects.',
        keyTakeaway: 'Never pay a deposit before verifying the physical ground beacons against the Registry Index Map and conducting an official search.',
      },
    ],
    misconceptions: [
      {
        myth: 'If rent covers the mortgage payment, a leveraged property is automatically a safe investment.',
        reality: 'Ignoring vacancy, maintenance reserves, stamp duty (4%), legal fees, and rate resets causes cash deficits; Cap Rate below mortgage rate creates negative cash-on-cash leverage.',
        epistemicStatus: 'Established Principle',
      },
    ],
    practicalAssignment: {
      title: 'Assignment 069: Real Estate Stress Test',
      context: 'Use the Real Estate & Kenyan Property Analyzer in Stage 02 to test when mortgage leverage turns negative.',
      deliverables: [
        'Find the minimum monthly rent needed on a KES 12.5M apartment at 13.5% mortgage rate (75% LTV) to achieve DSCR >= 1.20x.',
      ],
    },
    researchBrief: {
      topic: 'Kenyan REITs & Land Statutes',
      sourcesToConsult: ['Kenya Land Registration Act & Stamp Duty Act', 'Nairobi Securities Exchange (NSE) REIT Market Segment'],
      guidingQuestions: ['Why do many Kenyan apartments yield 6–7% while T-bills yield 14–16%?'],
    },
    pythonModule: {
      title: 'Python Lab 069: Property Cap Rate & Negative Leverage Check',
      explanation: 'Compute Effective Gross Income, NOI, Cap Rate, and mortgage spread.',
      code: `# Lesson 069: Real Estate NOI & Cap Rate Underwriting
price = 12000000
monthly_rent = 90000
vacancy = 0.08
opex_ratio = 0.22

egi = (monthly_rent * 12) * (1 - vacancy)
noi = egi * (1 - opex_ratio)
cap_rate = (noi / price) * 100
mortgage_rate = 13.5

print("Effective Gross Income (KES):", round(egi))
print("Net Operating Income (KES):", round(noi))
print("Unlevered Cap Rate:", round(cap_rate, 2), "% | Spread vs Mortgage:", round(cap_rate - mortgage_rate, 2), "%")`,
      lineByLine: [
        { lines: 'cap_rate - mortgage_rate', meaning: 'Negative spread flags negative debt leverage—borrowing costs exceed property operating yield.' },
      ],
    },
    assessment: [
      {
        id: 'd69_q1',
        type: 'math',
        prompt: 'A commercial unit costs KES 20,000,000, collects KES 2,400,000 gross annual rent, loses 10% to vacancy, and spends 20% of EGI on OpEx. Calculate NOI and Cap Rate.',
        expectedConcepts: ['1,728,000', '8.64%'],
        modelAnswer: 'EGI = 2,400,000 × 0.90 = 2,160,000. NOI = 2,160,000 × (1 - 0.20) = KES 1,728,000. Cap Rate = 1,728,000 / 20,000,000 = 8.64%.',
        maxPoints: 35,
      },
      {
        id: 'd69_q2',
        type: 'scenario',
        prompt: 'You plan to buy a KES 15M Nairobi apartment yielding 6.5% Cap Rate using an 80% LTV mortgage at 14.0% interest. Explain financially why your Cash-on-Cash return will be hurt.',
        expectedConcepts: ['negative leverage', 'mortgage rate > cap rate', 'DSCR < 1'],
        modelAnswer: 'Because the cost of debt (14.0%) far exceeds the property’s unlevered Cap Rate (6.5%), adding 80% mortgage debt produces negative leverage—driving DSCR below 1.0x and forcing monthly out-of-pocket cash subsidies.',
        maxPoints: 35,
      },
      {
        id: 'd69_q3',
        type: 'critical_thinking',
        prompt: 'Why is an official title search and Registry Index Map beacon check indispensable before paying a deposit on Kenyan land?',
        expectedConcepts: ['double allocation', 'encumbrances', 'physical boundary mismatch'],
        modelAnswer: 'Official searches reveal prior charges, caveats, or lease expiry, while RIM beacon checks ensure the physical land shown by a broker matches statutory survey coordinates.',
        maxPoints: 30,
      },
    ],
  },

  176: {
    day: 176,
    lessonCode: 'LESSON 176',
    moduleId: 17,
    title: 'Global Financial History: 3000 BCE Ledgers & 1602 VOC Shares to Modern Markets',
    subtitle: 'Tracing every major financial invention across 5,000 years—credit tablets, double-entry accounting, joint-stock exchanges, and central banking.',
    estimatedHours: 6.0,
    recommendedSim: 'financial_flow',
    schedule: [
      { phase: 'Theoretical Learning', durationHours: 1.5, objective: 'Connect Mesopotamian credit (3000 BCE), Medici ledgers (1400s), and the 1602 Dutch East India Company (VOC).' },
      { phase: 'Mathematical Learning', durationHours: 1.0, objective: 'Analyze Tulip Mania (1637) and South Sea Bubble (1720) leverage geometry.' },
      { phase: 'Practical Exercises', durationHours: 1.25, objective: 'Identify repeating crisis patterns across 1637, 1929, 2008, and 2022.' },
      { phase: 'Financial Research', durationHours: 0.75, objective: 'Compare 1944 Bretton Woods gold convertibility with 1971 post-Nixon fiat floating FX.' },
      { phase: 'Python & Quantitative Work', durationHours: 1.0, objective: 'Model historical crash drawdowns and recovery multipliers in Python.' },
      { phase: 'Revision & Assessment', durationHours: 0.5, objective: 'Clear Day 176 Boss Challenge (>= 75%).' },
    ],
    glossary: [
      {
        term: 'Double-Entry Bookkeeping (1494)',
        definition: 'Accounting architecture codified by Luca Pacioli in Venice requiring Assets = Liabilities + Equity on every transaction.',
        mechanism: 'Made multi-branch international banking auditable and laid the foundation for modern corporate balance sheets.',
      },
      {
        term: 'Joint-Stock Limited Liability (1602)',
        definition: 'Dutch East India Company (VOC) innovation pooling permanent public equity shares tradable on the Amsterdam Exchange.',
        mechanism: 'Capped investor downside to initial capital while funding multi-year oceanic voyages too risky for single merchants.',
      },
    ],
    theoreticalSections: [
      {
        heading: '1. Five Millennia of Financial Engineering',
        body: [
          'Every modern instrument is an evolution of a timeless problem. Mesopotamian temples recorded grain loans on clay tablets 5,000 years ago. Florentine Medici bankers pioneered double-entry accounting and bills of exchange in the 1400s. In 1602, Amsterdam created the world’s first permanent stock exchange to trade VOC shares, followed by the Bank of England (1694) inventing sovereign bond-backed central banking.',
          'Whenever leverage and narrative euphoria detach from cash flow—whether 1637 Dutch tulips, 1929 margin stocks, 2008 subprime MBS, or 2021–2022 crypto/NFT bubbles—the exact same deleveraging mathematics unfolds.',
        ],
        mechanismHighlight: 'Historical Constant: Financial instruments change every century; human greed, leverage fragility, and liquidity panics never do.',
      },
    ],
    workedExamples: [
      {
        title: 'Asymmetric Drawdown Recovery Mathematics',
        formula: 'Required Recovery Gain = (1 / (1 - Drawdown)) - 1',
        whyItWorks: 'Losses shrink the capital base, so recovering to par requires a disproportionately larger percentage gain.',
        inputs: [
          { label: 'Crash Drawdowns', value: '-20%, -50%, -80%, -90%' },
        ],
        steps: [
          '-50% crash: 1 / (1 - 0.50) - 1 = +100% gain required to break even.',
          '-80% bubble crash (e.g., 1929 / 2022 altcoins): 1 / 0.20 - 1 = +400% gain required.',
          '-90% crash: +900% gain required just to return to starting principal.',
        ],
        result: '-80% Loss Requires +400% Recovery Gain',
      },
    ],
    comparativeCases: [
      {
        title: 'Crisis Anatomy: 1637 Tulips vs. 2008 Housing vs. 2022 Crypto',
        kenyaContext: 'Kenya’s 1980s–90s indigenous bank failures and 2015–16 Imperial/Chase Bank receiverships reinforced strict CBK liquidity and capital adequacy supervision.',
        globalContext: '2008 Global Financial Crisis exposed hidden off-balance-sheet mortgage leverage and triggered Basel III capital buffers worldwide.',
        keyTakeaway: 'Avoiding catastrophic -70% drawdowns matters far more for long-term compounding than chasing peak bubble upside.',
      },
    ],
    misconceptions: [
      {
        myth: 'Modern technology means "this time is different" and financial bubbles can no longer occur.',
        reality: 'Faster trading apps, social media, and smart contracts accelerate narrative contagion and margin liquidation speed rather than eliminating cycles.',
        epistemicStatus: 'Empirical Regularity',
      },
    ],
    practicalAssignment: {
      title: 'Assignment 176: Drawdown Asymmetry Simulation',
      context: 'Run the Python recovery math script to see why risk management is the foundation of compounding.',
      deliverables: [
        'Calculate recovery gain required after a -65% drawdown.',
      ],
    },
    researchBrief: {
      topic: 'Historical Crises & Bretton Woods',
      sourcesToConsult: ['Kindleberger — Manias, Panics, and Crashes', 'Federal Reserve History — 1929 & 2008 Archives'],
      guidingQuestions: ['What role did margin debt play in both 1929 and 2008?'],
    },
    pythonModule: {
      title: 'Python Lab 176: Drawdown Recovery Asymmetry',
      explanation: 'Verify mathematically how larger percentage losses require exponentially larger gains to recover.',
      code: `# Lesson 176: Drawdown Recovery Asymmetry
drawdowns = [0.10, 0.25, 0.50, 0.75, 0.90]
for d in drawdowns:
    recovery = (1 / (1 - d)) - 1
    print("Drawdown: -", round(d * 100), "% -> Gain Needed to Recover: +", round(recovery * 100, 1), "%")`,
      lineByLine: [
        { lines: 'recovery = (1 / (1 - d)) - 1', meaning: 'Demonstrates non-linear compounding damage from deep capital losses.' },
      ],
    },
    assessment: [
      {
        id: 'd176_q1',
        type: 'math',
        prompt: 'If a speculative portfolio drops 75% during a market bust, what percentage gain is required just to get back to the original starting value?',
        expectedConcepts: ['300%', '1 / 0.25 - 1'],
        modelAnswer: 'Recovery = (1 / (1 - 0.75)) - 1 = 4 - 1 = +300%.',
        maxPoints: 35,
      },
      {
        id: 'd176_q2',
        type: 'scenario',
        prompt: 'What institutional problem did the 1602 Dutch East India Company (VOC) solve by introducing tradable permanent shares on the Amsterdam Stock Exchange?',
        expectedConcepts: ['permanent capital', 'limited liability', 'secondary liquidity'],
        modelAnswer: 'It allowed merchants to pool long-term permanent capital for multi-year ventures while giving investors secondary-market liquidity to exit shares without liquidating the company.',
        maxPoints: 35,
      },
      {
        id: 'd176_q3',
        type: 'critical_thinking',
        prompt: 'Compare the 1944 Bretton Woods monetary system with the post-1971 floating fiat system. Why did the US close the gold window in 1971?',
        expectedConcepts: ['Triffin dilemma', 'gold reserves vs global USD demand', 'fiat floating'],
        modelAnswer: 'Under Bretton Woods, global trade demanded expanding USD supply, but printing more dollars than US gold reserves undermined convertibility (Triffin Dilemma), forcing Nixon to suspend gold redemption in 1971.',
        maxPoints: 30,
      },
    ],
  },
};

