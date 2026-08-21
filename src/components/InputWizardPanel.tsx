import React, { useRef } from 'react';
import {
  Calendar,
  Layers,
  BookOpen,
  FileText,
  Package,
  Zap,
  Sparkles,
  RotateCcw,
  Sliders,
  GraduationCap,
  Building2,
  UserCheck,
  Upload,
  Clock,
  Award
} from 'lucide-react';
import { SchemeMetadata, PresetTemplate, CurriculumFramework } from '../types';
import { PRESET_TEMPLATES } from '../data/templates';

interface InputWizardPanelProps {
  metadata: SchemeMetadata;
  syllabusText: string;
  textbookText: string;
  isGenerating: boolean;
  onMetadataChange: (meta: SchemeMetadata) => void;
  onSyllabusChange: (text: string) => void;
  onTextbookChange: (text: string) => void;
  onGenerateAlgorithm: () => void;
  onGenerateAI: () => void;
  onReset: () => void;
  onOpenStandards?: () => void;
}

export const InputWizardPanel: React.FC<InputWizardPanelProps> = ({
  metadata,
  syllabusText,
  textbookText,
  isGenerating,
  onMetadataChange,
  onSyllabusChange,
  onTextbookChange,
  onGenerateAlgorithm,
  onGenerateAI,
  onReset,
  onOpenStandards,
}) => {
  const syllabusFileInputRef = useRef<HTMLInputElement>(null);
  const textbookFileInputRef = useRef<HTMLInputElement>(null);

  const handleApplyPreset = (preset: PresetTemplate) => {
    onMetadataChange({
      ...metadata,
      subjectName: preset.subject,
      gradeLevel: preset.grade,
      termSemester: preset.term,
      numberOfWeeks: preset.weeks,
      lessonsPerWeek: preset.lessonsPerWeek,
      availableResources: preset.resources,
      curriculumFramework: preset.framework || 'national',
    });
    onSyllabusChange(preset.syllabusText);
    onTextbookChange(preset.textbookText);
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (text: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setter(content);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div id="input-wizard-panel" className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full overflow-hidden">
      {/* Panel Header */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/80">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-blue-600" />
            <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Curriculum & Course Setup
            </h2>
          </div>
          <button
            id="btn-reset-inputs"
            onClick={onReset}
            className="text-xs text-slate-500 hover:text-slate-700 flex items-center gap-1 cursor-pointer transition-colors"
            title="Reset to default template"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        {/* Preset Curriculum Selector */}
        <div className="mt-1">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[11px] font-semibold text-slate-600 flex items-center gap-1">
              <Award className="w-3 h-3 text-blue-600" />
              Preloaded Curriculum Presets:
            </label>
          </div>
          <div className="grid grid-cols-2 gap-1.5 max-h-24 overflow-y-auto pr-0.5 custom-scrollbar">
            {PRESET_TEMPLATES.map((tmpl) => (
              <button
                key={tmpl.id}
                id={`preset-${tmpl.id}`}
                onClick={() => handleApplyPreset(tmpl)}
                className={`text-left p-1.5 rounded-lg border text-[11px] font-medium transition-all truncate cursor-pointer ${
                  metadata.subjectName === tmpl.subject && metadata.gradeLevel === tmpl.grade
                    ? 'bg-blue-50 border-blue-300 text-blue-900 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                }`}
                title={tmpl.name}
              >
                {tmpl.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scrollable Form Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {/* Section A: Framework & Calendar Setup */}
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-slate-100">
            <div className="flex items-center space-x-1.5">
              <Calendar className="w-4 h-4 text-blue-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                A. Timeline & Framework
              </h3>
            </div>
            <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium border border-blue-100">
              {metadata.curriculumFramework.toUpperCase()} Standard
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Curriculum Framework */}
            <div className="sm:col-span-2">
              <label htmlFor="select-framework" className="block text-xs font-semibold text-slate-700 mb-1">
                Curriculum Framework Standard <span className="text-rose-500">*</span>
              </label>
              <select
                id="select-framework"
                value={metadata.curriculumFramework || 'national'}
                onChange={(e) =>
                  onMetadataChange({
                    ...metadata,
                    curriculumFramework: e.target.value as CurriculumFramework,
                  })
                }
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white font-medium text-slate-800"
              >
                <option value="national">National Standard Curriculum (Traditional Syllabus)</option>
                <option value="cbc">Kenya CBC (Competency-Based Curriculum - Strands & Values)</option>
                <option value="cambridge">Cambridge CAIE (IGCSE / O-Level / Assessment Objectives)</option>
                <option value="ib">IB MYP / DP (Criterion & Conceptual Inquiry)</option>
              </select>
            </div>

            {/* Subject Name */}
            <div>
              <label htmlFor="input-subject-name" className="block text-xs font-semibold text-slate-700 mb-1">
                Subject Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="input-subject-name"
                type="text"
                value={metadata.subjectName}
                onChange={(e) => onMetadataChange({ ...metadata, subjectName: e.target.value })}
                placeholder="e.g. Integrated Science, Biology, Math"
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              />
            </div>

            {/* Grade/Form Level */}
            <div>
              <label htmlFor="select-grade-level" className="block text-xs font-semibold text-slate-700 mb-1">
                Grade / Level <span className="text-rose-500">*</span>
              </label>
              <select
                id="select-grade-level"
                value={metadata.gradeLevel}
                onChange={(e) => onMetadataChange({ ...metadata, gradeLevel: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              >
                <option value="Grade 7 (Junior Sec / Form 1)">Grade 7 (Junior Sec / Form 1)</option>
                <option value="Grade 8 (Junior Sec / Form 1)">Grade 8 (Junior Sec / Form 1)</option>
                <option value="Grade 9 (Junior Sec / Form 2)">Grade 9 (Junior Sec / Form 2)</option>
                <option value="Grade 10 (IGCSE / Senior Sec)">Grade 10 (IGCSE / Senior Sec)</option>
                <option value="Grade 11 (Form 3 / AS-Level)">Grade 11 (Form 3 / AS-Level)</option>
                <option value="Grade 12 (Form 4 / A2-Level)">Grade 12 (Form 4 / A2-Level)</option>
              </select>
            </div>

            {/* Term Start Date */}
            <div>
              <label htmlFor="input-term-start-date" className="block text-xs font-semibold text-slate-700 mb-1">
                Term Start Date (Calendar Map)
              </label>
              <input
                id="input-term-start-date"
                type="date"
                value={metadata.termStartDate || '2026-09-01'}
                onChange={(e) => onMetadataChange({ ...metadata, termStartDate: e.target.value })}
                className="w-full text-xs px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              />
            </div>

            {/* Term/Semester */}
            <div>
              <label htmlFor="select-term-semester" className="block text-xs font-semibold text-slate-700 mb-1">
                Term / Semester
              </label>
              <select
                id="select-term-semester"
                value={metadata.termSemester}
                onChange={(e) => onMetadataChange({ ...metadata, termSemester: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              >
                <option value="Term 1">Term 1</option>
                <option value="Term 2">Term 2</option>
                <option value="Term 3">Term 3</option>
                <option value="Semester 1">Semester 1</option>
                <option value="Semester 2">Semester 2</option>
              </select>
            </div>

            {/* Number of Weeks */}
            <div>
              <label htmlFor="input-number-of-weeks" className="block text-xs font-semibold text-slate-700 mb-1">
                Total Weeks
              </label>
              <div className="flex items-center space-x-2">
                <input
                  id="input-number-of-weeks"
                  type="number"
                  min="1"
                  max="24"
                  value={metadata.numberOfWeeks}
                  onChange={(e) =>
                    onMetadataChange({
                      ...metadata,
                      numberOfWeeks: Math.max(1, parseInt(e.target.value, 10) || 1),
                    })
                  }
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white font-medium"
                />
                <span className="text-xs text-slate-500 whitespace-nowrap">Weeks</span>
              </div>
            </div>

            {/* Lessons per Week */}
            <div>
              <label htmlFor="input-lessons-per-week" className="block text-xs font-semibold text-slate-700 mb-1">
                Lessons per Week
              </label>
              <div className="flex items-center space-x-2">
                <input
                  id="input-lessons-per-week"
                  type="number"
                  min="1"
                  max="12"
                  value={metadata.lessonsPerWeek}
                  onChange={(e) =>
                    onMetadataChange({
                      ...metadata,
                      lessonsPerWeek: Math.max(1, parseInt(e.target.value, 10) || 1),
                    })
                  }
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white font-medium"
                />
                <span className="text-xs text-slate-500 whitespace-nowrap">L/Wk</span>
              </div>
            </div>

            {/* Midterm Break Checkbox */}
            <div className="sm:col-span-2 flex items-center justify-between bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              <div className="flex items-center space-x-2">
                <input
                  id="checkbox-midterm-break"
                  type="checkbox"
                  checked={metadata.hasMidtermBreak || false}
                  onChange={(e) =>
                    onMetadataChange({
                      ...metadata,
                      hasMidtermBreak: e.target.checked,
                    })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="checkbox-midterm-break" className="text-xs font-medium text-slate-700 cursor-pointer">
                  Schedule Midterm Break / Assessment Buffer (Mid-term break week)
                </label>
              </div>
            </div>
          </div>

          {/* School & Teacher Name (Optional document headers) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label htmlFor="input-school-name" className="block text-[11px] font-medium text-slate-600 mb-1">
                School / Institution Name
              </label>
              <input
                id="input-school-name"
                type="text"
                value={metadata.schoolName}
                onChange={(e) => onMetadataChange({ ...metadata, schoolName: e.target.value })}
                placeholder="e.g. St. Jude International Academy"
                className="w-full text-xs px-3 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              />
            </div>
            <div>
              <label htmlFor="input-teacher-name" className="block text-[11px] font-medium text-slate-600 mb-1">
                Subject Teacher
              </label>
              <input
                id="input-teacher-name"
                type="text"
                value={metadata.teacherName}
                onChange={(e) => onMetadataChange({ ...metadata, teacherName: e.target.value })}
                placeholder="e.g. Mr. C. Mukombe"
                className="w-full text-xs px-3 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              />
            </div>
          </div>
        </div>

        {/* Section B: Resource Management */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between pb-1 border-b border-slate-100">
            <div className="flex items-center space-x-1.5">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                B. Curriculum & Textbook Inputs
              </h3>
            </div>
          </div>

          {/* Syllabus Input */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="textarea-syllabus-data" className="text-xs font-semibold text-slate-700">
                Syllabus Data (Topics & Learning Objectives)
              </label>
              <div className="flex items-center gap-2">
                {onOpenStandards && (
                  <button
                    type="button"
                    onClick={onOpenStandards}
                    className="text-[11px] text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-2 py-0.5 rounded border border-indigo-200 flex items-center gap-1 font-semibold cursor-pointer transition-colors"
                  >
                    <BookOpen className="w-3 h-3" />
                    Standards DB
                  </button>
                )}
                <input
                  type="file"
                  ref={syllabusFileInputRef}
                  onChange={(e) => handleFileUpload(e, onSyllabusChange)}
                  accept=".txt,.doc,.docx,.csv"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => syllabusFileInputRef.current?.click()}
                  className="text-[11px] text-blue-600 hover:text-blue-700 flex items-center gap-1 font-medium cursor-pointer"
                >
                  <Upload className="w-3 h-3" />
                  Import File
                </button>
                <span className="text-[10px] text-slate-400">
                  {syllabusText.split('\n').filter(Boolean).length} lines
                </span>
              </div>
            </div>
            <textarea
              id="textarea-syllabus-data"
              rows={5}
              value={syllabusText}
              onChange={(e) => onSyllabusChange(e.target.value)}
              placeholder="Paste curriculum topics and learning objectives here (e.g., Unit 1: Living Things - Cells, Tissues, Photosynthesis...)"
              className="w-full text-xs font-mono p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white leading-relaxed resize-y"
            />
          </div>

          {/* Textbook Input */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="textarea-textbook-data" className="text-xs font-semibold text-slate-700">
                Textbook Reference Data (Table of Contents / Pages)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  ref={textbookFileInputRef}
                  onChange={(e) => handleFileUpload(e, onTextbookChange)}
                  accept=".txt,.doc,.docx,.csv"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => textbookFileInputRef.current?.click()}
                  className="text-[11px] text-blue-600 hover:text-blue-700 flex items-center gap-1 font-medium cursor-pointer"
                >
                  <Upload className="w-3 h-3" />
                  Import File
                </button>
                <span className="text-[10px] text-slate-400">
                  {textbookText.split('\n').filter(Boolean).length} lines
                </span>
              </div>
            </div>
            <textarea
              id="textarea-textbook-data"
              rows={4}
              value={textbookText}
              onChange={(e) => onTextbookChange(e.target.value)}
              placeholder="Paste textbook chapters and page ranges (e.g., Chapter 1: Introduction to Biology, pp. 1-24...)"
              className="w-full text-xs font-mono p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white leading-relaxed resize-y"
            />
          </div>

          {/* Available Classroom Resources */}
          <div>
            <label htmlFor="input-classroom-resources" className="block text-xs font-semibold text-slate-700 mb-1">
              Classroom & Laboratory Resources (Optional)
            </label>
            <input
              id="input-classroom-resources"
              type="text"
              value={metadata.availableResources}
              onChange={(e) => onMetadataChange({ ...metadata, availableResources: e.target.value })}
              placeholder="e.g., Compound microscope, prepared slides, iodine solution, charts"
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
            />
          </div>
        </div>
      </div>

      {/* Action Footer Button Group */}
      <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2">
        <button
          id="btn-generate-matrix"
          onClick={onGenerateAlgorithm}
          disabled={isGenerating}
          className="w-full py-2.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:shadow transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
          <span>⚡ Generate Schemes of Work Matrix</span>
        </button>

        <button
          id="btn-generate-ai"
          onClick={onGenerateAI}
          disabled={isGenerating}
          className="w-full py-2 px-4 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-semibold text-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>✨ AI Pedagogical Alignment (Gemini)</span>
        </button>

        <div className="text-[11px] text-center text-slate-500 flex items-center justify-center gap-1.5">
          <Clock className="w-3 h-3 text-slate-400" />
          <span>
            {metadata.numberOfWeeks * metadata.lessonsPerWeek} Total Lessons ({metadata.numberOfWeeks} Wks × {metadata.lessonsPerWeek} L/Wk)
          </span>
        </div>
      </div>
    </div>
  );
};

