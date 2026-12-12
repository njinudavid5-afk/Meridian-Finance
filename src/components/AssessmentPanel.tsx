import React, { useState } from 'react';
import { LessonQuizQuestion, AssessmentRecord } from '../types/curriculum';
import { CheckCircle2, AlertTriangle, HelpCircle, Award, ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface GradedQuestionResult {
  questionId: string;
  pointsAwarded: number;
  feedback: string;
  mistakeExplanation: string;
}

interface GradeResponse {
  totalScore: number;
  passed: boolean;
  overallFeedback: string;
  questionResults: GradedQuestionResult[];
  weakTopics: string[];
  targetedRevision: string;
}

interface Props {
  day: number;
  lessonTitle: string;
  questions: LessonQuizQuestion[];
  existingRecord?: AssessmentRecord;
  onAssessmentComplete: (record: AssessmentRecord) => void;
  onAdvanceDay: () => void;
}

export const AssessmentPanel: React.FC<Props> = ({
  day,
  lessonTitle,
  questions,
  existingRecord,
  onAssessmentComplete,
  onAdvanceDay,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>(existingRecord?.answers || {});
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [gradeResult, setGradeResult] = useState<GradeResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const unanswered = questions.some((q) => !(answers[q.id] || '').trim());
    if (unanswered) {
      setErrorMsg('Please write a complete response for all three questions before submitting for professor review.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/professor/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          day,
          lessonTitle,
          questions,
          answers,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to evaluate assessment.');
      }

      setGradeResult(data as GradeResponse);
      onAssessmentComplete({
        day,
        lessonTitle,
        score: data.totalScore,
        passed: data.passed,
        completedAt: new Date().toISOString(),
        weakTopics: data.weakTopics || [],
        feedbackSummary: data.overallFeedback || '',
        answers,
      });
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Evaluation request failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const questionTypeLabel = (type: LessonQuizQuestion['type']) => {
    if (type === 'math') return 'Mathematical Problem';
    if (type === 'scenario') return 'Applied Financial Scenario';
    return 'Critical-Thinking Inquiry';
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Knowledge Assessment &amp; Mastery Gate</h3>
          <p className="text-xs text-slate-600 mt-1">
            Passing threshold: 75/100. Progression to Day {day + 1} unlocks only upon demonstrating sufficient analytical precision.
          </p>
        </div>

        {existingRecord && (
          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded border text-xs font-medium tabular-nums ${
              existingRecord.passed
                ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                : 'text-amber-700 bg-amber-50 border-amber-200'
            }`}
          >
            {existingRecord.passed ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            <span>
              Last Score: {existingRecord.score}/100 · {existingRecord.passed ? 'PASSED' : 'REVISION REQUIRED'}
            </span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {questions.map((q, idx) => {
          const resultForQ = gradeResult?.questionResults?.find((r) => r.questionId === q.id);
          return (
            <div key={q.id} className="pb-6 border-b border-slate-200 last:border-b-0 last:pb-0 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-medium text-slate-700">
                  Question {idx + 1} · {questionTypeLabel(q.type)}
                </span>
                <span className="font-mono tabular-nums">{q.maxPoints} points</span>
              </div>

              <p className="text-sm text-slate-900 leading-relaxed font-medium">{q.prompt}</p>

              {q.hint && (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                    className="inline-flex items-center gap-1 text-xs text-blue-700 hover:underline cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    {showHints[q.id] ? 'Hide Hint' : 'Show Analytical Hint'}
                  </button>
                  {showHints[q.id] && <p className="mt-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded border border-slate-200">{q.hint}</p>}
                </div>
              )}

              <textarea
                rows={4}
                value={answers[q.id] || ''}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                placeholder="Show your mathematical steps, economic mechanism, and conclusion..."
                className="w-full p-3.5 text-sm bg-[#FAFBFD] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 transition-colors"
              />

              {resultForQ && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between font-semibold text-slate-900">
                    <span>Professor Feedback</span>
                    <span className="font-mono tabular-nums">
                      {resultForQ.pointsAwarded} / {q.maxPoints} pts
                    </span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{resultForQ.feedback}</p>
                  {resultForQ.mistakeExplanation && (
                    <p className="text-amber-800 bg-amber-50/80 p-2.5 rounded border border-amber-200 mt-1">
                      <strong>Correction:</strong> {resultForQ.mistakeExplanation}
                    </p>
                  )}
                  <details className="pt-1">
                    <summary className="cursor-pointer text-blue-700 font-medium">View Reference Model Solution</summary>
                    <p className="mt-1.5 text-slate-600 leading-relaxed">{q.modelAnswer}</p>
                  </details>
                </motion.div>
              )}
            </div>
          );
        })}

        {errorMsg && (
          <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {gradeResult && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-5 rounded-xl border ${
              gradeResult.passed ? 'bg-emerald-50/70 border-emerald-200' : 'bg-amber-50/70 border-amber-200'
            } space-y-3`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Award className={`w-5 h-5 ${gradeResult.passed ? 'text-emerald-700' : 'text-amber-700'}`} />
                <h4 className="text-base font-semibold text-slate-900">
                  {gradeResult.passed ? 'Mastery Demonstrated — Day Cleared' : 'Targeted Revision Required Before Advancing'}
                </h4>
              </div>
              <span className="text-lg font-mono font-bold tabular-nums text-slate-900">
                {gradeResult.totalScore} / 100
              </span>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{gradeResult.overallFeedback}</p>

            {gradeResult.weakTopics && gradeResult.weakTopics.length > 0 && (
              <div className="text-xs text-slate-700">
                <span className="font-semibold">Flagged Weak Areas: </span>
                <span>{gradeResult.weakTopics.join(' · ')}</span>
              </div>
            )}

            {gradeResult.targetedRevision && (
              <div className="text-xs text-slate-700 bg-white/80 p-3 rounded border border-slate-200">
                <span className="font-semibold text-slate-900">Targeted Revision Drill: </span>
                {gradeResult.targetedRevision}
              </div>
            )}

            {gradeResult.passed && day < 180 && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onAdvanceDay}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  <span>Proceed to Day {day + 1}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-500">
            Evaluated by the Meridian Finance Professor engine against mathematical and economic rigor.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {submitting ? 'Evaluating Answers...' : 'Submit for Professor Grading'}
          </button>
        </div>
      </form>
    </section>
  );
};
