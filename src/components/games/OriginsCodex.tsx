import React, { useState } from 'react';
import { ArrowRight, History } from 'lucide-react';

interface OriginMilestone {
  era: string;
  category: 'Finance' | 'Real Estate' | 'Crypto & NFTs';
  title: string;
  mechanism: string;
  targetDay: number;
}

const TIMELINE_EVENTS: OriginMilestone[] = [
  {
    era: '3000 BCE',
    category: 'Finance',
    title: 'Mesopotamian Clay Debt Ledgers',
    mechanism: 'Credit & accounting ledgers predated physical coins; temples recorded grain debts and settled net balances at harvest.',
    targetDay: 2,
  },
  {
    era: '200 BCE – 400 CE',
    category: 'Real Estate',
    title: 'Roman Hypotheca & Land Deeds',
    mechanism: 'Early statutory land registries and non-possessory mortgages allowed owners to pledge land collateral without losing tenancy.',
    targetDay: 69,
  },
  {
    era: '1400s – 1494',
    category: 'Finance',
    title: 'Medici Banking & Double-Entry Bookkeeping',
    mechanism: 'Luca Pacioli codified Assets = Liabilities + Equity, enabling cross-border letters of credit and auditable banks.',
    targetDay: 176,
  },
  {
    era: '1602',
    category: 'Finance',
    title: 'Amsterdam Stock Exchange (VOC)',
    mechanism: 'World’s first permanent public equity market pooling limited-liability capital for oceanic trade voyages.',
    targetDay: 33,
  },
  {
    era: '1637 & 1694',
    category: 'Finance',
    title: 'Tulip Mania Bubble & Bank of England',
    mechanism: '1637 exposed leveraged futures manias; 1694 pioneered sovereign bond-backed central banking.',
    targetDay: 176,
  },
  {
    era: '1944 & 1971',
    category: 'Finance',
    title: 'Bretton Woods to Pure Fiat & Floating FX',
    mechanism: '1944 pegged currencies to USD/Gold; 1971 Nixon Shock ended gold convertibility, launching modern floating Forex.',
    targetDay: 46,
  },
  {
    era: '1960 – Present',
    category: 'Real Estate',
    title: 'REITs, Kenyan Land Law & Ardhisasa',
    mechanism: 'REITs securitized commercial buildings into liquid shares; Kenya modernized Freehold/99-yr Leasehold titles and digital Ardhisasa searches.',
    targetDay: 69,
  },
  {
    era: '1983 – 1998',
    category: 'Crypto & NFTs',
    title: 'DigiCash, Hashcash & Cypherpunk Roots',
    mechanism: 'David Chaum (blind signatures) and Adam Back (CPU Proof-of-Work) built the cryptographic primitives behind digital cash.',
    targetDay: 57,
  },
  {
    era: '2008 – 2009',
    category: 'Crypto & NFTs',
    title: 'Bitcoin Whitepaper & Genesis Block',
    mechanism: 'Solved double-spending via decentralized Proof-of-Work and capped issuance at 21M BTC.',
    targetDay: 57,
  },
  {
    era: '2014 – 2017',
    category: 'Crypto & NFTs',
    title: 'Ethereum, Quantum (2014) & ERC-721 NFTs',
    mechanism: 'Programmable smart contracts enabled Namecoin’s Quantum, CryptoPunks, and Dapper’s ERC-721 non-fungible token standard.',
    targetDay: 64,
  },
  {
    era: '2020 – Present',
    category: 'Crypto & NFTs',
    title: 'DeFi AMMs, L2 Rollups & RWA Tokenization',
    mechanism: 'Uniswap automated liquidity pools, Layer-2 scaling, and tokenized Treasury bills / fractional real estate bridge TradFi and Web3.',
    targetDay: 64,
  },
];

interface Props {
  onSelectDay: (day: number) => void;
}

export const OriginsCodex: React.FC<Props> = ({ onSelectDay }) => {
  const [filter, setFilter] = useState<'ALL' | 'Finance' | 'Real Estate' | 'Crypto & NFTs'>('ALL');

  const visible = filter === 'ALL' ? TIMELINE_EVENTS : TIMELINE_EVENTS.filter((e) => e.category === filter);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <History className="w-5 h-5 text-blue-700" />
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Complete Origins Codex (3000 BCE – Present)</h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Trace every major evolution across Finance, Real Estate, Cryptocurrency, and NFTs from day one.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
          {(['ALL', 'Finance', 'Real Estate', 'Crypto & NFTs'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                filter === cat ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat === 'ALL' ? 'All Epochs' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((ev, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-[#FAFBFD] border border-slate-200 flex flex-col justify-between gap-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-blue-700 font-semibold">{ev.era}</span>
                <span className="text-slate-500">{ev.category}</span>
              </div>
              <h3 className="text-sm font-semibold text-slate-900">{ev.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{ev.mechanism}</p>
            </div>
            <button
              onClick={() => onSelectDay(ev.targetDay)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline cursor-pointer pt-1"
            >
              <span>Play Day {ev.targetDay} Seminar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
