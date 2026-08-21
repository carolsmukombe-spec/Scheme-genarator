import React, { useState } from 'react';
import {
  X,
  Download,
  Copy,
  Check,
  Terminal,
  FileCode2,
  Cpu,
  Sparkles,
  ExternalLink,
  Code2,
  FileText
} from 'lucide-react';
import { PYTHON_SCRIPT_SOURCE } from '../data/pythonScript';

interface PythonScriptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PythonScriptModal: React.FC<PythonScriptModalProps> = ({ isOpen, onClose }) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState(false);
  const [viewMode, setViewMode] = useState<'syntax' | 'raw'>('syntax');

  if (!isOpen) return null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(PYTHON_SCRIPT_SOURCE);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(
        'pip install python-docx && python ai_schemes_of_work_generator.py'
      );
      setCopiedCommand(true);
      setTimeout(() => setCopiedCommand(false), 2500);
    } catch (err) {
      console.error('Failed to copy command', err);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([PYTHON_SCRIPT_SOURCE], { type: 'text/x-python;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ai_schemes_of_work_generator.py';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const lines = PYTHON_SCRIPT_SOURCE.split('\n');

  return (
    <div id="modal-python-script" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-xs">
      <div className="bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden text-slate-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <FileCode2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                Standalone Python Desktop Application Code
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Tkinter + TTK + python-docx
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Single-file, self-contained desktop script ready to copy, save, and execute locally.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Controls & Quick Command Copy */}
        <div className="p-3 sm:p-4 bg-slate-900/90 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          {/* Quick Terminal Command */}
          <div className="flex items-center space-x-2 text-slate-300 bg-slate-950 px-3 py-2 rounded-lg border border-slate-800 font-mono flex-1 max-w-xl justify-between">
            <div className="flex items-center space-x-2 truncate">
              <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="truncate select-all text-slate-200">
                pip install python-docx && python ai_schemes_of_work_generator.py
              </span>
            </div>
            <button
              onClick={handleCopyCommand}
              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-emerald-400 transition-colors shrink-0 cursor-pointer"
              title="Copy terminal command"
            >
              {copiedCommand ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Code Copy & Download Controls */}
          <div className="flex items-center space-x-2">
            {/* View Mode Toggle */}
            <div className="flex items-center rounded-lg bg-slate-950 p-0.5 border border-slate-800">
              <button
                onClick={() => setViewMode('syntax')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium flex items-center space-x-1 transition-colors cursor-pointer ${
                  viewMode === 'syntax' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Syntax Highlighted View"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Highlighted</span>
              </button>
              <button
                onClick={() => setViewMode('raw')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium flex items-center space-x-1 transition-colors cursor-pointer ${
                  viewMode === 'raw' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Raw Text View"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Plain Text</span>
              </button>
            </div>

            <button
              id="btn-copy-python-code"
              onClick={handleCopyCode}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg font-bold border transition-all cursor-pointer ${
                copiedCode
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-sm'
                  : 'bg-slate-800 hover:bg-slate-700 text-white border-slate-600 hover:border-slate-500'
              }`}
              title="Copy full Python source code to clipboard"
            >
              {copiedCode ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4 text-blue-400" />}
              <span>{copiedCode ? 'Copied Full Code!' : '📋 Copy Full Code'}</span>
            </button>

            <button
              id="btn-download-python-file"
              onClick={handleDownload}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-bold transition-all shadow-sm cursor-pointer"
              title="Download as standalone .py script file"
            >
              <Download className="w-4 h-4" />
              <span>Download .py</span>
            </button>
          </div>
        </div>

        {/* Scrollable Code Viewer with Direct Select & Copy */}
        <div className="flex-1 overflow-auto bg-slate-950 p-4 font-mono text-[12px] leading-relaxed custom-scrollbar relative">
          {viewMode === 'raw' ? (
            <textarea
              readOnly
              value={PYTHON_SCRIPT_SOURCE}
              onClick={(e) => (e.target as HTMLTextAreaElement).select()}
              className="w-full h-full min-h-[400px] bg-transparent text-slate-200 font-mono text-xs focus:outline-none resize-none select-all"
              placeholder="Full code is selectable..."
            />
          ) : (
            <div className="min-w-[650px] select-text">
              {lines.map((line, idx) => (
                <div key={idx} className="flex hover:bg-slate-900/60 py-0.5 rounded-sm">
                  <span className="w-12 text-slate-600 select-none text-right pr-4 shrink-0 font-mono text-[11px]">
                    {idx + 1}
                  </span>
                  <span
                    className={
                      line.startsWith('#')
                        ? 'text-slate-500 italic'
                        : line.startsWith('class ') || line.startsWith('def ')
                        ? 'text-yellow-300 font-bold'
                        : line.includes('import ') || line.includes('from ')
                        ? 'text-indigo-300'
                        : line.includes('self.')
                        ? 'text-sky-300'
                        : line.includes('"""') || line.includes("'''")
                        ? 'text-emerald-400'
                        : line.includes('tk.') || line.includes('ttk.')
                        ? 'text-pink-300'
                        : 'text-slate-200'
                    }
                  >
                    {line}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3.5 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <span>
              <strong>{lines.length} lines</strong> of clean Python 3 (Object-Oriented Desktop Architecture)
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleCopyCode}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium underline cursor-pointer"
            >
              {copiedCode ? 'Code copied to clipboard!' : 'Click to copy full code'}
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
