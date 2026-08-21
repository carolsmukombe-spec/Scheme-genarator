import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Layers,
  Brain,
  Download,
  Copy,
  Check,
  Award,
  CheckCircle2,
  HelpCircle,
  Eye,
  Volume2,
  FileText,
  Clock
} from 'lucide-react';
import { DifferentiatedLessonPlan, SchemeMetadata } from '../types';
import { exportDifferentiationToDocx } from '../utils/differentiationEngine';

interface DifferentiatedInstructionModalProps {
  plan: DifferentiatedLessonPlan | null;
  metadata: SchemeMetadata;
  isOpen: boolean;
  onClose: () => void;
}

export const DifferentiatedInstructionModal: React.FC<DifferentiatedInstructionModalProps> = ({
  plan,
  metadata,
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'tiered' | 'sen' | 'iep'>('tiered');
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen || !plan) return null;

  const handleCopySummary = () => {
    const text = `DIFFERENTIATED INSTRUCTION PROFILE - ${plan.subject} (${plan.grade}) - ${plan.lessonLabel}
Topic: ${plan.topic} - ${plan.subtopic}

[TIER 1 - FOUNDATION]:
${plan.tieredActivities.foundation}

[TIER 2 - STANDARD]:
${plan.tieredActivities.standard}

[TIER 3 - CHALLENGE]:
${plan.tieredActivities.challenge}

[SPECIAL NEEDS (SEN/ELL) ACCOMMODATIONS]:
- ADHD: ${plan.senAccommodations.adhd}
- Dyslexia: ${plan.senAccommodations.dyslexia}
- Autism: ${plan.senAccommodations.autism}
- ELL: ${plan.senAccommodations.ell}
- Physical/Visual: ${plan.senAccommodations.visualHearing}

[IEP GOALS]:
${plan.iepGoals.map((g) => `• ${g}`).join('\n')}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportDocx = async () => {
    setIsExporting(true);
    try {
      await exportDifferentiationToDocx(plan, metadata);
    } catch (e) {
      console.error('Export error:', e);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      id="modal-differentiated-instruction"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/95">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-xs">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Differentiated Instruction & SEN Accommodations
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[11px] font-semibold">
                  {plan.lessonLabel}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {plan.subject} • {plan.grade} • {plan.topic}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopySummary}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition-colors cursor-pointer"
              title="Copy differentiation profile to clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handleExportDocx}
              disabled={isExporting}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white text-xs font-bold transition-all shadow-xs disabled:opacity-50 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isExporting ? 'Exporting...' : 'Export (.docx)'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center px-4 bg-slate-100/70 border-b border-slate-200 gap-2">
          <button
            onClick={() => setActiveTab('tiered')}
            className={`px-3.5 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'tiered'
                ? 'border-purple-600 text-purple-900 bg-white shadow-2xs'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>3-Tier Leveled Tasks (Mixed Ability)</span>
          </button>

          <button
            onClick={() => setActiveTab('sen')}
            className={`px-3.5 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'sen'
                ? 'border-purple-600 text-purple-900 bg-white shadow-2xs'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>SEN, Neurodiversity & ELL Support</span>
          </button>

          <button
            onClick={() => setActiveTab('iep')}
            className={`px-3.5 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'iep'
                ? 'border-purple-600 text-purple-900 bg-white shadow-2xs'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>IEP Goals & Assessment Modifications</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs custom-scrollbar">
          {activeTab === 'tiered' && (
            <div className="space-y-4">
              <div className="p-3 bg-purple-50/70 border border-purple-200 rounded-xl flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                <p className="text-purple-900">
                  Differentiated tasks allow every learner to access the same core lesson concepts ({plan.topic}) through customized scaffolding, pacing, and cognitive stretch.
                </p>
              </div>

              {/* Tier 1 */}
              <div className="p-4 bg-sky-50/60 border border-sky-200 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-600 text-white font-bold text-[10px] uppercase tracking-wider">
                    Tier 1: Foundation Support
                  </span>
                  <span className="text-[11px] font-semibold text-sky-800">Scaffolded & Guided</span>
                </div>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {plan.tieredActivities.foundation}
                </p>
                <div className="pt-2 border-t border-sky-200/80 text-[11px] text-sky-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                  <span>Includes: Word banks, visual cloze passages, color-coded flashcards, teacher-led mini group.</span>
                </div>
              </div>

              {/* Tier 2 */}
              <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-bold text-[10px] uppercase tracking-wider">
                    Tier 2: Standard Core Curriculum
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-800">Grade Level Benchmark</span>
                </div>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {plan.tieredActivities.standard}
                </p>
                <div className="pt-2 border-t border-emerald-200/80 text-[11px] text-emerald-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Includes: Heterogeneous pair inquiry, workbook application exercises, structured explanations.</span>
                </div>
              </div>

              {/* Tier 3 */}
              <div className="p-4 bg-purple-50/60 border border-purple-200 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-600 text-white font-bold text-[10px] uppercase tracking-wider">
                    Tier 3: Advanced Challenge & Stretch
                  </span>
                  <span className="text-[11px] font-semibold text-purple-800">Higher-Order Synthesis</span>
                </div>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {plan.tieredActivities.challenge}
                </p>
                <div className="pt-2 border-t border-purple-200/80 text-[11px] text-purple-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                  <span>Includes: Real-world case study critique, student-led demonstration, open-ended modeling.</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sen' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* ADHD */}
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Clock className="w-4 h-4 text-amber-600" />
                  <span>ADHD & Executive Function</span>
                </div>
                <p className="text-slate-700 leading-relaxed text-[11px]">
                  {plan.senAccommodations.adhd}
                </p>
              </div>

              {/* Dyslexia */}
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span>Dyslexia & Reading Difficulties</span>
                </div>
                <p className="text-slate-700 leading-relaxed text-[11px]">
                  {plan.senAccommodations.dyslexia}
                </p>
              </div>

              {/* Autism */}
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Brain className="w-4 h-4 text-purple-600" />
                  <span>Autism & Sensory Processing</span>
                </div>
                <p className="text-slate-700 leading-relaxed text-[11px]">
                  {plan.senAccommodations.autism}
                </p>
              </div>

              {/* ELL */}
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Volume2 className="w-4 h-4 text-emerald-600" />
                  <span>English Language Learners (ELL / EAL)</span>
                </div>
                <p className="text-slate-700 leading-relaxed text-[11px]">
                  {plan.senAccommodations.ell}
                </p>
              </div>

              {/* Visual / Physical */}
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2 md:col-span-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Eye className="w-4 h-4 text-indigo-600" />
                  <span>Physical, Visual & Auditory Support</span>
                </div>
                <p className="text-slate-700 leading-relaxed text-[11px]">
                  {plan.senAccommodations.visualHearing}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'iep' && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2.5">
                <h4 className="font-bold text-slate-900 flex items-center gap-2 text-xs">
                  <Award className="w-4 h-4 text-indigo-600" />
                  <span>Individualized Education Program (IEP) Observable Targets</span>
                </h4>
                <div className="space-y-2">
                  {plan.iepGoals.map((goal, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-slate-800 text-[11px] font-medium">{goal}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2.5">
                <h4 className="font-bold text-slate-900 flex items-center gap-2 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Formative Assessment & Quiz Modifications</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {plan.assessmentAccommodations.map((acc, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-blue-50/70 border border-blue-200 text-blue-950 text-[11px]">
                      • {acc}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>Compliant with UNESCO inclusive education & national SEN mandates</span>
          </span>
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
