import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ALL_DAYS, MODULES } from './data/curriculumCatalog';
import { getInitialLessonForDay } from './data/lessonFallbackBuilder';
import { AssessmentRecord, FullLessonContent, LearnerProgress } from './types/curriculum';
import { CategoryLearnHub } from './components/CategoryLearnHub';
import { CategoryPlayHub } from './components/CategoryPlayHub';
import { CategorySimulateHub } from './components/CategorySimulateHub';
import { CategoryArchiveHub } from './components/CategoryArchiveHub';
import { LessonWorkspace } from './components/LessonWorkspace';
import { ProfessorDrawer } from './components/ProfessorDrawer';
import { ChevronLeft } from 'lucide-react';

type ViewMode = 'learn' | 'quest' | 'play' | 'simulate' | 'archive';

const STORAGE_KEY = 'meridian_finance_academy_progress_v1';
const EXPANDED_CACHE_KEY = 'meridian_finance_academy_expanded_v1';

const DEFAULT_PROGRESS: LearnerProgress = {
  currentDay: 1,
  unlockedMaxDay: 1,
  xp: 0,
  streakDays: 1,
  completedDays: [],
  assessments: {},
  weakAreas: [],
  completedPracticalDays: [],
  completedCapstones: [],
  capstoneNotes: {},
  skills: {
    macro_banking: 5,
    equities_valuation: 0,
    real_estate_credit: 0,
    fx_derivatives: 0,
    quant_python: 5,
    risk_regulation: 0,
  },
};

export default function App() {
  const [view, setView] = useState<ViewMode>('learn');
  const [professorOpen, setProfessorOpen] = useState(false);

  const [progress, setProgress] = useState<LearnerProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
    } catch {
      // Fallback cleanly to default progress
    }
    return DEFAULT_PROGRESS;
  });

  const [expandedCache, setExpandedCache] = useState<Record<number, FullLessonContent>>(() => {
    try {
      const saved = localStorage.getItem(EXPANDED_CACHE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage error
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(EXPANDED_CACHE_KEY, JSON.stringify(expandedCache));
    } catch {
      // ignore storage quota errors
    }
  }, [expandedCache]);

  const activeDaySummary = ALL_DAYS.find((d) => d.day === progress.currentDay) || ALL_DAYS[0];
  const activeModule = MODULES.find((m) => m.id === activeDaySummary.moduleId) || MODULES[0];
  const activeLessonTitle = expandedCache[progress.currentDay]?.title || getInitialLessonForDay(progress.currentDay).title;

  const handleSelectDay = (day: number) => {
    setProgress((prev) => ({ ...prev, currentDay: day }));
    setView('quest');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEarnXp = (xpGain: number) => {
    setProgress((prev) => ({ ...prev, xp: prev.xp + xpGain }));
  };

  const handleAssessmentComplete = (record: AssessmentRecord) => {
    setProgress((prev) => {
      const wasAlreadyPassed = prev.completedDays.includes(record.day);
      const nextCompleted = record.passed && !wasAlreadyPassed ? [...prev.completedDays, record.day] : prev.completedDays;
      const nextUnlocked = record.passed ? Math.max(prev.unlockedMaxDay, Math.min(180, record.day + 1)) : prev.unlockedMaxDay;
      const xpGain = record.passed && !wasAlreadyPassed ? 100 + Math.round(record.score * 0.5) : 15;

      const dayMod = MODULES.find((m) => record.day >= m.dayStart && record.day <= m.dayEnd) || MODULES[0];
      const nextSkills = { ...prev.skills };
      if (record.passed && !wasAlreadyPassed) {
        nextSkills[dayMod.pillar] = Math.min(100, (nextSkills[dayMod.pillar] || 0) + 6);
      }

      const mergedWeak = new Set(prev.weakAreas);
      if (record.score >= 90) {
        record.weakTopics.forEach((t) => mergedWeak.delete(t));
      } else {
        record.weakTopics.forEach((t) => mergedWeak.add(t));
      }

      return {
        ...prev,
        xp: prev.xp + xpGain,
        unlockedMaxDay: nextUnlocked,
        completedDays: nextCompleted,
        assessments: { ...prev.assessments, [record.day]: record },
        weakAreas: Array.from(mergedWeak).slice(0, 12),
        skills: nextSkills,
      };
    });
  };

  const handleMarkPracticalDone = (day: number) => {
    setProgress((prev) => {
      if (prev.completedPracticalDays.includes(day)) return prev;
      return {
        ...prev,
        xp: prev.xp + 25,
        completedPracticalDays: [...prev.completedPracticalDays, day],
      };
    });
  };

  const handleToggleCapstone = (capId: string) => {
    setProgress((prev) => {
      const exists = prev.completedCapstones.includes(capId);
      return {
        ...prev,
        xp: exists ? Math.max(0, prev.xp - 200) : prev.xp + 200,
        completedCapstones: exists
          ? prev.completedCapstones.filter((id) => id !== capId)
          : [...prev.completedCapstones, capId],
      };
    });
  };

  const handleSaveExpandedLesson = (day: number, content: FullLessonContent) => {
    setExpandedCache((prev) => ({ ...prev, [day]: content }));
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0F172A]">
        {/* Strict 3-Zone Top Navigation Bar: Brand — 4 Clear Categories — Ask Professor */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
            <button
              onClick={() => setView('learn')}
              className="text-lg font-display font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Meridian Finance Academy
            </button>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
              <button
                onClick={() => setView('learn')}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 border-b-2 ${
                  view === 'learn' || view === 'quest'
                    ? 'text-slate-900 border-blue-700'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                Learn
              </button>
              <button
                onClick={() => setView('play')}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 border-b-2 ${
                  view === 'play'
                    ? 'text-slate-900 border-blue-700'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                Play
              </button>
              <button
                onClick={() => setView('simulate')}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 border-b-2 ${
                  view === 'simulate'
                    ? 'text-slate-900 border-blue-700'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                Simulate
              </button>
              <button
                onClick={() => setView('archive')}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 border-b-2 ${
                  view === 'archive'
                    ? 'text-slate-900 border-blue-700'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                Archive &amp; Capstones
              </button>
            </nav>

            <div className="shrink-0">
              <button
                onClick={() => setProfessorOpen(true)}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ask Professor
              </button>
            </div>
          </div>

          <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto text-xs font-medium">
            {[
              { id: 'learn', label: 'Learn' },
              { id: 'play', label: 'Play' },
              { id: 'simulate', label: 'Simulate' },
              { id: 'archive', label: 'Archive' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id as ViewMode)}
                className={`px-3 py-1 rounded whitespace-nowrap shrink-0 ${
                  view === item.id || (item.id === 'learn' && view === 'quest')
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {view === 'learn' && <CategoryLearnHub progress={progress} onSelectDay={handleSelectDay} />}

          {view === 'quest' && (
            <div className="space-y-4">
              <button
                onClick={() => setView('learn')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Back to Learning Categories
              </button>
              <LessonWorkspace
                day={progress.currentDay}
                progress={progress}
                expandedCache={expandedCache}
                onSaveExpandedLesson={handleSaveExpandedLesson}
                onSelectDay={handleSelectDay}
                onAssessmentComplete={handleAssessmentComplete}
                onMarkPracticalDone={handleMarkPracticalDone}
              />
            </div>
          )}

          {view === 'play' && (
            <CategoryPlayHub progress={progress} onEarnXp={handleEarnXp} onSelectDay={handleSelectDay} />
          )}

          {view === 'simulate' && <CategorySimulateHub />}

          {view === 'archive' && (
            <CategoryArchiveHub
              progress={progress}
              onSelectDay={handleSelectDay}
              onToggleCapstone={handleToggleCapstone}
            />
          )}
        </main>

        {/* Quiet Academic Footer */}
        <footer className="border-t border-slate-200 bg-white mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <span>
              Meridian Finance Academy · Educational Programme Only (No Investment Advice or Return Guarantees)
            </span>
            <div className="flex items-center gap-6">
              <span className="font-mono tabular-nums">
                Progress: {progress.completedDays.length}/180 Days · {progress.xp} XP
              </span>
              <button
                onClick={handleResetProgress}
                className="text-slate-500 hover:text-slate-900 underline cursor-pointer"
              >
                Reset Local Progress
              </button>
            </div>
          </div>
        </footer>

        <ProfessorDrawer
          isOpen={professorOpen}
          onClose={() => setProfessorOpen(false)}
          currentDay={progress.currentDay}
          lessonTitle={activeLessonTitle}
          moduleTitle={activeModule.title}
          weakAreas={progress.weakAreas}
        />
      </div>
    </MotionConfig>
  );
}
