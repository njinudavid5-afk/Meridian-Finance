import React, { useState } from 'react';
import { CAPSTONE_PROJECTS, PILLAR_LABELS } from '../data/curriculumCatalog';
import { LearnerProgress, SkillPillar } from '../types/curriculum';
import { OriginsCodex } from './games/OriginsCodex';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

type ArchiveTab = 'origins' | 'capstones' | 'mastery';

interface Props {
  progress: LearnerProgress;
  onSelectDay: (day: number) => void;
  onToggleCapstone: (capId: string) => void;
}

export const CategoryArchiveHub: React.FC<Props> = ({ progress, onSelectDay, onToggleCapstone }) => {
  const [tab, setTab] = useState<ArchiveTab>('origins');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Origins, Capstones &amp; Mastery</h1>
          <p className="text-sm text-slate-600 mt-1">
            Explore 5,000 years of financial origins, track your 8 institutional deliverables, and inspect weak topics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {[
            { id: 'origins', label: 'Origins (3000 BCE–Now)' },
            { id: 'capstones', label: `8 Capstones (${progress.completedCapstones.length}/8)` },
            { id: 'mastery', label: 'Mastery & Weak Topics' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as ArchiveTab)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'origins' && <OriginsCodex onSelectDay={onSelectDay} />}

      {tab === 'capstones' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CAPSTONE_PROJECTS.map((cap) => {
            const done = progress.completedCapstones.includes(cap.id);
            return (
              <div key={cap.id} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                    <span>
                      Capstone 0{cap.number} · {cap.deliverableType}
                    </span>
                    <span>Target Day {cap.unlockDay}</span>
                  </div>
                  <h2 className="text-base font-semibold text-slate-900">{cap.title}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{cap.description}</p>
                  <ul className="text-xs text-slate-700 space-y-1 pt-2 list-disc list-inside">
                    {cap.checklist.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <button
                    onClick={() => onSelectDay(cap.unlockDay)}
                    className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
                  >
                    Open Day {cap.unlockDay} Context
                  </button>
                  <button
                    onClick={() => onToggleCapstone(cap.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      done
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {done ? 'Completed' : 'Mark Completed'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'mastery' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">Analytical Competency Breakdown</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(Object.keys(PILLAR_LABELS) as SkillPillar[]).map((pillarKey) => {
                const val = progress.skills[pillarKey] || 0;
                return (
                  <div key={pillarKey} className="p-4 bg-slate-50 border border-slate-200/80 rounded-lg space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-800">{PILLAR_LABELS[pillarKey]}</span>
                      <span className="font-mono text-slate-900 tabular-nums">{val}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-700 transition-all duration-300" style={{ width: `${Math.max(4, val)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="text-lg font-semibold text-slate-900">Flagged Weak Areas &amp; Revision Queue</h2>
            {progress.weakAreas.length === 0 ? (
              <p className="text-sm text-slate-600">
                No weak areas flagged yet. Missed rounds in Boss Challenges will appear here for targeted revision.
              </p>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-lg bg-amber-50 border border-amber-200">
                <div className="inline-flex items-center gap-2 text-sm text-amber-900">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{progress.weakAreas.join(' · ')}</span>
                </div>
                <button
                  onClick={() => onSelectDay(progress.currentDay)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-amber-700 text-white hover:bg-amber-800 cursor-pointer"
                >
                  Practice Current Quest
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
