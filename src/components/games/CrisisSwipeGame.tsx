import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { soundFx } from '../../utils/soundFx';
import { RotateCcw, Trophy, AlertTriangle, ArrowLeft, ArrowRight, Shield, Coins, TrendingUp, Award } from 'lucide-react';

interface SwipeChoice {
  label: string;
  delta: { liquidity: number; netWorth: number; solvency: number; reputation: number };
  outcome: string;
}

interface CrisisCard {
  id: string;
  era: string;
  title: string;
  situation: string;
  left: SwipeChoice;
  right: SwipeChoice;
}

const CRISIS_DECKS: Record<string, { label: string; subtitle: string; cards: CrisisCard[] }> = {
  crypto_nft: {
    label: 'Crypto & NFTs (2009–Now)',
    subtitle: 'Navigate Bitcoin halvings, 2017 ERC-721 gas wars, DeFi pools, and exchange collapses.',
    cards: [
      {
        id: 'c1',
        era: '2014 · Mt. Gox Era',
        title: 'Exchange Custody vs. Hardware Keys',
        situation: 'A top crypto exchange offers zero withdrawal fees and 6% bonus yield if you leave 100% of your BTC on their platform.',
        left: {
          label: 'Withdraw to Self-Custody',
          delta: { liquidity: -5, netWorth: 5, solvency: 18, reputation: 8 },
          outcome: 'Smart move. When the exchange halts withdrawals months later, your private keys keep 100% of your coins intact.',
        },
        right: {
          label: 'Leave on Exchange for Yield',
          delta: { liquidity: 5, netWorth: -25, solvency: -30, reputation: -10 },
          outcome: 'Counterparty trap! Exchange insolvency freezes your IOU balance—proving "not your keys, not your coins."',
        },
      },
      {
        id: 'c2',
        era: '2017 · ERC-721 Birth',
        title: 'Off-Chain Server vs. IPFS Metadata',
        situation: 'You are launching a 5,000-piece ERC-721 NFT collection. Storing images on a cheap private web server saves $800 over IPFS/on-chain.',
        left: {
          label: 'Pay for IPFS / On-Chain',
          delta: { liquidity: -8, netWorth: 12, solvency: 10, reputation: 16 },
          outcome: 'Verifiable provenance achieved. Collectors trust the contract because metadata cannot silently disappear.',
        },
        right: {
          label: 'Use Private HTTP Server',
          delta: { liquidity: 5, netWorth: -10, solvency: -8, reputation: -25 },
          outcome: 'Server outage breaks tokenURI links! Buyers realize their NFTs point to 404 error pages.',
        },
      },
      {
        id: 'c3',
        era: '2021 · NFT Royalty Mania',
        title: 'Illiquid Floor Trap',
        situation: 'An NFT collection floor jumps 3x in 48 hours on suspicious wash-trade volume, while instant bid liquidity sits 25% below floor.',
        left: {
          label: 'Audit On-Chain Volume & Pass',
          delta: { liquidity: 12, netWorth: 6, solvency: 14, reputation: 10 },
          outcome: 'Discipline wins. On-chain clustering reveals two wallets trading back and forth before floor collapses 80%.',
        },
        right: {
          label: 'Buy Floor with Borrowed ETH',
          delta: { liquidity: -22, netWorth: -24, solvency: -25, reputation: -10 },
          outcome: 'Spread + 7.5% fee drag plus margin liquidation wipes out equity when instant bids vanish.',
        },
      },
      {
        id: 'c4',
        era: '2022 · Algorithmic Stablecoins',
        title: '20% "Risk-Free" Stablecoin Yield',
        situation: 'An algorithmic stablecoin protocol promises 20% APY backed by a volatile sister token instead of T-Bills.',
        left: {
          label: 'Demand T-Bill Backing Audit',
          delta: { liquidity: 10, netWorth: 8, solvency: 16, reputation: 12 },
          outcome: 'You stay in audited cash/T-Bills. Weeks later, a death spiral de-pegs the algorithmic coin to $0.02.',
        },
        right: {
          label: 'Move Treasury into 20% Pool',
          delta: { liquidity: -25, netWorth: -30, solvency: -32, reputation: -15 },
          outcome: 'Reflexive de-peg wipes out treasury! Remember: if you cannot identify the real cash-flow source of yield, you are the yield.',
        },
      },
      {
        id: 'c5',
        era: '2024–Now · Tokenized RWAs',
        title: 'Nairobi Plot NFT Pitch',
        situation: 'A startup sells "Fractional Land NFTs" without an SPV or Ardhisasa/Ministry of Lands title registration.',
        left: {
          label: 'Require SPV & Statutory Title',
          delta: { liquidity: 5, netWorth: 10, solvency: 12, reputation: 18 },
          outcome: 'Sound legal rigor. Tokenization only confers property rights when anchored to statutory land law.',
        },
        right: {
          label: 'Buy Unregistered Land Token',
          delta: { liquidity: -15, netWorth: -18, solvency: -15, reputation: -18 },
          outcome: 'Zero legal enforceability! On-chain hashes cannot override national land registries.',
        },
      },
    ],
  },
  real_estate: {
    label: 'Real Estate Mogul (Deeds–Now)',
    subtitle: 'Underwrite NOI, Cap Rates, DSCR, negative leverage, and Kenyan title due diligence.',
    cards: [
      {
        id: 're1',
        era: 'Land Acquisition',
        title: 'Cheap Ruiru Plot — Urgent Deposit',
        situation: 'A broker demands a 20% cash deposit today before you conduct an Ardhisasa official search or beacon check.',
        left: {
          label: 'Insist on Search & RIM Check',
          delta: { liquidity: 8, netWorth: 10, solvency: 15, reputation: 15 },
          outcome: 'Official search reveals an existing bank charge and double allocation—saving your capital from fraud.',
        },
        right: {
          label: 'Pay Deposit to Lock Deal',
          delta: { liquidity: -24, netWorth: -25, solvency: -22, reputation: -15 },
          outcome: 'Litigation freeze! Never transfer cash before verifying title, encumbrances, and physical beacons.',
        },
      },
      {
        id: 're2',
        era: 'Debt Underwriting',
        title: 'Negative Leverage Trap',
        situation: 'An urban apartment nets 6.4% Cap Rate after OpEx, while the bank quotes a 14.0% mortgage rate.',
        left: {
          label: 'Pass or Buy All-Cash / Seek 9%+ Cap',
          delta: { liquidity: 10, netWorth: 12, solvency: 16, reputation: 10 },
          outcome: 'Sharp underwriting. You avoid paying 14% debt to earn 6.4% yield and redeploy into higher-cap commercial units.',
        },
        right: {
          label: 'Take 80% Mortgage Anyway',
          delta: { liquidity: -20, netWorth: -16, solvency: -25, reputation: -8 },
          outcome: 'DSCR falls below 0.75x! You bleed monthly cash out-of-pocket to subsidize the bank.',
        },
      },
      {
        id: 're3',
        era: 'Closing Costs',
        title: 'Hidden Transaction Friction',
        situation: 'You budget exactly KES 10M for a KES 10M Nairobi house, forgetting urban Stamp Duty (4%) and legal fees (1.5%).',
        left: {
          label: 'Reserve 6% Closing Buffer',
          delta: { liquidity: -6, netWorth: 10, solvency: 14, reputation: 12 },
          outcome: 'Smooth closing. Title transfers cleanly with zero emergency high-interest bridging loans.',
        },
        right: {
          label: 'Borrow Short-Term at 24% APR',
          delta: { liquidity: -18, netWorth: -14, solvency: -20, reputation: -10 },
          outcome: 'Predatory bridging debt crushes first-year cash flow.',
        },
      },
      {
        id: 're4',
        era: 'REITs vs Direct',
        title: 'Liquid Property Exposure',
        situation: 'You want commercial real estate exposure with KES 300,000 while keeping liquidity.',
        left: {
          label: 'Allocate to Regulated I-REIT',
          delta: { liquidity: 12, netWorth: 10, solvency: 12, reputation: 10 },
          outcome: 'Dividends flow from diversified commercial tenants while exchange shares remain tradable.',
        },
        right: {
          label: 'Speculate on Unserviced Swamp Plot',
          delta: { liquidity: -20, netWorth: -12, solvency: -15, reputation: -8 },
          outcome: 'Zero rental income for 5 years while land rates and opportunity cost compound against you.',
        },
      },
    ],
  },
  finance_history: {
    label: 'Global Finance (3000 BCE–Now)',
    subtitle: 'Survive Tulip Mania (1637), 1602 VOC shares, Bretton Woods (1971), and 2008 subprime.',
    cards: [
      {
        id: 'fh1',
        era: '1602 · Amsterdam',
        title: 'First Joint-Stock Exchange',
        situation: 'Spice ships carry high storm risk. Pool capital via permanent tradable VOC shares or fund a single ship alone?',
        left: {
          label: 'Diversify via VOC Shares',
          delta: { liquidity: 15, netWorth: 14, solvency: 14, reputation: 12 },
          outcome: 'Limited liability plus secondary liquidity lets your capital compound across dozens of voyages.',
        },
        right: {
          label: 'All-In on One Hull Uninsured',
          delta: { liquidity: -18, netWorth: -22, solvency: -25, reputation: -5 },
          outcome: 'Storm wipes out 100% of equity—showing why joint-stock exchanges revolutionized finance.',
        },
      },
      {
        id: 'fh2',
        era: '1637 · Dutch Republic',
        title: 'Tulip Bulb Margin Contracts',
        situation: 'Rare tulip bulbs trade for the price of an Amsterdam canal house on credit futures.',
        left: {
          label: 'Stay Liquid in Silver & Trade Bills',
          delta: { liquidity: 16, netWorth: 8, solvency: 18, reputation: 12 },
          outcome: 'Weeks later, buyers default at auction and prices crash 95%. Cash lets you buy distressed real estate cheap.',
        },
        right: {
          label: 'Buy 10x Leveraged Bulb Futures',
          delta: { liquidity: -25, netWorth: -30, solvency: -30, reputation: -15 },
          outcome: 'Classic mania collapse! Leverage turns a price dip into total bankruptcy.',
        },
      },
      {
        id: 'fh3',
        era: '1971 · Bretton Woods End',
        title: 'Nixon Closes the Gold Window',
        situation: 'USD severs gold convertibility and enters pure floating fiat. Inflation rises toward 10%.',
        left: {
          label: 'Shift from Fixed Cash to Real Assets & TIPS',
          delta: { liquidity: 5, netWorth: 18, solvency: 12, reputation: 14 },
          outcome: 'You protect real purchasing power using the Fisher equation instead of holding melting fiat cash.',
        },
        right: {
          label: 'Hoard 3% Fixed Paper Bonds',
          delta: { liquidity: 8, netWorth: -22, solvency: -10, reputation: -6 },
          outcome: 'Negative real yields silently destroy 40% of your purchasing power over the decade.',
        },
      },
      {
        id: 'fh4',
        era: '2008 · Subprime Crisis',
        title: 'AAA-Rated Mortgage CDOs',
        situation: 'Investment banks package subprime zero-down mortgages into "AAA" CDOs paying +2% over Treasuries.',
        left: {
          label: 'Inspect Underlying Loan Quality & Hold Cash',
          delta: { liquidity: 18, netWorth: 12, solvency: 20, reputation: 16 },
          outcome: 'You spot correlated housing defaults early and survive 2008 to buy blue-chip equities at 50% off.',
        },
        right: {
          label: 'Repo-Borrow 15x to Buy CDOs',
          delta: { liquidity: -30, netWorth: -30, solvency: -35, reputation: -20 },
          outcome: 'Overnight repo margin calls force fire-sale liquidation—just like Lehman Brothers.',
        },
      },
    ],
  },
};

interface Props {
  onEarnXp?: (xp: number) => void;
}

export const CrisisSwipeGame: React.FC<Props> = ({ onEarnXp }) => {
  const [deckKey, setDeckKey] = useState<string>('crypto_nft');
  const [cardIdx, setCardIdx] = useState(0);
  const [meters, setMeters] = useState({ liquidity: 55, netWorth: 55, solvency: 60, reputation: 55 });
  const [lastOutcome, setLastOutcome] = useState<{ text: string; good: boolean } | null>(null);
  const [gameOverReason, setGameOverReason] = useState<string | null>(null);
  const [wonDeck, setWonDeck] = useState(false);

  const deck = CRISIS_DECKS[deckKey];
  const currentCard = deck.cards[cardIdx];

  const resetDeck = (nextKey = deckKey) => {
    soundFx.click();
    setDeckKey(nextKey);
    setCardIdx(0);
    setMeters({ liquidity: 55, netWorth: 55, solvency: 60, reputation: 55 });
    setLastOutcome(null);
    setGameOverReason(null);
    setWonDeck(false);
  };

  const choose = (side: 'left' | 'right') => {
    if (!currentCard || lastOutcome || gameOverReason || wonDeck) return;
    const choice = currentCard[side];

    const clamp = (v: number) => Math.max(0, Math.min(100, v));
    const nextMeters = {
      liquidity: clamp(meters.liquidity + choice.delta.liquidity),
      netWorth: clamp(meters.netWorth + choice.delta.netWorth),
      solvency: clamp(meters.solvency + choice.delta.solvency),
      reputation: clamp(meters.reputation + choice.delta.reputation),
    };

    const netDelta = choice.delta.netWorth + choice.delta.solvency;
    if (netDelta >= 0) soundFx.correct();
    else soundFx.wrong();

    setMeters(nextMeters);
    setLastOutcome({ text: choice.outcome, good: netDelta >= 0 });

    if (nextMeters.liquidity <= 0) setGameOverReason('Post-Mortem Audit: Liquidity hit 0%. You were forced into distressed liquidation.');
    else if (nextMeters.solvency <= 0) setGameOverReason('Post-Mortem Audit: Solvency hit 0%. Debt liabilities exceeded asset coverage.');
    else if (nextMeters.netWorth <= 0) setGameOverReason('Post-Mortem Audit: Net Worth wiped out by unhedged downside.');
  };

  const advanceCard = () => {
    soundFx.click();
    setLastOutcome(null);
    if (cardIdx + 1 < deck.cards.length) {
      setCardIdx((p) => p + 1);
    } else {
      soundFx.victory();
      setWonDeck(true);
      if (onEarnXp) onEarnXp(120);
    }
  };

  return (
    <div className="bg-slate-900 text-slate-100 rounded-xl border border-slate-800 overflow-hidden shadow-lg">
      {/* Top Deck Selector */}
      <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-white">Crisis Swipe — Reigns-Style Financial Survival</h3>
          <p className="text-xs text-slate-400">Balance Liquidity, Net Worth, Solvency &amp; Reputation across real historical dilemmas</p>
        </div>
        <div className="flex flex-wrap gap-1 p-1 bg-slate-800 rounded-lg">
          {Object.entries(CRISIS_DECKS).map(([k, d]) => (
            <button
              key={k}
              onClick={() => resetDeck(k)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                deckKey === k ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Empire Meters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-6 py-4 bg-slate-950/60 border-b border-slate-800 text-xs font-mono">
        {[
          { label: 'Liquidity', val: meters.liquidity, icon: Coins, color: 'bg-blue-500' },
          { label: 'Net Worth', val: meters.netWorth, icon: TrendingUp, color: 'bg-emerald-500' },
          { label: 'Solvency', val: meters.solvency, icon: Shield, color: 'bg-amber-500' },
          { label: 'Reputation', val: meters.reputation, icon: Award, color: 'bg-cyan-500' },
        ].map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5" />
                  {m.label}
                </span>
                <span className="tabular-nums font-semibold">{m.val}%</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full transition-all duration-200 ${m.color}`} style={{ width: `${m.val}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Card Stage */}
      <div className="p-6 sm:p-8 max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {gameOverReason ? (
            <motion.div
              key="gameover"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-xl bg-red-950/50 border border-red-700 text-center space-y-4"
            >
              <AlertTriangle className="w-10 h-10 text-red-400 mx-auto" />
              <h4 className="text-xl font-bold text-white">Bankruptcy / Margin Call</h4>
              <p className="text-sm text-red-100">{gameOverReason}</p>
              <button
                onClick={() => resetDeck()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-500 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Replay Era Deck
              </button>
            </motion.div>
          ) : wonDeck ? (
            <motion.div
              key="won"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-xl bg-emerald-950/50 border border-emerald-700 text-center space-y-4"
            >
              <Trophy className="w-10 h-10 text-amber-400 mx-auto" />
              <h4 className="text-xl font-bold text-white">Era Cleared! +120 Mastery XP</h4>
              <p className="text-sm text-emerald-100">
                You survived all {deck.cards.length} structural crises in {deck.label} with {meters.solvency}% solvency intact.
              </p>
              <button
                onClick={() => resetDeck()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Play Again
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={currentCard.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.16 }}
              className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6"
            >
              <div className="flex items-center justify-between text-xs font-mono text-amber-400">
                <span>{currentCard.era}</span>
                <span>
                  Card {cardIdx + 1} / {deck.cards.length}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-bold text-white">{currentCard.title}</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{currentCard.situation}</p>
              </div>

              {!lastOutcome ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => choose('left')}
                    className="p-4 rounded-xl border border-slate-700 bg-slate-900 hover:border-emerald-500 hover:bg-slate-800 text-left transition-all cursor-pointer flex items-center justify-between gap-2"
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                      <ArrowLeft className="w-4 h-4 text-emerald-400 shrink-0" />
                      {currentCard.left.label}
                    </span>
                  </button>
                  <button
                    onClick={() => choose('right')}
                    className="p-4 rounded-xl border border-slate-700 bg-slate-900 hover:border-amber-500 hover:bg-slate-800 text-left transition-all cursor-pointer flex items-center justify-between gap-2"
                  >
                    <span className="text-xs font-semibold text-white">{currentCard.right.label}</span>
                    <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
                  </button>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`p-4 rounded-xl border space-y-3 ${
                    lastOutcome.good ? 'bg-emerald-950/40 border-emerald-700' : 'bg-amber-950/40 border-amber-700'
                  }`}
                >
                  <p className="text-xs text-slate-100 leading-relaxed">{lastOutcome.text}</p>
                  <button
                    onClick={advanceCard}
                    className="w-full py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 cursor-pointer"
                  >
                    {cardIdx + 1 < deck.cards.length ? 'Next Dilemma Card' : 'Claim Victory Reward'}
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
