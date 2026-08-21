import React, { useState } from 'react';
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
  UserCheck
} from 'lucide-react';
import { SchemeMetadata, PresetTemplate } from '../types';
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
}) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'resources'>('timeline');

  const handleApplyPreset = (preset: PresetTemplate) => {
    onMetadataChange({
      ...metadata,
      subjectName: preset.subject,
      gradeLevel: preset.grade,
      termSemester: preset.term,
      numberOfWeeks: preset.weeks,
      lessonsPerWeek: preset.lessonsPerWeek,
      availableResources: preset.resources,
    });
    onSyllabusChange(preset.syllabusText);
    onTextbookChange(preset.textbookText);
  };

  return (
    <div id="input-wizard-panel" className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full overflow-hidden">
      {/* Panel Header */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-blue-600" />
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
              Input & Configuration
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
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Quick Preset Curriculum:
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {PRESET_TEMPLATES.map((tmpl) => (
              <button
                key={tmpl.id}
                id={`preset-${tmpl.id}`}
                onClick={() => handleApplyPreset(tmpl)}
                className={`text-left p-1.5 rounded-lg border text-xs font-medium transition-all truncate cursor-pointer ${
                  metadata.subjectName === tmpl.subject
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
      <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar">
        {/* Section A: Timeline Configuration */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 pb-1 border-b border-slate-100">
            <Calendar className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              A. Timeline & Course Setup
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                placeholder="e.g. Biology, Mathematics, Physics"
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              />
            </div>

            {/* Grade/Form Level */}
            <div>
              <label htmlFor="select-grade-level" className="block text-xs font-semibold text-slate-700 mb-1">
                Grade / Form Level <span className="text-rose-500">*</span>
              </label>
              <select
                id="select-grade-level"
                value={metadata.gradeLevel}
                onChange={(e) => onMetadataChange({ ...metadata, gradeLevel: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              >
                <option value="Grade 7 / Form 1">Grade 7 / Form 1</option>
                <option value="Grade 8 / Form 1">Grade 8 / Form 1</option>
                <option value="Grade 9 / Form 2">Grade 9 / Form 2</option>
                <option value="Grade 10 / Form 2">Grade 10 / Form 2</option>
                <option value="Grade 11 / Form 3">Grade 11 / Form 3</option>
                <option value="Grade 12 / Form 4">Grade 12 / Form 4</option>
                <option value="A-Level / Year 12">A-Level / Year 12</option>
                <option value="A-Level / Year 13">A-Level / Year 13</option>
              </select>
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

            {/* Academic Year */}
            <div>
              <label htmlFor="input-academic-year" className="block text-xs font-semibold text-slate-700 mb-1">
                Academic Year
              </label>
              <input
                id="input-academic-year"
                type="text"
                value={metadata.academicYear}
                onChange={(e) => onMetadataChange({ ...metadata, academicYear: e.target.value })}
                placeholder="2026/2027"
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              />
            </div>

            {/* Number of Weeks */}
            <div>
              <label htmlFor="input-number-of-weeks" className="block text-xs font-semibold text-slate-700 mb-1">
                Number of Weeks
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
          </div>

          {/* School & Teacher Name (Optional document headers) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label htmlFor="input-school-name" className="block text-xs font-medium text-slate-600 mb-1">
                School / Institution Name
              </label>
              <input
                id="input-school-name"
                type="text"
                value={metadata.schoolName}
                onChange={(e) => onMetadataChange({ ...metadata, schoolName: e.target.value })}
                placeholder="e.g. St. Jude Academy"
                className="w-full text-xs px-3 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              />
            </div>
            <div>
              <label htmlFor="input-teacher-name" className="block text-xs font-medium text-slate-600 mb-1">
                Teacher in Charge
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
          <div className="flex items-center space-x-2 pb-1 border-b border-slate-100">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              B. Resource & Curriculum Data
            </h3>
          </div>

          {/* Syllabus Input */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="textarea-syllabus-data" className="text-xs font-semibold text-slate-700">
                Load Syllabus Data (Curriculum & Objectives)
              </label>
              <span className="text-[11px] text-slate-400">
                {syllabusText.split('\n').filter(Boolean).length} lines
              </span>
            </div>
            <textarea
              id="textarea-syllabus-data"
              rows={5}
              value={syllabusText}
              onChange={(e) => onSyllabusChange(e.target.value)}
              placeholder="Paste curriculum topics and learning objectives here (e.g., Unit 1: Cells... - Identify parts...)"
              className="w-full text-xs font-mono p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white leading-relaxed resize-y"
            />
          </div>

          {/* Textbook Input */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="textarea-textbook-data" className="text-xs font-semibold text-slate-700">
                Load Textbook Data (Table of Contents / Chapters)
              </label>
              <span className="text-[11px] text-slate-400">
                {textbookText.split('\n').filter(Boolean).length} lines
              </span>
            </div>
            <textarea
              id="textarea-textbook-data"
              rows={4}
              value={textbookText}
              onChange={(e) => onTextbookChange(e.target.value)}
              placeholder="Paste textbook index or chapters here (e.g., Chapter 1: Microscopic World pp. 12-38...)"
              className="w-full text-xs font-mono p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white leading-relaxed resize-y"
            />
          </div>

          {/* Available Classroom Resources */}
          <div>
            <label htmlFor="input-classroom-resources" className="block text-xs font-semibold text-slate-700 mb-1">
              Available Classroom Resources (Optional)
            </label>
            <input
              id="input-classroom-resources"
              type="text"
              value={metadata.availableResources}
              onChange={(e) => onMetadataChange({ ...metadata, availableResources: e.target.value })}
              placeholder="e.g., Projector, Light microscopes, Lab kits, GeoGebra"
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

        <div className="text-[11px] text-center text-slate-500">
          Calculates {metadata.numberOfWeeks * metadata.lessonsPerWeek} total lesson slots ({metadata.numberOfWeeks} Weeks × {metadata.lessonsPerWeek} L/Wk)
        </div>
      </div>
    </div>
  );
};
