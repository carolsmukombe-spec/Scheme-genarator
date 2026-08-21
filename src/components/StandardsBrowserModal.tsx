import React, { useState, useMemo } from 'react';
import {
  X,
  Search,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Plus,
  Filter,
  Layers,
  ArrowRight,
  BookmarkPlus,
  Compass,
  Check
} from 'lucide-react';
import { CurriculumFramework, CurriculumStandardItem, SchemeLessonRow, SchemeMetadata } from '../types';
import { CURRICULUM_STANDARDS_DATABASE, FRAMEWORK_LABELS } from '../data/standardsDatabase';

interface StandardsBrowserModalProps {
  metadata: SchemeMetadata;
  rows: SchemeLessonRow[];
  isOpen: boolean;
  onClose: () => void;
  onInsertToSyllabus: (selectedStandardsText: string) => void;
  onAutoMatchToMatrix: (matchedRows: SchemeLessonRow[]) => void;
}

export const StandardsBrowserModal: React.FC<StandardsBrowserModalProps> = ({
  metadata,
  rows,
  isOpen,
  onClose,
  onInsertToSyllabus,
  onAutoMatchToMatrix,
}) => {
  const [selectedFramework, setSelectedFramework] = useState<string>(metadata.curriculumFramework || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStandardIds, setSelectedStandardIds] = useState<string[]>([]);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  // Filter standards
  const filteredStandards = useMemo(() => {
    return CURRICULUM_STANDARDS_DATABASE.filter((std) => {
      const matchFramework =
        selectedFramework === 'all' || std.framework === selectedFramework;
      const matchQuery =
        searchQuery.trim() === '' ||
        std.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        std.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        std.strand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        std.substrand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        std.standardDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFramework && matchQuery;
    });
  }, [selectedFramework, searchQuery]);

  if (!isOpen) return null;

  const toggleSelect = (id: string) => {
    setSelectedStandardIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAllFiltered = () => {
    const ids = filteredStandards.map((s) => s.id);
    setSelectedStandardIds(ids);
  };

  const handleClearSelection = () => {
    setSelectedStandardIds([]);
  };

  const handleInsertSelected = () => {
    const selected = CURRICULUM_STANDARDS_DATABASE.filter((s) =>
      selectedStandardIds.includes(s.id)
    );
    if (selected.length === 0) return;

    const formattedText = selected
      .map(
        (s) =>
          `[${s.code}] ${s.strand} - ${s.substrand}:\n• ${s.standardDescription}\nSuggested Activities: ${s.suggestedLearningActivities?.join('; ') || 'Practical investigation.'}\n`
      )
      .join('\n');

    onInsertToSyllabus(formattedText);
    setAppliedSuccess(true);
    setTimeout(() => {
      setAppliedSuccess(false);
      onClose();
    }, 1200);
  };

  // Auto match standard codes to current matrix rows based on keyword similarity
  const handleAutoMatch = () => {
    if (rows.length === 0) return;

    const updatedRows = rows.map((row) => {
      // Find best matching standard in the database
      const rowText = `${row.topic} ${row.subtopic || ''} ${row.specificLearningObjectives}`.toLowerCase();
      let bestMatch: CurriculumStandardItem | null = null;
      let highestScore = 0;

      for (const std of CURRICULUM_STANDARDS_DATABASE) {
        let score = 0;
        const stdKeywords = [
          ...std.strand.toLowerCase().split(/\s+/),
          ...std.substrand.toLowerCase().split(/\s+/),
          ...std.standardDescription.toLowerCase().split(/\s+/),
        ].filter((w) => w.length > 3);

        for (const kw of stdKeywords) {
          if (rowText.includes(kw)) {
            score++;
          }
        }

        if (score > highestScore && score >= 2) {
          highestScore = score;
          bestMatch = std;
        }
      }

      if (bestMatch) {
        return {
          ...row,
          standardCode: bestMatch.code,
        };
      }
      return row;
    });

    onAutoMatchToMatrix(updatedRows);
    setAppliedSuccess(true);
    setTimeout(() => {
      setAppliedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div
      id="modal-standards-browser"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/95">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  National Curriculum Standards & Outcome Codes Library
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-semibold">
                  Verified Outcome DB
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Browse, search, and map official curriculum syllabus benchmarks across national systems.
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

        {/* Search & Filter Toolbar */}
        <div className="p-3.5 bg-slate-100/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center flex-wrap gap-2 flex-1 min-w-[280px]">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[180px]">
              <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search standard code, strand, topic, or keyword (e.g. '0610', 'cell', 'linear')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
              />
            </div>

            {/* Framework Select */}
            <select
              value={selectedFramework}
              onChange={(e) => setSelectedFramework(e.target.value)}
              className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="all">All National Frameworks</option>
              {Object.entries(FRAMEWORK_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.name} ({v.region})
                </option>
              ))}
            </select>
          </div>

          {/* Selection Stats and Buttons */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-600">
              {selectedStandardIds.length} Selected
            </span>

            <button
              onClick={handleSelectAllFiltered}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-200 text-slate-700 border border-slate-300 text-[11px] font-medium transition-colors cursor-pointer"
            >
              Select Filtered
            </button>

            {selectedStandardIds.length > 0 && (
              <button
                onClick={handleClearSelection}
                className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-200 text-slate-700 border border-slate-300 text-[11px] font-medium transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Standards List View */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs custom-scrollbar">
          {filteredStandards.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <BookOpen className="w-10 h-10 mx-auto mb-2 text-slate-300" />
              <div className="font-bold text-slate-700 text-sm">No Matching Curriculum Standards</div>
              <p className="text-xs mt-1">Try clearing search terms or selecting 'All National Frameworks'.</p>
            </div>
          ) : (
            filteredStandards.map((std) => {
              const isSelected = selectedStandardIds.includes(std.id);
              const frameworkInfo = FRAMEWORK_LABELS[std.framework as CurriculumFramework] || {
                name: std.framework,
                badge: std.framework,
              };

              return (
                <div
                  key={std.id}
                  onClick={() => toggleSelect(std.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'bg-blue-50/70 border-blue-500 shadow-xs'
                      : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50/50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => {}}
                    className="mt-1 rounded border-slate-300 text-blue-600 focus:ring-blue-500 pointer-events-none"
                  />

                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-blue-700 bg-blue-100/80 px-2 py-0.5 rounded text-[11px] border border-blue-200">
                          {std.code}
                        </span>
                        <span className="font-bold text-slate-900 text-xs">{std.subject}</span>
                        <span className="text-slate-500 text-[11px]">({std.grade})</span>
                      </div>

                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold border border-slate-200">
                        {frameworkInfo.badge}
                      </span>
                    </div>

                    <div className="text-[11px] font-semibold text-slate-700">
                      {std.strand} <span className="text-slate-400">›</span> {std.substrand}
                    </div>

                    <p className="text-slate-800 text-[11px] leading-relaxed">
                      {std.standardDescription}
                    </p>

                    {std.suggestedLearningActivities && (
                      <div className="pt-1.5 flex items-center flex-wrap gap-1 text-[10px] text-slate-500">
                        <span className="font-semibold text-slate-600">Activities:</span>
                        {std.suggestedLearningActivities.map((act, i) => (
                          <span key={i} className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">
                            {act}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={handleAutoMatch}
              disabled={rows.length === 0}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-bold transition-all disabled:opacity-40 cursor-pointer"
              title="Automatically match syllabus standard codes to each lesson in the current matrix"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Auto-Tag Standard Codes to Matrix</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              onClick={handleInsertSelected}
              disabled={selectedStandardIds.length === 0}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold transition-all shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {appliedSuccess ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
              <span>
                {appliedSuccess
                  ? 'Inserted Successfully!'
                  : `Insert (${selectedStandardIds.length}) into Syllabus Box`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
