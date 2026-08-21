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
  Check
} from 'lucide-react';
import { SchemeLessonRow, SchemeMetadata } from '../types';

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
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterWeek, setFilterWeek] = useState<string>('all');
  const [copiedRowId, setCopiedRowId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const filteredRows = rows.filter((row) => {
    const matchesSearch =
      row.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.specificLearningObjectives.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.referencesAndResources.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.learningActivities.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.assessmentMethod.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.weekLessonLabel.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesWeek = filterWeek === 'all' || `W${row.weekNumber}` === filterWeek;

    return matchesSearch && matchesWeek;
  });

  const availableWeeks = Array.from(new Set<number>(rows.map((r) => r.weekNumber))).sort(
    (a, b) => a - b
  );

  const handleCopySingleRow = async (row: SchemeLessonRow) => {
    const text = [
      `Lesson: ${row.weekLessonLabel}`,
      `Topic: ${row.topic}`,
      `Objectives: ${row.specificLearningObjectives}`,
      `Resources: ${row.referencesAndResources}`,
      `Activities: ${row.learningActivities}`,
      `Assessment: ${row.assessmentMethod}`
    ].join('\n');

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
    const header = `${metadata.schoolName || 'SCHEME OF WORK'}\nSubject: ${metadata.subjectName} (${metadata.gradeLevel}) | Term: ${metadata.termSemester}\n\n`;
    const formatted = rows
      .map(
        (r) =>
          `[${r.weekLessonLabel}] ${r.topic}\n- Objectives: ${r.specificLearningObjectives}\n- Textbook/Resources: ${r.referencesAndResources}\n- Activities: ${r.learningActivities}\n- Assessment: ${r.assessmentMethod}\n`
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
                    {rows.length} Lessons Generated
                  </span>
                )}
              </h2>
              <p className="text-xs text-slate-500">
                {metadata.subjectName} • {metadata.gradeLevel} • {metadata.termSemester}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center flex-wrap gap-2">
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
              <span>Clear Matrix</span>
            </button>

            <button
              id="btn-export-docx"
              onClick={onExportDocx}
              disabled={rows.length === 0 || isExportingDocx}
              className="flex items-center space-x-2 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-bold shadow-xs hover:shadow transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              <span>{isExportingDocx ? 'Generating Word Doc...' : '💾 Export to Microsoft Word (.docx)'}</span>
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
                placeholder="Search topics, objectives, references, activities, assessments..."
                className="w-full text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              />
            </div>

            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <label className="text-xs font-medium text-slate-600 whitespace-nowrap">Filter Week:</label>
              <select
                value={filterWeek}
                onChange={(e) => setFilterWeek(e.target.value)}
                className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="all">All Weeks ({rows.length})</option>
                {availableWeeks.map((w) => (
                  <option key={w} value={`W${w}`}>
                    Week {w}
                  </option>
                ))}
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
              Configure your timeline and curriculum syllabus on the left panel, then click{' '}
              <strong className="text-blue-700">"⚡ Generate Schemes of Work Matrix"</strong> to map the lessons.
            </p>
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-lg border border-blue-200">
              <Clock className="w-4 h-4" />
              <span>Ready for {metadata.numberOfWeeks} Weeks × {metadata.lessonsPerWeek} Lessons/Week</span>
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
              }}
              className="mt-2 text-xs text-blue-600 hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-slate-300 shadow-xs overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider font-bold">
                  <th className="py-3 px-3 w-20 text-center border-r border-slate-800">
                    Week & Lesson
                  </th>
                  <th className="py-3 px-3 w-40 border-r border-slate-800">
                    Topic / Subtopic
                  </th>
                  <th className="py-3 px-4 border-r border-slate-800 min-w-[220px]">
                    Specific Learning Objectives
                  </th>
                  <th className="py-3 px-3 border-r border-slate-800 min-w-[160px]">
                    Textbook & Resource Reference
                  </th>
                  <th className="py-3 px-3 border-r border-slate-800 min-w-[180px]">
                    Learning Activities
                  </th>
                  <th className="py-3 px-3 min-w-[140px]">
                    Assessment Method
                  </th>
                  <th className="py-3 px-2 w-20 text-center">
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
                      {/* Week & Lesson */}
                      <td className="py-2.5 px-3 text-center font-bold text-slate-900 border-r border-slate-200 align-top whitespace-nowrap">
                        <span className="inline-block px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-mono text-[11px]">
                          {row.weekLessonLabel}
                        </span>
                      </td>

                      {/* Topic / Subtopic */}
                      <td className="py-2.5 px-3 font-semibold text-slate-900 border-r border-slate-200 align-top">
                        {row.topic}
                      </td>

                      {/* Specific Learning Objectives */}
                      <td className="py-2.5 px-4 text-slate-700 border-r border-slate-200 align-top leading-relaxed">
                        {row.specificLearningObjectives}
                      </td>

                      {/* Textbook & Resources */}
                      <td className="py-2.5 px-3 text-slate-600 border-r border-slate-200 align-top text-[11px] leading-relaxed">
                        {row.referencesAndResources}
                      </td>

                      {/* Learning Activities */}
                      <td className="py-2.5 px-3 text-slate-700 border-r border-slate-200 align-top leading-relaxed">
                        {row.learningActivities}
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
                        <div className="flex items-center justify-center space-x-1">
                          <button
                            onClick={() => handleCopySingleRow(row)}
                            className="p-1 rounded hover:bg-slate-200 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                            title="Copy single lesson text to clipboard"
                          >
                            {copiedRowId === row.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            onClick={() => onEditRow(row)}
                            className="p-1 rounded hover:bg-slate-200 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                            title="Edit Lesson Row"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteRow(row.id)}
                            className="p-1 rounded hover:bg-rose-100 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                            title="Delete Lesson Row"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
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
        <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center space-x-4">
            <span>
              Showing <strong>{filteredRows.length}</strong> of <strong>{rows.length}</strong> planned lessons
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline">
              Subject: <strong>{metadata.subjectName}</strong> ({metadata.gradeLevel})
            </span>
          </div>
          <div className="text-right text-[11px] text-slate-500">
            Export ready in standard Ministry/Board Landscape Format
          </div>
        </div>
      )}
    </div>
  );
};
