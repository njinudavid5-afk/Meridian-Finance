import React, { useMemo, useState } from 'react';
import { MODULES } from '../data/curriculumCatalog';
import { FLAGSHIP_LESSONS } from '../data/flagshipLessons';
import { getInitialLessonForDay } from '../data/lessonFallbackBuilder';
import { AssessmentRecord, FullLessonContent, LearnerProgress } from '../types/curriculum';
import { FinancialFlowSimulator } from './simulations/FinancialFlowSimulator';
import { InteractiveMarketLabs } from './simulations/InteractiveMarketLabs';
import { PythonQuantLab } from './simulations/PythonQuantLab';
import { GameAssessmentArena } from './GameAssessmentArena';
import { soundFx } from '../utils/soundFx';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Calculator,
  Globe,
  Code2,
  Trophy,
  Zap,
  RotateCw,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  day: number;
  progress: LearnerProgress;
  expandedCache: Record<number, FullLessonContent>;
  onSaveExpandedLesson: (day: number, content: FullLessonContent) => void;
  onSelectDay: (day: number) => void;
  onAssessmentComplete: (record: AssessmentRecord) => void;
  onMarkPracticalDone: (day: number) => void;
}

type QuestStage = 'briefing' | 'simulator' | 'math' | 'cases' | 'python' | 'boss';

const STAGES: { id: QuestStage; num: string; label: string }[] = [
  { id: 'briefing', num: '01', label: 'Intel & Flip Cards' },
  { id: 'simulator', num: '02', label: 'Live System Sim' },
  { id: 'math', num: '03', label: 'Formula Forge' },
  { id: 'cases', num: '04', label: 'Kenya vs Global' },
  { id: 'python', num: '05', label: 'Python Mission' },
  { id: 'boss', num: '06', label: 'Boss Challenge' },
];

export const LessonWorkspace: React.FC<Props> = ({
  day,
  progress,
  expandedCache,
  onSaveExpandedLesson,
  onSelectDay,
  onAssessmentComplete,
  onMarkPracticalDone,
}) => {
  const [stage, setStage] = useState<QuestStage>('briefing');
  const [visitedStages, setVisitedStages] = useState<QuestStage[]>(['briefing']);
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [expanding, setExpanding] = useState(false);
  const [expandError, setExpandError] = useState<string | null>(null);

  const lesson: FullLessonContent = useMemo(() => {
    if (expandedCache[day]) return expandedCache[day];
    return getInitialLessonForDay(day);
  }, [day, expandedCache]);

  const moduleDef = MODULES.find((m) => m.id === lesson.moduleId) || MODULES[0];
  const isPreAuthored = Boolean(FLAGSHIP_LESSONS[day]) || Boolean(expandedCache[day]);
  const isPracticalDone = progress.completedPracticalDays.includes(day);
  const existingAssessment = progress.assessments[day];
  const isCleared = progress.completedDays.includes(day);

  const goStage = (next: QuestStage) => {
    soundFx.click();
    setStage(next);
    setVisitedStages((prev) => (prev.includes(next) ? prev : [...prev, next]));
  };

  const toggleCard = (idx: number) => {
    soundFx.click();
    setFlippedCards((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleExpandSeminar = async () => {
    setExpanding(true);
    setExpandError(null);
    try {
      const res = await fetch('/api/professor/lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          day,
          title: lesson.title,
          moduleTitle: moduleDef.title,
          moduleSummary: moduleDef.summary,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to expand seminar.');

      const merged: FullLessonContent = {
        ...lesson,
        subtitle: data.subtitle || lesson.subtitle,
        glossary: data.glossary?.length ? data.glossary : lesson.glossary,
        theoreticalSections: data.theoreticalSections?.length ? data.theoreticalSections : lesson.theoreticalSections,
        workedExamples: data.workedExamples?.length ? data.workedExamples : lesson.workedExamples,
        comparativeCases: data.comparativeCases?.length ? data.comparativeCases : lesson.comparativeCases,
        misconceptions: data.misconceptions?.length ? data.misconceptions : lesson.misconceptions,
        practicalAssignment: data.practicalAssignment?.title ? data.practicalAssignment : lesson.practicalAssignment,
        researchBrief: data.researchBrief?.topic ? data.researchBrief : lesson.researchBrief,
        pythonModule: data.pythonModule?.code ? data.pythonModule : lesson.pythonModule,
        assessment: data.assessment?.length ? data.assessment : lesson.assessment,
      };
      onSaveExpandedLesson(day, merged);
    } catch (err: unknown) {
      setExpandError(err instanceof Error ? err.message : 'Unable to expand lesson.');
    } finally {
      setExpanding(false);
    }
  };

  const stageIndex = STAGES.findIndex((s) => s.id === stage);

  return (
    <motion.div
      key={day}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className="space-y-6"
    >
      {/* Game Quest Header HUD */}
      <header className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs font-mono text-slate-500">
            <span>Day {lesson.day} of 180</span>
            <span aria-hidden="true"> · </span>
            <span>{lesson.lessonCode}</span>
            <span aria-hidden="true"> · </span>
            <span>
              Module {String(moduleDef.id).padStart(2, '0')}: {moduleDef.title}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-700">
              <Zap className="w-3.5 h-3.5" />
              <span className="tabular-nums">{progress.xp.toLocaleString()} XP</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => day > 1 && onSelectDay(day - 1)}
                disabled={day <= 1}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Prev
              </button>
              <button
                onClick={() => day < 180 && onSelectDay(day + 1)}
                disabled={day >= 180}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight text-balance">
              {lesson.title}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">{lesson.subtitle}</p>
          </div>

          {isCleared && (
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
              <span>Day {day} Cleared ({existingAssessment?.score ?? 100}%)</span>
            </div>
          )}
        </div>

        {/* Dynamic Expansion Banner for non-preauthored days */}
        {!isPreAuthored && (
          <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-lg flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-700 max-w-2xl">
              <strong className="text-slate-900">Unlock Full Mission Intel:</strong> Generate deep theory, worked calculations, and Kenya/global scenarios for Day {day}.
            </div>
            <button
              onClick={handleExpandSeminar}
              disabled={expanding}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-60 cursor-pointer shrink-0"
            >
              {expanding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              {expanding ? 'Building Mission...' : 'Expand Full Quest Intel'}
            </button>
          </div>
        )}

        {expandError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{expandError}</span>
          </div>
        )}

        {/* 6-Stage Quest Stepper Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2 border-t border-slate-100">
          {STAGES.map((st) => {
            const active = stage === st.id;
            const visited = visitedStages.includes(st.id);
            const isBoss = st.id === 'boss';
            return (
              <button
                key={st.id}
                onClick={() => goStage(st.id)}
                className={`text-left px-3 py-2.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? isBoss
                      ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                      : 'bg-blue-700 border-blue-700 text-white shadow-sm'
                    : visited
                    ? 'bg-slate-50 border-slate-300 text-slate-800 hover:border-blue-400'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <div className="min-w-0">
                  <div className={`text-[10px] font-mono ${active ? 'text-blue-200' : 'text-slate-400'}`}>STAGE {st.num}</div>
                  <div className="text-xs font-semibold truncate">{st.label}</div>
                </div>
                {isBoss ? (
                  <Trophy className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-amber-300' : 'text-amber-500'}`} />
                ) : visited && !active ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                ) : null}
              </button>
            );
          })}
        </div>
      </header>

      {/* Active Quest Stage Viewport */}
      <AnimatePresence mode="wait">
        {stage === 'briefing' && (
          <motion.section
            key="briefing"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-slate-900">
                <BookOpen className="w-5 h-5 text-blue-700" />
                <h2 className="text-xl font-semibold">Stage 01 · Interactive Concept Deck &amp; Mechanisms</h2>
              </div>
              <span className="text-xs text-slate-500">Click any concept card to flip &amp; reveal its hidden mechanism</span>
            </div>

            {/* Interactive Flip Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lesson.glossary.map((item, idx) => {
                const flipped = Boolean(flippedCards[idx]);
                return (
                  <motion.button
                    key={idx}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => toggleCard(idx)}
                    className={`text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between min-h-[168px] ${
                      flipped
                        ? 'bg-slate-900 border-slate-800 text-slate-100'
                        : 'bg-[#FAFBFD] border-slate-200 hover:border-blue-400 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className={flipped ? 'text-amber-400' : 'text-blue-700'}>
                        {flipped ? 'UNDERLYING MECHANISM' : 'CONCEPT CARD'}
                      </span>
                      <RotateCw className={`w-3.5 h-3.5 ${flipped ? 'text-slate-400' : 'text-slate-400'}`} />
                    </div>

                    <div className="my-2">
                      <h3 className={`text-base font-semibold ${flipped ? 'text-white' : 'text-slate-900'}`}>{item.term}</h3>
                      <p className={`text-xs mt-1.5 leading-relaxed ${flipped ? 'text-slate-200' : 'text-slate-600'}`}>
                        {flipped ? item.mechanism : item.definition}
                      </p>
                    </div>

                    <span className={`text-[11px] font-medium ${flipped ? 'text-blue-300' : 'text-blue-700'}`}>
                      {flipped ? 'Tap to show definition' : 'Tap to reveal mechanism'}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Digestible Briefing Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              {lesson.theoreticalSections.map((sec, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-slate-900">{sec.heading}</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">{sec.body[0]}</p>
                    {sec.body[1] && <p className="text-xs text-slate-600 leading-relaxed">{sec.body[1]}</p>}
                  </div>
                  <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs text-blue-900 font-medium leading-relaxed">
                    {sec.mechanismHighlight}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {stage === 'simulator' && (
          <motion.section
            key="simulator"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            {lesson.recommendedSim === 'financial_flow' ? (
              <FinancialFlowSimulator />
            ) : (
              <InteractiveMarketLabs activeLab={lesson.recommendedSim} />
            )}

            <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <h3 className="text-sm font-semibold text-slate-900">{lesson.practicalAssignment.title}</h3>
                <p className="text-xs text-slate-600">{lesson.practicalAssignment.deliverables[0]}</p>
              </div>
              <button
                onClick={() => {
                  soundFx.correct();
                  onMarkPracticalDone(day);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isPracticalDone
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {isPracticalDone ? 'Simulation Mission Logged (+25 XP)' : 'Complete Simulation Mission (+25 XP)'}
              </button>
            </div>
          </motion.section>
        )}

        {stage === 'math' && (
          <motion.section
            key="math"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center gap-2 text-slate-900">
              <Calculator className="w-5 h-5 text-blue-700" />
              <h2 className="text-xl font-semibold">Stage 03 · Formula Forge &amp; Worked Proofs</h2>
            </div>

            <div className="space-y-5">
              {lesson.workedExamples.map((ex, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-[#FAFBFD] border border-slate-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-slate-900">{ex.title}</h3>
                    <span className="text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
                      {ex.result}
                    </span>
                  </div>
                  <div className="p-3.5 bg-slate-900 text-amber-300 font-mono text-sm rounded-lg overflow-x-auto">
                    {ex.formula}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Why it works:</strong> {ex.whyItWorks}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-2">
                      <div className="text-xs font-semibold text-slate-500">Inputs</div>
                      {ex.inputs.map((inp, iIdx) => (
                        <div key={iIdx} className="flex justify-between text-xs border-b border-slate-100 pb-1 last:border-b-0">
                          <span className="text-slate-600">{inp.label}</span>
                          <span className="font-mono font-medium text-slate-900 tabular-nums">{inp.value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-1.5">
                      <div className="text-xs font-semibold text-slate-500">Calculation Steps</div>
                      <ol className="text-xs text-slate-700 space-y-1.5 list-decimal list-inside">
                        {ex.steps.map((st, sIdx) => (
                          <li key={sIdx}>{st}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {stage === 'cases' && (
          <motion.section
            key="cases"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center gap-2 text-slate-900">
              <Globe className="w-5 h-5 text-blue-700" />
              <h2 className="text-xl font-semibold">Stage 04 · Kenya &amp; Global Intel + Myth Buster</h2>
            </div>

            {lesson.comparativeCases.map((c, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-[#FAFBFD] border border-slate-200 space-y-2">
                  <div className="text-xs font-mono text-emerald-700 font-semibold">KENYA MARKET LENS</div>
                  <h3 className="text-sm font-semibold text-slate-900">{c.title}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{c.kenyaContext}</p>
                </div>
                <div className="p-5 rounded-xl bg-[#FAFBFD] border border-slate-200 space-y-2">
                  <div className="text-xs font-mono text-blue-700 font-semibold">GLOBAL BENCHMARK</div>
                  <h3 className="text-sm font-semibold text-slate-900">{c.title}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{c.globalContext}</p>
                </div>
              </div>
            ))}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {lesson.misconceptions.map((m, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2 text-xs">
                  <div className="font-mono text-[11px] text-slate-500">{m.epistemicStatus}</div>
                  <p className="text-red-800 font-medium">Myth: {m.myth}</p>
                  <p className="text-slate-800 leading-relaxed">Reality: {m.reality}</p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {stage === 'python' && (
          <motion.section
            key="python"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-slate-900">
              <Code2 className="w-5 h-5 text-blue-700" />
              <h2 className="text-xl font-semibold">Stage 05 · Python Quantitative Code Mission</h2>
            </div>
            <PythonQuantLab
              initialCode={lesson.pythonModule.code}
              title={lesson.pythonModule.title}
              explanation={lesson.pythonModule.explanation}
              lineByLine={lesson.pythonModule.lineByLine}
            />
          </motion.section>
        )}

        {stage === 'boss' && (
          <motion.section
            key="boss"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
          >
            <GameAssessmentArena
              day={day}
              lessonTitle={lesson.title}
              questions={lesson.assessment}
              existingRecord={existingAssessment}
              onAssessmentComplete={onAssessmentComplete}
              onAdvanceDay={() => onSelectDay(Math.min(180, day + 1))}
            />
          </motion.section>
        )}
      </AnimatePresence>

      {/* Bottom Stage Navigation Bar */}
      <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-5 py-3.5">
        <button
          type="button"
          disabled={stageIndex <= 0}
          onClick={() => stageIndex > 0 && goStage(STAGES[stageIndex - 1].id)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          Previous Stage
        </button>

        <span className="text-xs font-mono text-slate-500 tabular-nums">
          Stage {stageIndex + 1} / {STAGES.length}
        </span>

        {stageIndex + 1 < STAGES.length ? (
          <button
            type="button"
            onClick={() => goStage(STAGES[stageIndex + 1].id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
          >
            <span>Next: {STAGES[stageIndex + 1].label}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <span className="text-xs font-semibold text-amber-700">Final Boss Stage</span>
        )}
      </div>
    </motion.div>
  );
};
