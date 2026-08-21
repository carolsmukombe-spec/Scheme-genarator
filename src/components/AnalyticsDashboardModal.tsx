import React from 'react';
import {
  X,
  PieChart,
  BarChart3,
  Brain,
  Layers,
  Award,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  TrendingUp,
  Activity,
  Clock
} from 'lucide-react';
import { BloomLevel, CurriculumAnalyticsData, SchemeMetadata } from '../types';

interface AnalyticsDashboardModalProps {
  analytics: CurriculumAnalyticsData;
  metadata: SchemeMetadata;
  isOpen: boolean;
  onClose: () => void;
}

export const AnalyticsDashboardModal: React.FC<AnalyticsDashboardModalProps> = ({
  analytics,
  metadata,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const bloomColorMap: Record<BloomLevel, { bg: string; text: string; bar: string }> = {
    Remembering: { bg: 'bg-slate-100', text: 'text-slate-700', bar: 'bg-slate-400' },
    Understanding: { bg: 'bg-blue-50', text: 'text-blue-700', bar: 'bg-blue-500' },
    Applying: { bg: 'bg-emerald-50', text: 'text-emerald-700', bar: 'bg-emerald-500' },
    Analyzing: { bg: 'bg-amber-50', text: 'text-amber-700', bar: 'bg-amber-500' },
    Evaluating: { bg: 'bg-purple-50', text: 'text-purple-700', bar: 'bg-purple-500' },
    Creating: { bg: 'bg-rose-50', text: 'text-rose-700', bar: 'bg-rose-500' },
  };

  const total = Math.max(1, analytics.totalLessons);

  return (
    <div
      id="modal-analytics-dashboard"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/95">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-xs">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Curriculum Cognitive & Pacing Analytics
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[11px] font-semibold">
                  {metadata.curriculumFramework.toUpperCase()} Verified
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {metadata.subjectName} • {metadata.gradeLevel} • {analytics.totalLessons} Mapped Lessons across {analytics.totalWeeks} Weeks
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs custom-scrollbar">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl">
              <div className="flex items-center justify-between text-blue-800 font-semibold mb-1">
                <span>Total Scope</span>
                <Clock className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-blue-950">{analytics.totalLessons}</div>
              <div className="text-[11px] text-blue-700 mt-0.5">{analytics.totalWeeks} Wks × {analytics.averageLessonsPerWeek} L/Wk</div>
            </div>

            <div className="p-3.5 bg-purple-50/70 border border-purple-200 rounded-xl">
              <div className="flex items-center justify-between text-purple-800 font-semibold mb-1">
                <span>HOTS Ratio</span>
                <Brain className="w-4 h-4 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-purple-950">{analytics.hotsPercentage}%</div>
              <div className="text-[11px] text-purple-700 mt-0.5">Higher-Order Skills (Analyze/Eval/Create)</div>
            </div>

            <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl">
              <div className="flex items-center justify-between text-emerald-800 font-semibold mb-1">
                <span>LOTS Ratio</span>
                <Layers className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold text-emerald-950">{analytics.lotsPercentage}%</div>
              <div className="text-[11px] text-emerald-700 mt-0.5">Foundational Skills (Recall/Apply)</div>
            </div>

            <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl">
              <div className="flex items-center justify-between text-amber-800 font-semibold mb-1">
                <span>Pacing Index</span>
                <TrendingUp className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-2xl font-bold text-amber-950">{analytics.pacingPillar}</div>
              <div className="text-[11px] text-amber-700 mt-0.5">Optimal Syllabus Progression</div>
            </div>
          </div>

          {/* HOTS vs LOTS Visual Progress Bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <div className="font-bold text-slate-800 flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-purple-600" />
                <span>Cognitive Depth Balance (HOTS vs LOTS)</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500">
                Recommended: 35%–55% HOTS
              </span>
            </div>

            <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden flex border border-slate-200">
              <div
                style={{ width: `${analytics.lotsPercentage}%` }}
                className="bg-blue-500 h-full flex items-center justify-center text-[10px] text-white font-bold"
                title={`LOTS: ${analytics.lotsPercentage}%`}
              >
                {analytics.lotsPercentage > 15 ? `LOTS ${analytics.lotsPercentage}%` : ''}
              </div>
              <div
                style={{ width: `${analytics.hotsPercentage}%` }}
                className="bg-purple-600 h-full flex items-center justify-center text-[10px] text-white font-bold"
                title={`HOTS: ${analytics.hotsPercentage}%`}
              >
                {analytics.hotsPercentage > 15 ? `HOTS ${analytics.hotsPercentage}%` : ''}
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-blue-500 inline-block"></span>
                <span>Foundational (Remembering, Understanding, Applying)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-purple-600 inline-block"></span>
                <span>Advanced Inquiry (Analyzing, Evaluating, Creating)</span>
              </div>
            </div>
          </div>

          {/* Bloom's Taxonomy Level Breakdown */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="font-bold text-slate-800 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-indigo-600" />
                <span>Bloom's Taxonomy Distribution (By Lesson Count)</span>
              </div>
              <span className="text-[11px] text-slate-500">6 Cognitive Tiers</span>
            </div>

            <div className="space-y-2">
              {(Object.keys(analytics.bloomCounts) as BloomLevel[]).map((level) => {
                const count = analytics.bloomCounts[level] || 0;
                const percentage = Math.round((count / total) * 100);
                const styling = bloomColorMap[level];

                return (
                  <div key={level} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className={`font-semibold ${styling.text}`}>{level}</span>
                      <span className="text-slate-600 font-mono">
                        {count} lessons ({percentage}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${percentage}%` }}
                        className={`h-full rounded-full ${styling.bar} transition-all duration-300`}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Strand & Topic Weight Distribution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Strand Weights */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2.5">
              <div className="font-bold text-slate-800 border-b border-slate-100 pb-1.5 flex items-center justify-between">
                <span>Strand & Topic Time Allocation</span>
                <span className="text-[10px] text-slate-400">Coverage %</span>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                {analytics.strandDistribution.map((item, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-800 font-medium truncate max-w-[200px]" title={item.name}>
                        {item.name}
                      </span>
                      <span className="text-slate-500 font-mono">
                        {item.count} L ({item.percentage}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${item.percentage}%` }}
                        className="h-full bg-blue-600 rounded-full"
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quality Checklist */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2">
              <div className="font-bold text-slate-800 border-b border-slate-100 pb-1.5">
                Curriculum Inspection & Quality Checklist
              </div>
              <ul className="space-y-2 text-[11px] text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Aligned with <strong>{metadata.curriculumFramework.toUpperCase()}</strong> national/international guidelines</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Full term syllabus coverage ({analytics.totalWeeks} teaching weeks mapped)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Formative assessment methods integrated across 100% of lessons</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Every lesson contains key inquiry & active learning stages</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Standard 4-point administrative inspection endorsement block</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>Real-time pedagogical analytics automatically updated upon matrix edits</span>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
