import React, { useState } from 'react';
import {
  FileDown,
  Trash2,
  Search,
  Plus,
  Edit2,
  MoveUp,
  MoveDown,
  CheckCircle,
  FileSpreadsheet,
  AlertCircle,
  Clock,
  Layers,
  Copy,
  Check,
  BookOpenCheck,
  Calendar,
  Sparkles,
  Award,
  FlaskConical,
  BarChart3,
  ArrowUpDown
} from 'lucide-react';
import { BloomLevel, SchemeLessonRow, SchemeMetadata } from '../types';

interface MatrixGridProps {
  rows: SchemeLessonRow[];
  metadata: SchemeMetadata;
  isExportingDocx: boolean;
  onExportDocx: () => void;
  onClearMatrix: () => void;
  onEditRow: (row: SchemeLessonRow) => void;
  onDeleteRow: (id: string) => void;
  onAddRow: () => void;
  onExportCsv: () => void;
  onOpenLessonPlan: (row: SchemeLessonRow) => void;
  onOpenAssessmentQuiz: (row: SchemeLessonRow) => void;
  onOpenLabGuide: (row: SchemeLessonRow) => void;
  onOpenDifferentiation: (row: SchemeLessonRow) => void;
  onOpenAnalytics: () => void;
  onOpenDateShift: () => void;
  onMoveRowUp: (index: number) => void;
  onMoveRowDown: (index: number) => void;
}

export const MatrixGrid: React.FC<MatrixGridProps> = ({
  rows,
  metadata,
  isExportingDocx,
  onExportDocx,
  onClearMatrix,
  onEditRow,
  onDeleteRow,
  onAddRow,
  onExportCsv,
  onOpenLessonPlan,
  onOpenAssessmentQuiz,
  onOpenLabGuide,
  onOpenDifferentiation,
  onOpenAnalytics,
  onOpenDateShift,
  onMoveRowUp,
  onMoveRowDown,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterWeek, setFilterWeek] = useState<string>('all');
  const [filterBloom, setFilterBloom] = useState<string>('all');
  const [copiedRowId, setCopiedRowId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const filteredRows = rows.filter((row) => {
    const matchesSearch =
      row.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.specificLearningObjectives.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.referencesAndResources.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.learningActivities.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.assessmentMethod.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.weekLessonLabel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (row.dateRange && row.dateRange.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesWeek = filterWeek === 'all' || `W${row.weekNumber}` === filterWeek;
    const matchesBloom = filterBloom === 'all' || row.bloomLevel === filterBloom;

    return matchesSearch && matchesWeek && matchesBloom;
  });

  const availableWeeks = Array.from(new Set<number>(rows.map((r) => r.weekNumber))).sort(
    (a, b) => a - b
  );

  const getBloomBadgeColor = (level?: BloomLevel) => {
    switch (level) {
      case 'Remembering':
        return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'Understanding':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Applying':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Analyzing':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Evaluating':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Creating':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const handleCopySingleRow = async (row: SchemeLessonRow) => {
    const text = [
      `Lesson: ${row.weekLessonLabel}${row.dateRange ? ` (${row.dateRange})` : ''}`,
      `Topic: ${row.topic}`,
      `Objectives: ${row.specificLearningObjectives}`,
      row.bloomLevel ? `Bloom's Taxonomy: ${row.bloomLevel}` : '',
      row.keyInquiryQuestion ? `Inquiry Question: ${row.keyInquiryQuestion}` : '',
      `Resources: ${row.referencesAndResources}`,
      `Activities: ${row.learningActivities}`,
      `Assessment: ${row.assessmentMethod}`
    ].filter(Boolean).join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedRowId(row.id);
      setTimeout(() => setCopiedRowId(null), 2000);
    } catch (err) {
      console.error('Failed to copy row', err);
    }
  };

  const handleCopyAllRows = async () => {
    if (rows.length === 0) return;
    const header = `${metadata.schoolName || 'SCHEME OF WORK'}\nSubject: ${metadata.subjectName} (${metadata.gradeLevel}) | Term: ${metadata.termSemester}\nCurriculum Framework: ${metadata.curriculumFramework.toUpperCase()}\n\n`;
    const formatted = rows
      .map(
        (r) =>
          `[${r.weekLessonLabel}${r.dateRange ? ` | ${r.dateRange}` : ''}] ${r.topic}\n- Objectives: ${r.specificLearningObjectives}${r.bloomLevel ? ` [Bloom: ${r.bloomLevel}]` : ''}\n- Resources: ${r.referencesAndResources}\n- Activities: ${r.learningActivities}\n- Assessment: ${r.assessmentMethod}\n`
      )
      .join('\n');

    try {
      await navigator.clipboard.writeText(header + formatted);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2500);
    } catch (err) {
      console.error('Failed to copy all', err);
    }
  };

  return (
    <div id="matrix-grid-container" className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full overflow-hidden">
      {/* Top Toolbar */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/70">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Title & Count */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                Schemes of Work Matrix
                {rows.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {rows.length} Lessons Mapped
                  </span>
                )}
              </h2>
              <p className="text-xs text-slate-500 flex items-center gap-2">
                <span>{metadata.subjectName} • {metadata.gradeLevel} • {metadata.termSemester}</span>
                <span className="font-semibold text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded">
                  {metadata.curriculumFramework.toUpperCase()}
                </span>
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center flex-wrap gap-2">
            <button
              id="btn-open-analytics"
              onClick={onOpenAnalytics}
              disabled={rows.length === 0}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="View Bloom's cognitive balance & pacing analytics"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Analytics</span>
            </button>

            <button
              id="btn-open-date-shift"
              onClick={onOpenDateShift}
              disabled={rows.length === 0}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Shift term calendar dates and midterm breaks"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Shift Dates</span>
            </button>

            <button
              id="btn-add-lesson-slot"
              onClick={onAddRow}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-blue-600" />
              <span>Add Lesson</span>
            </button>

            <button
              id="btn-copy-all-matrix"
              onClick={handleCopyAllRows}
              disabled={rows.length === 0}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Copy entire Scheme of Work matrix to clipboard"
            >
              {copiedAll ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-blue-600" />}
              <span>{copiedAll ? 'Copied All!' : 'Copy Text'}</span>
            </button>

            <button
              id="btn-export-csv"
              onClick={onExportCsv}
              disabled={rows.length === 0}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Export as CSV"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>CSV</span>
            </button>

            <button
              id="btn-clear-matrix"
              onClick={onClearMatrix}
              disabled={rows.length === 0}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>

            <button
              id="btn-export-docx"
              onClick={onExportDocx}
              disabled={rows.length === 0 || isExportingDocx}
              className="flex items-center space-x-2 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-bold shadow-xs hover:shadow transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              <span>{isExportingDocx ? 'Generating Word Doc...' : '💾 Export Word (.docx)'}</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        {rows.length > 0 && (
          <div className="mt-3 pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search topics, objectives, dates, references, activities, Bloom's level..."
                className="w-full text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              />
            </div>

            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <label className="text-xs font-medium text-slate-600 whitespace-nowrap">Week:</label>
              <select
                value={filterWeek}
                onChange={(e) => setFilterWeek(e.target.value)}
                className="text-xs px-2 py-1.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="all">All Weeks ({rows.length})</option>
                {availableWeeks.map((w) => (
                  <option key={w} value={`W${w}`}>
                    Week {w}
                  </option>
                ))}
              </select>

              <label className="text-xs font-medium text-slate-600 whitespace-nowrap ml-1">Bloom's:</label>
              <select
                value={filterBloom}
                onChange={(e) => setFilterBloom(e.target.value)}
                className="text-xs px-2 py-1.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="all">All Levels</option>
                <option value="Remembering">Remembering</option>
                <option value="Understanding">Understanding</option>
                <option value="Applying">Applying</option>
                <option value="Analyzing">Analyzing</option>
                <option value="Evaluating">Evaluating</option>
                <option value="Creating">Creating</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Spreadsheet Treeview Grid */}
      <div className="flex-1 overflow-auto bg-slate-50/50 p-2 sm:p-4 custom-scrollbar">
        {rows.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-white rounded-xl border border-dashed border-slate-300">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
              <FileSpreadsheet className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-800 mb-1">No Schemes of Work Generated Yet</h3>
            <p className="text-xs text-slate-500 max-w-md mb-4 leading-relaxed">
              Configure your curriculum framework and syllabus in the left wizard, then click{' '}
              <strong className="text-blue-700">"⚡ Generate Schemes of Work Matrix"</strong>.
            </p>
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-lg border border-blue-200">
              <Clock className="w-4 h-4" />
              <span>Ready for {metadata.numberOfWeeks} Weeks × {metadata.lessonsPerWeek} Lessons/Week ({metadata.curriculumFramework.toUpperCase()})</span>
            </div>
          </div>
        ) : filteredRows.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
            <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-700">No lessons matched your search criteria.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setFilterWeek('all');
                setFilterBloom('all');
              }}
              className="mt-2 text-xs text-blue-600 hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-slate-300 shadow-xs overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider font-bold">
                  <th className="py-3 px-3 w-24 text-center border-r border-slate-800">
                    Week & Dates
                  </th>
                  <th className="py-3 px-3 w-40 border-r border-slate-800">
                    Topic / Subtopic
                  </th>
                  <th className="py-3 px-4 border-r border-slate-800 min-w-[240px]">
                    Learning Objectives & Bloom's Level
                  </th>
                  <th className="py-3 px-3 border-r border-slate-800 min-w-[150px]">
                    Textbook & Resources
                  </th>
                  <th className="py-3 px-3 border-r border-slate-800 min-w-[190px]">
                    Learning Activities & Inquiry
                  </th>
                  <th className="py-3 px-3 min-w-[130px]">
                    Assessment Method
                  </th>
                  <th className="py-3 px-2 w-28 text-center">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs text-slate-800 select-text">
                {filteredRows.map((row, idx) => {
                  const isEven = idx % 2 === 0;

                  return (
                    <tr
                      key={row.id}
                      className={`hover:bg-blue-50/60 transition-colors ${
                        isEven ? 'bg-white' : 'bg-slate-50/70'
                      }`}
                    >
                      {/* Week & Lesson + Date Range */}
                      <td className="py-2.5 px-3 text-center font-bold text-slate-900 border-r border-slate-200 align-top whitespace-nowrap">
                        <span className="inline-block px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-mono text-[11px]">
                          {row.weekLessonLabel}
                        </span>
                        {row.dateRange && (
                          <div className="text-[10px] text-slate-500 font-normal mt-1 flex items-center justify-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            {row.dateRange}
                          </div>
                        )}
                      </td>

                      {/* Topic / Subtopic */}
                      <td className="py-2.5 px-3 font-semibold text-slate-900 border-r border-slate-200 align-top">
                        <div className="flex items-start justify-between gap-1">
                          <span>{row.topic}</span>
                          {row.standardCode && (
                            <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-200 shrink-0">
                              {row.standardCode}
                            </span>
                          )}
                        </div>
                        {row.subtopic && (
                          <div className="text-[11px] font-normal text-slate-500 mt-0.5 italic">
                            {row.subtopic}
                          </div>
                        )}
                      </td>

                      {/* Specific Learning Objectives */}
                      <td className="py-2.5 px-4 text-slate-700 border-r border-slate-200 align-top leading-relaxed">
                        <div>{row.specificLearningObjectives}</div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          {row.bloomLevel && (
                            <span
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${getBloomBadgeColor(
                                row.bloomLevel
                              )}`}
                            >
                              Bloom: {row.bloomLevel}
                            </span>
                          )}
                          {row.coreCompetencies && (
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                              {row.coreCompetencies}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Textbook & Resources */}
                      <td className="py-2.5 px-3 text-slate-600 border-r border-slate-200 align-top text-[11px] leading-relaxed">
                        {row.referencesAndResources}
                      </td>

                      {/* Learning Activities */}
                      <td className="py-2.5 px-3 text-slate-700 border-r border-slate-200 align-top leading-relaxed">
                        <div>{row.learningActivities}</div>
                        {row.keyInquiryQuestion && (
                          <div className="mt-1 text-[11px] text-indigo-700 bg-indigo-50/60 p-1.5 rounded border border-indigo-100 italic">
                            <span className="font-semibold not-italic">Inquiry:</span> "{row.keyInquiryQuestion}"
                          </div>
                        )}
                      </td>

                      {/* Assessment Method */}
                      <td className="py-2.5 px-3 text-slate-700 border-r border-slate-200 align-top">
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                          <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                          {row.assessmentMethod}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-2.5 px-2 text-center align-top whitespace-nowrap">
                        <div className="flex flex-col gap-1 items-stretch">
                          {/* Lesson Plan Button */}
                          <button
                            onClick={() => onOpenLessonPlan(row)}
                            className="py-1 px-1.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                            title="Generate and view 4-stage daily lesson plan breakdown"
                          >
                            <BookOpenCheck className="w-3 h-3" />
                            <span>Lesson Plan</span>
                          </button>

                          {/* Quiz & Rubric Button */}
                          <button
                            onClick={() => onOpenAssessmentQuiz(row)}
                            className="py-1 px-1.5 rounded bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                            title="Generate 4-question formative assessment quiz with rubric"
                          >
                            <Award className="w-3 h-3" />
                            <span>Quiz & Scheme</span>
                          </button>

                          {/* Practical Lab Guide Button */}
                          <button
                            onClick={() => onOpenLabGuide(row)}
                            className="py-1 px-1.5 rounded bg-teal-50 hover:bg-teal-100 text-teal-700 border border-teal-200 text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                            title="Generate STEM laboratory protocol and apparatus checklist"
                          >
                            <FlaskConical className="w-3 h-3" />
                            <span>Lab / Practical</span>
                          </button>

                          {/* SEN & Differentiation Button */}
                          <button
                            onClick={() => onOpenDifferentiation(row)}
                            className="py-1 px-1.5 rounded bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                            title="Generate 3-tier leveled tasks and SEN / ELL accommodations"
                          >
                            <Layers className="w-3 h-3 text-purple-600" />
                            <span>SEN / Diff</span>
                          </button>

                          {/* Reorder & Control Icons */}
                          <div className="flex items-center justify-center space-x-1 mt-0.5 pt-1 border-t border-slate-200/60">
                            <button
                              onClick={() => onMoveRowUp(idx)}
                              disabled={idx === 0}
                              className="p-1 rounded hover:bg-slate-200 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                              title="Move lesson earlier"
                            >
                              <MoveUp className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => onMoveRowDown(idx)}
                              disabled={idx === filteredRows.length - 1}
                              className="p-1 rounded hover:bg-slate-200 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                              title="Move lesson later"
                            >
                              <MoveDown className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleCopySingleRow(row)}
                              className="p-1 rounded hover:bg-slate-200 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                              title="Copy single lesson text to clipboard"
                            >
                              {copiedRowId === row.id ? (
                                <Check className="w-3 h-3 text-emerald-600" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                            <button
                              onClick={() => onEditRow(row)}
                              className="p-1 rounded hover:bg-slate-200 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                              title="Edit Lesson Row"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => onDeleteRow(row.id)}
                              className="p-1 rounded hover:bg-rose-100 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                              title="Delete Lesson Row"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Table Footer Summary */}
      {rows.length > 0 && (
        <div className="p-3 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-2">
          <div className="flex items-center space-x-4">
            <span>
              Showing <strong>{filteredRows.length}</strong> of <strong>{rows.length}</strong> planned lessons
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline">
              Framework: <strong className="text-blue-700">{metadata.curriculumFramework.toUpperCase()}</strong>
            </span>
          </div>
          <div className="text-right text-[11px] text-slate-500">
            Export ready in standard Ministry/Board Landscape Format (.docx)
          </div>
        </div>
      )}
    </div>
  );
};

