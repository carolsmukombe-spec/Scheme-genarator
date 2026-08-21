import React, { useState } from 'react';
import {
  X,
  FolderOpen,
  Save,
  Copy,
  Trash2,
  Download,
  Upload,
  BookOpen,
  Calendar,
  Check,
  PlusCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { SavedSchemeProject, SchemeLessonRow, SchemeMetadata } from '../types';

interface SchemePortfolioModalProps {
  currentProject: {
    metadata: SchemeMetadata;
    syllabusText: string;
    textbookText: string;
    rows: SchemeLessonRow[];
  };
  savedProjects: SavedSchemeProject[];
  isOpen: boolean;
  onClose: () => void;
  onSaveCurrent: (title: string) => void;
  onLoadProject: (project: SavedSchemeProject) => void;
  onDeleteProject: (id: string) => void;
  onImportBackup: (importedProjects: SavedSchemeProject[]) => void;
}

export const SchemePortfolioModal: React.FC<SchemePortfolioModalProps> = ({
  currentProject,
  savedProjects,
  isOpen,
  onClose,
  onSaveCurrent,
  onLoadProject,
  onDeleteProject,
  onImportBackup,
}) => {
  const [newTitle, setNewTitle] = useState(
    `${currentProject.metadata.subjectName || 'Subject'} (${currentProject.metadata.gradeLevel || 'Grade'}) - ${currentProject.metadata.termSemester || 'Term 1'}`
  );
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onSaveCurrent(newTitle.trim());
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleExportBackup = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(savedProjects, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `Schemes_Portfolio_Backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (Array.isArray(json)) {
          onImportBackup(json);
        } else if (json.id && json.metadata) {
          onImportBackup([json]);
        }
      } catch (err) {
        alert('Invalid JSON backup file');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div
      id="modal-scheme-portfolio"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/95">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Scheme of Work Portfolio & Library
              </h3>
              <p className="text-xs text-slate-500">
                Save, switch, duplicate, and archive multiple subjects, grades, and terms.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleExportBackup}
              disabled={savedProjects.length === 0}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold disabled:opacity-40 transition-colors cursor-pointer"
              title="Export all schemes as a single JSON backup"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" />
              <span>Backup (.json)</span>
            </button>

            <label className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition-colors cursor-pointer">
              <Upload className="w-3.5 h-3.5 text-emerald-600" />
              <span>Import</span>
              <input
                type="file"
                accept=".json"
                onChange={handleImportFile}
                className="hidden"
              />
            </label>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs custom-scrollbar">
          {/* Save Current Scheme Box */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-bold text-blue-950 flex items-center gap-1.5">
                <Save className="w-4 h-4 text-blue-600" />
                <span>Save Active Workspace Scheme to Portfolio</span>
              </div>
              <span className="text-[11px] text-blue-700 font-medium">
                {currentProject.rows.length} Lessons Generated
              </span>
            </div>

            <form onSubmit={handleSave} className="flex gap-2">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Scheme Title (e.g. Grade 8 Integrated Science - Term 1)"
                className="flex-1 text-xs px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 font-medium"
                required
              />
              <button
                type="submit"
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold transition-all shadow-xs cursor-pointer"
              >
                {saveSuccess ? <Check className="w-3.5 h-3.5" /> : <PlusCircle className="w-3.5 h-3.5" />}
                <span>{saveSuccess ? 'Saved!' : 'Save Scheme'}</span>
              </button>
            </form>
          </div>

          {/* Saved Schemes List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
                Saved Portfolio Schemes ({savedProjects.length})
              </h4>
              <span className="text-[11px] text-slate-500">Stored safely in browser storage</span>
            </div>

            {savedProjects.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-2 opacity-50" />
                <div className="font-bold text-slate-700 text-xs">No Schemes Saved Yet</div>
                <p className="text-slate-500 text-xs mt-1">
                  Save your active scheme above to build your multi-subject departmental repository.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {savedProjects.map((p) => (
                  <div
                    key={p.id}
                    className="p-3.5 bg-white border border-slate-200 hover:border-blue-300 rounded-xl shadow-2xs hover:shadow-xs transition-all space-y-2.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-mono font-semibold text-[10px] border border-blue-200">
                          {p.metadata.curriculumFramework.toUpperCase()}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(p.lastModified).toLocaleDateString()}
                        </span>
                      </div>

                      <h5 className="font-bold text-slate-900 text-xs mt-1.5 line-clamp-1" title={p.title}>
                        {p.title}
                      </h5>

                      <p className="text-slate-500 text-[11px] mt-0.5">
                        {p.metadata.subjectName} • {p.metadata.gradeLevel} • {p.metadata.termSemester}
                      </p>
                      <div className="text-[11px] text-slate-600 font-medium mt-1">
                        ⏱ {p.rows.length} Lessons ({p.metadata.numberOfWeeks} Wks × {p.metadata.lessonsPerWeek} L/Wk)
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <button
                        onClick={() => {
                          onLoadProject(p);
                          onClose();
                        }}
                        className="px-3 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-[11px] transition-colors cursor-pointer"
                      >
                        Load Workspace
                      </button>

                      <button
                        onClick={() => onDeleteProject(p.id)}
                        className="p-1 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                        title="Delete saved scheme"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Manage institutional term syllabi and lesson archives seamlessly</span>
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
