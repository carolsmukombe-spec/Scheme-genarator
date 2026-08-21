import React, { useState } from 'react';
import {
  X,
  FileDown,
  Printer,
  Copy,
  Check,
  FlaskConical,
  AlertTriangle,
  ClipboardList,
  CheckCircle2,
  Table,
  HelpCircle,
  Trash2
} from 'lucide-react';
import { PracticalLabGuide } from '../types';
import { exportPracticalLabGuideToDocx } from '../utils/docxExporter';

interface PracticalLabGuideModalProps {
  lab: PracticalLabGuide | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PracticalLabGuideModal: React.FC<PracticalLabGuideModalProps> = ({
  lab,
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);

  if (!isOpen || !lab) return null;

  const handleCopy = async () => {
    const text = [
      `LABORATORY INVESTIGATION & PRACTICAL PROTOCOL: ${lab.experimentTitle}`,
      `Subject: ${lab.subject} (${lab.grade}) | Lesson: ${lab.lessonLabel}`,
      `Duration: ${lab.durationMinutes} Minutes`,
      '',
      'TARGET COMPETENCIES:',
      ...lab.targetCompetencies.map((c) => `• ${c}`),
      '',
      'REQUIRED APPARATUS & REAGENTS:',
      ...lab.apparatusAndReagents.map((a) => `• ${a}`),
      '',
      'SAFETY & RISK PRECAUTIONS:',
      ...lab.safetyPrecautions.map((s) => `⚠️ ${s}`),
      '',
      'EXPERIMENTAL PROCEDURE:',
      ...lab.stepByStepProcedure.map((st) => `${st}`),
      '',
      'OBSERVATION & DATA COLLECTION TABLE:',
      ...lab.expectedObservationTable.map(
        (o) => `[${o.step}] Observation: ${o.expectedObservation} | Inference: ${o.scientificInference}`
      ),
      '',
      'POST-LAB INQUIRY QUESTIONS:',
      ...lab.postLabInquiryQuestions.map((q) => `${q}`),
      '',
      `CLEANUP: ${lab.cleanupAndDisposal}`
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleExportDocx = async () => {
    setIsExportingDocx(true);
    try {
      await exportPracticalLabGuideToDocx(lab);
    } catch (err) {
      console.error('Failed to export lab docx', err);
    } finally {
      setIsExportingDocx(false);
    }
  };

  return (
    <div
      id="modal-practical-lab-guide"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/95">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold shadow-xs">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  STEM Practical & Lab Investigation Guide
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 text-[11px] font-mono font-semibold">
                  {lab.lessonLabel}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-semibold">
                  ⏱ {lab.durationMinutes} Mins
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {lab.subject} • {lab.grade} • {lab.experimentTitle}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-teal-600" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handleExportDocx}
              disabled={isExportingDocx}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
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

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs custom-scrollbar">
          {/* Experiment Title Banner */}
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-3.5">
            <span className="text-[10px] uppercase font-bold text-teal-700 block">Experiment Protocol</span>
            <h4 className="text-sm font-bold text-teal-950 mt-0.5">{lab.experimentTitle}</h4>
          </div>

          {/* Safety Alert Box */}
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 space-y-1.5">
            <div className="flex items-center space-x-1.5 text-rose-800 font-bold">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Mandatory Laboratory Safety Precautions & Hazard Controls</span>
            </div>
            <ul className="space-y-1 pl-4 list-disc text-rose-900 text-xs">
              {lab.safetyPrecautions.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Competencies & Apparatus Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Target Competencies */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2">
              <div className="flex items-center space-x-1.5 font-bold text-slate-800 pb-1 border-b border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>Target Scientific Skills & Competencies</span>
              </div>
              <ul className="space-y-1 pl-4 list-disc text-slate-700">
                {lab.targetCompetencies.map((comp, idx) => (
                  <li key={idx}>{comp}</li>
                ))}
              </ul>
            </div>

            {/* Apparatus & Reagents */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2">
              <div className="flex items-center space-x-1.5 font-bold text-slate-800 pb-1 border-b border-slate-100">
                <ClipboardList className="w-4 h-4 text-blue-600" />
                <span>Apparatus & Chemical Reagents</span>
              </div>
              <ul className="space-y-1 pl-4 list-disc text-slate-700">
                {lab.apparatusAndReagents.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Step-by-Step Procedure */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2.5">
            <div className="flex items-center space-x-1.5 font-bold text-slate-800 pb-1 border-b border-slate-100">
              <FlaskConical className="w-4 h-4 text-purple-600" />
              <span>Standard Experimental Methodology & Execution Steps</span>
            </div>
            <div className="space-y-2">
              {lab.stepByStepProcedure.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2.5 bg-slate-50/70 p-2 rounded-lg border border-slate-200/70">
                  <span className="w-5 h-5 rounded-full bg-teal-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-slate-800 text-xs leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Observation & Data Collection Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
            <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Table className="w-4 h-4 text-teal-400" />
                <h4 className="font-bold text-xs uppercase tracking-wider">
                  Experimental Data Recording & Scientific Inferences
                </h4>
              </div>
              <span className="text-[11px] text-slate-300">Empirical Verification</span>
            </div>

            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <th className="py-2.5 px-3 w-1/4 border-r border-slate-200">Stage / Trial</th>
                  <th className="py-2.5 px-3 w-2/5 border-r border-slate-200">Expected Qualitative / Quantitative Observation</th>
                  <th className="py-2.5 px-3">Scientific Deductions & Inferences</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {lab.expectedObservationTable.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                    <td className="py-2.5 px-3 font-semibold text-teal-900 border-r border-slate-200 align-top">
                      {row.step}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 border-r border-slate-200 align-top leading-relaxed">
                      {row.expectedObservation}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 align-top leading-relaxed">
                      {row.scientificInference}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Post-Lab Inquiry Questions */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center space-x-1.5 text-amber-900 font-bold">
              <HelpCircle className="w-4 h-4 text-amber-600" />
              <span>Post-Laboratory Inquiry & Error Analysis Questions</span>
            </div>
            <ul className="space-y-1.5 pl-4 list-disc text-amber-950 text-xs leading-relaxed">
              {lab.postLabInquiryQuestions.map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ul>
          </div>

          {/* Cleanup */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600">
            <strong className="text-slate-800">Cleanup & Reagent Disposal Protocol:</strong> {lab.cleanupAndDisposal}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Formatted for science laboratory technician setup and safety compliance</span>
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
