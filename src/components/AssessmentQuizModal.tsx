import React, { useState } from 'react';
import {
  X,
  FileDown,
  Printer,
  Copy,
  Check,
  CheckCircle2,
  HelpCircle,
  Clock,
  Award,
  BookOpen,
  Eye,
  EyeOff,
  Sparkles
} from 'lucide-react';
import { LessonAssessmentQuiz } from '../types';
import { exportAssessmentQuizToDocx } from '../utils/docxExporter';

interface AssessmentQuizModalProps {
  quiz: LessonAssessmentQuiz | null;
  isOpen: boolean;
  onClose: () => void;
}

export const AssessmentQuizModal: React.FC<AssessmentQuizModalProps> = ({
  quiz,
  isOpen,
  onClose,
}) => {
  const [showAnswers, setShowAnswers] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);

  if (!isOpen || !quiz) return null;

  const handleCopy = async () => {
    const text = [
      `ASSESSMENT QUIZ: ${quiz.subject.toUpperCase()} (${quiz.grade})`,
      `Lesson: ${quiz.lessonLabel} | Topic: ${quiz.topic}`,
      `Total Marks: ${quiz.totalMarks} | Time Allowed: ${quiz.timeAllowedMinutes} Mins`,
      `Instructions: ${quiz.generalInstructions}`,
      '',
      ...quiz.questions.map((q) => {
        let block = `Q${q.questionNumber} [${q.marks} Marks - Bloom's: ${q.bloomLevel}]\n${q.questionText}`;
        if (q.options) {
          block += '\n' + q.options.join('\n');
        }
        if (showAnswers) {
          block += `\n→ Model Answer: ${q.correctAnswer}\n→ Rubric: ${q.rubricCriteria}`;
        }
        return block + '\n';
      }),
      showAnswers ? `Teacher Marking Guide: ${quiz.teacherMarkingGuide}` : ''
    ].filter(Boolean).join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleExportDocx = async (withAnswers: boolean) => {
    setIsExportingDocx(true);
    try {
      await exportAssessmentQuizToDocx(quiz, withAnswers);
    } catch (err) {
      console.error('Failed to export quiz docx', err);
    } finally {
      setIsExportingDocx(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="modal-assessment-quiz"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/95">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-xs">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Formative Assessment & Marking Scheme
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[11px] font-mono font-semibold">
                  {quiz.lessonLabel}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-semibold">
                  {quiz.totalMarks} Marks ({quiz.timeAllowedMinutes} mins)
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {quiz.subject} • {quiz.grade} • {quiz.topic}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Toggle Teacher Key vs Student View */}
            <button
              onClick={() => setShowAnswers(!showAnswers)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                showAnswers
                  ? 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100'
                  : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
              }`}
            >
              {showAnswers ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{showAnswers ? 'Teacher Scheme View' : 'Student Paper View'}</span>
            </button>

            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition-colors cursor-pointer"
              title="Copy quiz to clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-blue-600" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={() => handleExportDocx(showAnswers)}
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

        {/* Scrollable Questions Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs custom-scrollbar">
          {/* Instructions banner */}
          <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl flex items-start gap-2.5">
            <HelpCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-blue-900 text-xs">General Exam Instructions</div>
              <p className="text-slate-600 text-xs mt-0.5">{quiz.generalInstructions}</p>
            </div>
          </div>

          {/* Question List */}
          <div className="space-y-4">
            {quiz.questions.map((q) => (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs hover:border-slate-300 transition-all space-y-2.5"
              >
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center">
                      {q.questionNumber}
                    </span>
                    <span className="font-bold text-slate-800 text-xs">
                      {q.type === 'multiple-choice'
                        ? 'Multiple Choice'
                        : q.type === 'short-answer'
                        ? 'Short Answer Analysis'
                        : q.type === 'structured'
                        ? 'Structured Application'
                        : 'Inquiry & Extended Essay'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-semibold border border-blue-200">
                      Bloom: {q.bloomLevel}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] font-bold border border-amber-200">
                      {q.marks} Marks
                    </span>
                  </div>
                </div>

                {/* Question Prompt */}
                <p className="text-slate-800 font-medium text-xs whitespace-pre-line leading-relaxed">
                  {q.questionText}
                </p>

                {/* Multiple choice options */}
                {q.options && q.options.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 pl-2">
                    {q.options.map((opt, i) => (
                      <div
                        key={i}
                        className={`p-2 rounded-lg border text-xs ${
                          showAnswers && opt.startsWith(q.correctAnswer)
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        {opt}
                      </div>
                    ))}
                  </div>
                )}

                {/* Answer Key & Rubric (if enabled) */}
                {showAnswers && (
                  <div className="mt-3 p-3 rounded-lg bg-emerald-50/60 border border-emerald-200 space-y-1.5 text-xs animate-in fade-in duration-100">
                    <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Model Solution / Scoring Guide:</span>
                    </div>
                    <p className="text-emerald-950 font-mono text-[11px] whitespace-pre-line bg-white/70 p-2 rounded border border-emerald-100">
                      {q.correctAnswer}
                    </p>
                    <div className="text-[11px] text-slate-600">
                      <strong className="text-emerald-900">Marking Rubric:</strong> {q.rubricCriteria}
                    </div>
                  </div>
                )}

                {!showAnswers && (
                  <div className="h-14 border border-dashed border-slate-300 rounded-lg flex items-center justify-center text-slate-400 text-[11px]">
                    Student Response Area
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Teacher Guide Card */}
          {showAnswers && (
            <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl text-xs text-purple-950">
              <span className="font-bold block mb-0.5">Teacher Marking Guidance:</span>
              <p className="leading-relaxed">{quiz.teacherMarkingGuide}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>Formative assessment questions aligned to cognitive Bloom's depth</span>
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
