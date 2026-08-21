import React from 'react';
import { BookOpen, Sparkles, Download, Printer, Code2, CheckCircle2, FolderOpen, Globe, Compass, Layers } from 'lucide-react';
import { SchemeMetadata, SchemeLessonRow } from '../types';

interface HeaderProps {
  metadata: SchemeMetadata;
  rows: SchemeLessonRow[];
  savedCount: number;
  onOpenPythonModal: () => void;
  onOpenPortfolio: () => void;
  onOpenStandards: () => void;
  onOpenTranslation: () => void;
  onPrint: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  metadata,
  rows,
  savedCount,
  onOpenPythonModal,
  onOpenPortfolio,
  onOpenStandards,
  onOpenTranslation,
  onPrint,
}) => {
  const totalLessons = rows.length;
  const uniqueTopics = new Set(rows.map(r => r.topic)).size;

  return (
    <header id="main-header" className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shadow-inner">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                  AI Schemes of Work Generator
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                    Pro Edition
                  </span>
                </h1>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Automated Syllabus & Textbook Timeline Mapping with Standards Alignment, SEN Matrix & Multilingual Translation
              </p>
            </div>
          </div>

          {/* Quick Actions & Modals */}
          <div className="flex items-center space-x-2 sm:space-x-2.5">
            <button
              id="btn-open-standards"
              onClick={onOpenStandards}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 hover:border-slate-600 transition-colors shadow-xs cursor-pointer"
              title="Search national curriculum standards & official outcome codes"
            >
              <Compass className="w-4 h-4 text-sky-400" />
              <span className="hidden sm:inline">Standards DB</span>
            </button>

            <button
              id="btn-open-translation"
              onClick={onOpenTranslation}
              disabled={totalLessons === 0}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 hover:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-xs cursor-pointer"
              title="Translate scheme into French, Spanish, Swahili, Arabic, etc."
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Translate</span>
            </button>

            <button
              id="btn-open-portfolio"
              onClick={onOpenPortfolio}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-600/90 hover:bg-blue-600 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              title="Open multi-subject schemes library and portfolio"
            >
              <FolderOpen className="w-4 h-4" />
              <span>Library</span>
              {savedCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-white text-[10px] font-mono">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              id="btn-open-python-modal"
              onClick={onOpenPythonModal}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 hover:border-slate-600 transition-colors shadow-sm cursor-pointer"
              title="View & Download Standalone Python (Tkinter/ttk) Desktop Script"
            >
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span className="hidden lg:inline">Python App</span>
            </button>

            <button
              id="btn-print-view"
              onClick={onPrint}
              disabled={totalLessons === 0}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 hover:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-sky-400" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

