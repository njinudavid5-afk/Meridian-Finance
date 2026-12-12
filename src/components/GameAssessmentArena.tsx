import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AssessmentRecord, LessonQuizQuestion } from '../types/curriculum';
import { soundFx } from '../utils/soundFx';
import {
  Shield,
  Zap,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowRight,
  Brain,
  Loader2,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface ChallengeOption {
  label: string;
  isCorrect: boolean;
  explanation: string;
}

interface GameChallengeRound {
  id: string;
  roundTitle: string;
  tag: string;
  prompt: string;
  options: ChallengeOption[];
  points: number;
}

interface Props {
  day: number;
  lessonTitle: string;
  questions: LessonQuizQuestion[];
  existingRecord?: AssessmentRecord;
  onAssessmentComplete: (record: AssessmentRecord) => void;
  onAdvanceDay: () => void;
}

function buildInteractiveRounds(day: number, lessonTitle: string, questions: LessonQuizQuestion[]): GameChallengeRound[] {
  if (day === 1) {
    return [
      {
        id: 'd1_r1',
        roundTitle: 'Round 1 · Fisher Real Yield Strike',
        tag: 'QUANT MATH',
        prompt:
          'A Kenyan 1-Year T-Bill yields 15.5% nominal while annual inflation is 7.2%. What is the EXACT real purchasing-power return?',
        points: 35,
        options: [
          {
            label: '+7.74% (via (1.155 / 1.072) - 1)',
            isCorrect: true,
            explanation:
              'Direct hit. Using the exact Fisher equation (1 + 0.155) / (1 + 0.072) - 1 = 7.74%. Naive subtraction (8.30%) ignores inflation eroding the earned interest.',
          },
          {
            label: '+8.30% (via 15.5% - 7.2%)',
            isCorrect: false,
            explanation:
              'That is the linear approximation—it overstates real return by 0.56% because inflation also erodes the 15.5% interest payout.',
          },
          {
            label: '+22.70% (nominal plus inflation)',
            isCorrect: false,
            explanation:
              'Inflation reduces purchasing power rather than adding to it; you divide by (1 + inflation), never add.',
          },
          {
            label: '+15.50% (nominal equals real for sovereign debt)',
            isCorrect: false,
            explanation:
              'Sovereign T-Bills guarantee nominal cash payout, not real purchasing power after CPI inflation.',
          },
        ],
      },
      {
        id: 'd1_r2',
        roundTitle: 'Round 2 · Sovereign Deficit Crisis Decision',
        tag: 'MACRO STRATEGY',
        prompt:
          'You are Treasury Chief. Domestic private savings fall short of investment (S < I) while the Government runs a large fiscal deficit (G > T). What happens to keep S - I = (G - T) + (X - M) balanced?',
        points: 35,
        options: [
          {
            label: 'Country must import foreign capital (trade deficit) & domestic borrowing rates face upward pressure',
            isCorrect: true,
            explanation:
              'Exact diagnosis. With S - I negative and G - T positive, (X - M) turns negative—requiring foreign capital inflows while heavy sovereign bond issuance crowds out private borrowers.',
          },
          {
            label: 'Commercial banks lower mortgage rates to zero automatically',
            isCorrect: false,
            explanation:
              'Heavy government borrowing competes for scarce savings, pushing interest rates UP rather than down.',
          },
          {
            label: 'The trade balance automatically swings into a massive export surplus',
            isCorrect: false,
            explanation:
              'Solving the identity (X - M) = (S - I) - (G - T) produces a negative number (deficit), not a surplus.',
          },
          {
            label: 'Central bank deletes the deficit from bank balance sheets',
            isCorrect: false,
            explanation:
              'Printing reserves to erase deficits triggers currency depreciation and inflation—the accounting identity still binds.',
          },
        ],
      },
      {
        id: 'd1_r3',
        roundTitle: 'Round 3 · Boss Conviction: Mobile Money vs. Credit',
        tag: 'BOSS DUEL',
        prompt:
          'Kenya has world-leading mobile money velocity via M-Pesa, yet manufacturing SMEs still struggle to get 7-year factory loans. Why?',
        points: 30,
        options: [
          {
            label: 'Payment rails speed up short-term velocity, but factories need long-term maturity transformation & risk underwriting',
            isCorrect: true,
            explanation:
              'Mastery confirmed. Short-term digital wallet floats cannot fund 7-year illiquid factory loans without maturity transformation, collateral verification, and beating risk-free T-Bill yields.',
          },
          {
            label: 'Mobile money reduces the velocity of currency in circulation',
            isCorrect: false,
            explanation:
              'Mobile money actually increases transaction velocity; the bottleneck is long-term credit duration and crowding out.',
          },
          {
            label: 'Factories only accept physical gold coins for machinery',
            isCorrect: false,
            explanation:
              'Modern manufacturing runs on bank credit, leasing, and equity—not physical commodity coinage.',
          },
        ],
      },
    ];
  }

  // Dynamic game rounds generated cleanly from any lesson's 3 assessment questions
  return questions.map((q, idx) => {
    const typeTag = q.type === 'math' ? 'QUANT STRIKE' : q.type === 'scenario' ? 'CRISIS MOVE' : 'BOSS DUEL';
    const shortCorrect = q.modelAnswer.length > 155 ? q.modelAnswer.slice(0, 152) + '...' : q.modelAnswer;
    const distractorA =
      q.type === 'math'
        ? 'Ignore compounding / inflation adjustment and use raw nominal figures directly.'
        : 'Rely on short-term price momentum alone without checking balance-sheet liquidity or risk-free benchmarks.';
    const distractorB =
      q.type === 'math'
        ? 'Multiply the benchmark rate by the horizon linearly without exponential discounting.'
        : 'Assume central bank policy shifts have zero effect on asset multiples or borrowing spreads.';

    // Deterministic rotation of correct slot based on day + idx
    const options: ChallengeOption[] = [
      { label: shortCorrect, isCorrect: true, explanation: q.modelAnswer },
      { label: distractorA, isCorrect: false, explanation: `Not quite — ${q.modelAnswer}` },
      { label: distractorB, isCorrect: false, explanation: `Mechanism check: ${q.modelAnswer}` },
    ];
    const shift = (day + idx) % 3;
    const rotated = [...options.slice(shift), ...options.slice(0, shift)];

    return {
      id: q.id,
      roundTitle: `Round ${idx + 1} · ${lessonTitle}`,
      tag: typeTag,
      prompt: q.prompt,
      points: q.maxPoints,
      options: rotated,
    };
  });
}

export const GameAssessmentArena: React.FC<Props> = ({
  day,
  lessonTitle,
  questions,
  existingRecord,
  onAssessmentComplete,
  onAdvanceDay,
}) => {
  const rounds = useMemo(() => buildInteractiveRounds(day, lessonTitle, questions), [day, lessonTitle, questions]);

  const [phase, setPhase] = useState<'READY' | 'PLAYING' | 'FINISHED'>(existingRecord?.passed ? 'FINISHED' : 'PLAYING');
  const [roundIdx, setRoundIdx] = useState(0);
  const [hp, setHp] = useState(100);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(existingRecord?.score || 0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [weakTopics, setWeakTopics] = useState<string[]>(existingRecord?.weakTopics || []);

  // Optional Professor AI Bonus Duel
  const [bonusMode, setBonusMode] = useState(false);
  const [bonusAnswer, setBonusAnswer] = useState('');
  const [bonusLoading, setBonusLoading] = useState(false);
  const [bonusFeedback, setBonusFeedback] = useState<string | null>(null);

  const currentRound = rounds[roundIdx] || rounds[0];

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundFx.enabled = next;
  };

  const startFreshRun = () => {
    soundFx.click();
    setPhase('PLAYING');
    setRoundIdx(0);
    setHp(100);
    setCombo(0);
    setScore(0);
    setSelectedOpt(null);
    setWeakTopics([]);
    setBonusFeedback(null);
  };

  const handleChooseOption = (optIndex: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIndex);
    const chosen = currentRound.options[optIndex];

    if (chosen.isCorrect) {
      soundFx.correct();
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setScore((prev) => Math.min(100, prev + currentRound.points));
    } else {
      soundFx.wrong();
      setCombo(0);
      setHp((prev) => Math.max(10, prev - 30));
      setWeakTopics((prev) => Array.from(new Set([...prev, currentRound.tag])));
    }
  };

  const handleNextRound = () => {
    soundFx.click();
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((prev) => prev + 1);
      setSelectedOpt(null);
    } else {
      const passed = score >= 75;
      if (passed) soundFx.victory();
      setPhase('FINISHED');
      onAssessmentComplete({
        day,
        lessonTitle,
        score,
        passed,
        completedAt: new Date().toISOString(),
        weakTopics,
        feedbackSummary: passed
          ? `Boss Challenge cleared with ${score}/100 and ${combo}x final combo.`
          : `Scored ${score}/100. Review missed mechanics and retry the Boss Challenge.`,
        answers: {},
      });
    }
  };

  const submitProfessorDuel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bonusAnswer.trim()) return;
    setBonusLoading(true);
    try {
      const res = await fetch('/api/professor/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          day,
          lessonTitle,
          questions: [questions[questions.length - 1]],
          answers: { [questions[questions.length - 1].id]: bonusAnswer },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Professor duel failed.');
      setBonusFeedback(data.overallFeedback || 'Evaluation complete.');
      if (data.passed) soundFx.victory();
    } catch (err: unknown) {
      setBonusFeedback(err instanceof Error ? err.message : 'Could not reach Professor.');
    } finally {
      setBonusLoading(false);
    }
  };

  return (
    <section className="bg-slate-900 text-slate-100 rounded-xl overflow-hidden border border-slate-800 shadow-lg">
      {/* Game HUD Top Bar */}
      <div className="px-6 py-4 bg-slate-950/70 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Trophy className="w-5 h-5 text-amber-400" />
          <div>
            <h3 className="text-base font-semibold text-white">Day {day} Boss Challenge</h3>
            <p className="text-xs text-slate-400">Clear ≥75 pts across 3 tactical rounds to unlock Day {day + 1}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-mono tabular-nums">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Capital HP:</span>
            <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-200 ${hp > 50 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                style={{ width: `${hp}%` }}
              />
            </div>
            <span>{hp}%</span>
          </div>

          <div className="flex items-center gap-1.5 text-amber-300">
            <Zap className="w-4 h-4" />
            <span>Combo: {combo}x</span>
          </div>

          <div className="text-blue-300 font-semibold">Score: {score}/100</div>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? 'Mute game audio' : 'Enable game audio'}
            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Arena Stage */}
      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {phase === 'PLAYING' && (
            <motion.div
              key={currentRound.id}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>
                  {currentRound.roundTitle} · {currentRound.tag}
                </span>
                <span>
                  Round {roundIdx + 1} / {rounds.length} · +{currentRound.points} XP
                </span>
              </div>

              <h4 className="text-lg sm:text-xl font-semibold text-white leading-snug">{currentRound.prompt}</h4>

              <div className="grid grid-cols-1 gap-3">
                {currentRound.options.map((opt, idx) => {
                  const isChosen = selectedOpt === idx;
                  const revealed = selectedOpt !== null;
                  let btnStyle = 'bg-slate-800/80 border-slate-700 hover:border-blue-500 hover:bg-slate-800 text-slate-100';
                  if (revealed) {
                    if (opt.isCorrect) {
                      btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-100';
                    } else if (isChosen && !opt.isCorrect) {
                      btnStyle = 'bg-red-950/80 border-red-500 text-red-100';
                    } else {
                      btnStyle = 'bg-slate-900/50 border-slate-800 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={revealed}
                      onClick={() => handleChooseOption(idx)}
                      className={`text-left p-4 rounded-xl border transition-all flex items-start justify-between gap-3 cursor-pointer disabled:cursor-default ${btnStyle}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-950/60 border border-slate-700 shrink-0 mt-0.5">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-sm leading-relaxed">{opt.label}</span>
                      </div>
                      {revealed && opt.isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                      {revealed && isChosen && !opt.isCorrect && <XCircle className="w-5 h-5 text-red-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-slate-950/80 border border-slate-700 flex flex-wrap items-center justify-between gap-4"
                >
                  <p className="text-xs text-slate-200 leading-relaxed max-w-2xl">
                    {currentRound.options[selectedOpt].explanation}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextRound}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors cursor-pointer shrink-0"
                  >
                    <span>{roundIdx + 1 < rounds.length ? 'Next Round' : 'Finish Challenge'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {phase === 'FINISHED' && (
            <motion.div
              key="finished"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl bg-slate-950 border border-slate-800">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-amber-400">
                    {score >= 75 ? 'VICTORY · MASTERY UNLOCKED' : 'RETRY REQUIRED · CAPITAL DAMAGED'}
                  </div>
                  <h4 className="text-2xl font-bold text-white">
                    Final Score: {score} / 100
                  </h4>
                  <p className="text-xs text-slate-400">
                    {score >= 75
                      ? `You earned +${100 + Math.round(score * 0.5)} Mastery XP and unlocked Day ${day + 1}.`
                      : 'You need at least 75 points to advance. Replay the Boss Challenge to lock in the mechanics.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={startFreshRun}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg border border-slate-700 bg-slate-800 text-white hover:bg-slate-700 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Replay Challenge
                  </button>
                  {score >= 75 && day < 180 && (
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.click();
                        onAdvanceDay();
                      }}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
                    >
                      <span>Start Day {day + 1}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Optional AI Professor Duel for Bonus Depth */}
              <div className="border-t border-slate-800 pt-5 space-y-3">
                <button
                  type="button"
                  onClick={() => setBonusMode((p) => !p)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 hover:text-blue-300 cursor-pointer"
                >
                  <Brain className="w-4 h-4" />
                  <span>{bonusMode ? 'Hide Optional Professor Duel' : 'Optional: Enter Professor AI Duel (Pitch Your Own Argument)'}</span>
                </button>

                {bonusMode && (
                  <form onSubmit={submitProfessorDuel} className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                    <p className="text-xs text-slate-300">{questions[questions.length - 1]?.prompt}</p>
                    <textarea
                      rows={3}
                      value={bonusAnswer}
                      onChange={(e) => setBonusAnswer(e.target.value)}
                      placeholder="Write your own economic defense to challenge the Professor..."
                      className="w-full p-3 text-xs bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="submit"
                      disabled={bonusLoading || !bonusAnswer.trim()}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 cursor-pointer"
                    >
                      {bonusLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      Challenge Professor
                    </button>
                    {bonusFeedback && (
                      <p className="text-xs text-emerald-300 bg-emerald-950/40 p-3 rounded border border-emerald-800">
                        {bonusFeedback}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
