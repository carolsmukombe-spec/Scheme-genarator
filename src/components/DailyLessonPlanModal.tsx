import React, { useState } from 'react';
import {
  X,
  FileDown,
  Printer,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  Calendar,
  Clock,
  Target,
  Brain,
  HelpCircle,
  Users,
  CheckCircle2,
  Edit3
} from 'lucide-react';
import { DailyLessonPlan } from '../types';
import { exportDailyLessonPlanToDocx } from '../utils/docxExporter';

interface DailyLessonPlanModalProps {
  plan: DailyLessonPlan | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdatePlan?: (updatedPlan: DailyLessonPlan) => void;
}

export const DailyLessonPlanModal: React.FC<DailyLessonPlanModalProps> = ({
  plan,
  isOpen,
  onClose,
  onUpdatePlan,
}) => {
  const [copied, setCopied] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);

  if (!isOpen || !plan) return null;

  const handleCopyText = async () => {
    const text = [
      `DAILY LESSON PLAN: ${plan.subject.toUpperCase()} (${plan.grade})`,
      `Week & Lesson: ${plan.weekLessonLabel} | Date: ${plan.dateStr}`,
      `Topic: ${plan.topic} | Subtopic: ${plan.subtopic}`,
      `Duration: ${plan.durationMinutes} minutes | Bloom's Level: ${plan.bloomLevel}`,
      '',
      `KEY INQUIRY QUESTION: ${plan.keyInquiryQuestion}`,
      '',
      'SPECIFIC LEARNING OBJECTIVES:',
      ...plan.specificObjectives.map((o) => `• ${o}`),
      '',
      'LEARNING RESOURCES & APPARATUS:',
      ...plan.learningResources.map((r) => `• ${r}`),
      '',
      'LESSON DELIVERY STAGES:',
      ...plan.stages.map(
        (s) =>
          `[${s.stageName} - ${s.durationMins} mins]\nTeacher: ${s.teacherActivities}\nLearners: ${s.learnerActivities}\nNotes: ${s.pointsToNote}\n`
      ),
      'DIFFERENTIATION:',
      `• Remedial: ${plan.differentiation.remedialSupport}`,
      `• Extension: ${plan.differentiation.extensionForAdvanced}`,
      '',
      `ASSESSMENT: ${plan.assessment}`,
      `TEACHER EVALUATION / REFLECTION: ${plan.reflectionNotes}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      console.error('Failed to copy lesson plan', err);
    }
  };

  const handleExportDocx = async () => {
    setIsExportingDocx(true);
    try {
      await exportDailyLessonPlanToDocx(plan);
    } catch (err) {
      console.error('Error exporting lesson plan docx', err);
    } finally {
      setIsExportingDocx(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="modal-daily-lesson-plan"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/90">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Daily Lesson Plan Breakdown
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-mono font-semibold">
                  {plan.weekLessonLabel}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold border border-emerald-200">
                  Bloom's: {plan.bloomLevel}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {plan.subject} • {plan.grade} • {plan.dateStr} • {plan.durationMinutes} Mins
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyText}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition-colors cursor-pointer"
              title="Copy lesson plan text"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-blue-600" />
              )}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>

            <button
              onClick={handleExportDocx}
              disabled={isExportingDocx}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              title="Download formatted Word document"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{isExportingDocx ? 'Exporting...' : 'Word (.docx)'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 custom-scrollbar text-xs">
          {/* Metadata Cards Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Topic / Strand</span>
              <span className="font-semibold text-slate-800 text-xs">{plan.topic}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Subtopic</span>
              <span className="font-semibold text-slate-800 text-xs">{plan.subtopic}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Target Bloom's Level</span>
              <span className="font-bold text-blue-700 text-xs">{plan.bloomLevel}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Prior Knowledge</span>
              <span className="text-slate-600 text-xs">{plan.prerequisites}</span>
            </div>
          </div>

          {/* Key Inquiry Question */}
          <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-3.5">
            <div className="flex items-center space-x-1.5 text-amber-900 font-bold mb-1">
              <HelpCircle className="w-4 h-4 text-amber-600" />
              <span>Key Inquiry / Provocative Question</span>
            </div>
            <p className="text-amber-950 font-medium italic text-xs pl-5">
              "{plan.keyInquiryQuestion}"
            </p>
          </div>

          {/* Objectives & Resources */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Objectives */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
              <div className="flex items-center space-x-1.5 text-slate-800 font-bold mb-2 pb-1 border-b border-slate-100">
                <Target className="w-4 h-4 text-blue-600" />
                <span>Specific Learning Objectives</span>
              </div>
              <ul className="space-y-1.5 pl-4 list-disc text-slate-700 leading-relaxed">
                {plan.specificObjectives.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
              <div className="flex items-center space-x-1.5 text-slate-800 font-bold mb-2 pb-1 border-b border-slate-100">
                <BookOpen className="w-4 h-4 text-emerald-600" />
                <span>Teaching & Learning Apparatus</span>
              </div>
              <ul className="space-y-1.5 pl-4 list-disc text-slate-700 leading-relaxed">
                {plan.learningResources.map((res, i) => (
                  <li key={i}>{res}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* 4-Stage Lesson Delivery Breakdown Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
            <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <h4 className="font-bold text-xs uppercase tracking-wider">
                  Lesson Delivery Stages ({plan.durationMinutes} Minutes)
                </h4>
              </div>
              <span className="text-[11px] text-slate-300">Active Inquiry Flow</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <th className="py-2.5 px-3 w-36 border-r border-slate-200">Stage & Time</th>
                    <th className="py-2.5 px-3 w-1/3 border-r border-slate-200">Teacher Activities</th>
                    <th className="py-2.5 px-3 w-1/3 border-r border-slate-200">Learner Activities</th>
                    <th className="py-2.5 px-3">Points to Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {plan.stages.map((stg, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                      <td className="py-3 px-3 font-semibold text-blue-900 border-r border-slate-200 align-top">
                        <div className="font-bold">{stg.stageName}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">⏱ {stg.durationMins} mins</div>
                      </td>
                      <td className="py-3 px-3 text-slate-700 border-r border-slate-200 align-top leading-relaxed">
                        {stg.teacherActivities}
                      </td>
                      <td className="py-3 px-3 text-slate-700 border-r border-slate-200 align-top leading-relaxed">
                        {stg.learnerActivities}
                      </td>
                      <td className="py-3 px-3 text-emerald-800 font-medium bg-emerald-50/40 align-top text-[11px]">
                        {stg.pointsToNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Differentiation & Assessment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Differentiation */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2">
              <div className="flex items-center space-x-1.5 text-slate-800 font-bold pb-1 border-b border-slate-100">
                <Brain className="w-4 h-4 text-purple-600" />
                <span>Inclusive Learning Differentiation</span>
              </div>
              <div>
                <span className="font-semibold text-slate-700 block text-[11px]">
                  Remedial & Scaffolding Support:
                </span>
                <p className="text-slate-600 leading-relaxed mt-0.5">
                  {plan.differentiation.remedialSupport}
                </p>
              </div>
              <div className="pt-1">
                <span className="font-semibold text-slate-700 block text-[11px]">
                  Extension Tasks (Gifted / Fast Finishers):
                </span>
                <p className="text-slate-600 leading-relaxed mt-0.5">
                  {plan.differentiation.extensionForAdvanced}
                </p>
              </div>
            </div>

            {/* Assessment & Teacher Notes */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2">
              <div className="flex items-center space-x-1.5 text-slate-800 font-bold pb-1 border-b border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>Assessment & Teacher Reflection</span>
              </div>
              <div>
                <span className="font-semibold text-slate-700 block text-[11px]">
                  Formative Assessment Technique:
                </span>
                <p className="text-slate-600 leading-relaxed mt-0.5">{plan.assessment}</p>
              </div>
              <div className="pt-1">
                <span className="font-semibold text-slate-700 block text-[11px]">
                  Self-Evaluation / Class Observations:
                </span>
                <p className="text-slate-500 italic leading-relaxed mt-0.5">
                  {plan.reflectionNotes}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Formatted for official lesson evaluation inspection</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
