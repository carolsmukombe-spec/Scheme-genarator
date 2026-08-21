import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  ArrowRight,
  Check,
  AlertCircle,
  RefreshCw,
  Sparkles
} from 'lucide-react';
import { SchemeLessonRow, SchemeMetadata } from '../types';

interface BatchDateShiftModalProps {
  metadata: SchemeMetadata;
  rows: SchemeLessonRow[];
  isOpen: boolean;
  onClose: () => void;
  onApplyShift: (newStartDate: string, hasMidterm: boolean, midtermWeek: number) => void;
}

export const BatchDateShiftModal: React.FC<BatchDateShiftModalProps> = ({
  metadata,
  rows,
  isOpen,
  onClose,
  onApplyShift,
}) => {
  const [startDate, setStartDate] = useState(
    metadata.termStartDate || new Date().toISOString().slice(0, 10)
  );
  const [hasMidterm, setHasMidterm] = useState(metadata.hasMidtermBreak ?? true);
  const [midtermWeek, setMidtermWeek] = useState(metadata.midtermWeekNumber || 5);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApplyShift(startDate, hasMidterm, midtermWeek);
    onClose();
  };

  return (
    <div
      id="modal-batch-date-shift"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/95">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Academic Calendar & Date Range Shifter
              </h3>
              <p className="text-xs text-slate-500">
                Recalculate Monday–Friday instructional dates across all {rows.length} lessons.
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Term Opening Monday Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 font-medium"
              required
            />
            <p className="text-[11px] text-slate-500 mt-1">
              The first day of Week 1 teaching (e.g. 2026-09-01).
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <label className="font-semibold text-slate-800 flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasMidterm}
                  onChange={(e) => setHasMidterm(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span>Include Official Mid-Term Break / Assessment Week</span>
              </label>
            </div>

            {hasMidterm && (
              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-slate-600">Mid-Term Week Number:</span>
                <select
                  value={midtermWeek}
                  onChange={(e) => setMidtermWeek(Number(e.target.value))}
                  className="text-xs px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {Array.from({ length: metadata.numberOfWeeks || 12 }, (_, i) => i + 1).map((w) => (
                    <option key={w} value={w}>
                      Week {w}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl text-slate-700 text-[11px] flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span>
              All lessons in your matrix will be mapped automatically to calendar 5-day school cycles, formatted as e.g. <strong>"15 Sep – 19 Sep"</strong>.
            </span>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all shadow-xs cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Apply & Recalculate Dates</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
