import React, { useState, useEffect } from 'react';
import { X, Save, Check } from 'lucide-react';
import { BloomLevel, SchemeLessonRow } from '../types';

interface EditRowModalProps {
  row: SchemeLessonRow | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedRow: SchemeLessonRow) => void;
}

export const EditRowModal: React.FC<EditRowModalProps> = ({ row, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState<SchemeLessonRow | null>(null);

  useEffect(() => {
    if (row) {
      setFormData({ ...row });
    }
  }, [row]);

  if (!isOpen || !formData) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      onSave(formData);
      onClose();
    }
  };

  return (
    <div id="modal-edit-row" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              Edit Lesson Entry:
              <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-xs font-mono">
                {formData.weekLessonLabel}
              </span>
            </h3>
            <p className="text-xs text-slate-500">
              Modify curriculum objectives, Bloom's Taxonomy, inquiry questions, activities, or assessments.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Topic / Strand</label>
              <input
                type="text"
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white font-medium"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Subtopic / Sub-strand</label>
              <input
                type="text"
                value={formData.subtopic || ''}
                onChange={(e) => setFormData({ ...formData, subtopic: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
                placeholder="e.g. Chemical Digestion"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Bloom's Taxonomy Level</label>
              <select
                value={formData.bloomLevel || 'Understanding'}
                onChange={(e) => setFormData({ ...formData, bloomLevel: e.target.value as BloomLevel })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white font-medium"
              >
                <option value="Remembering">Remembering (Knowledge)</option>
                <option value="Understanding">Understanding (Comprehension)</option>
                <option value="Applying">Applying (Execution / Practice)</option>
                <option value="Analyzing">Analyzing (Investigation)</option>
                <option value="Evaluating">Evaluating (Critique & Justification)</option>
                <option value="Creating">Creating (Design & Synthesis)</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Calendar Date Range</label>
              <input
                type="text"
                value={formData.dateRange || ''}
                onChange={(e) => setFormData({ ...formData, dateRange: e.target.value })}
                placeholder="e.g. Sep 01 - Sep 05"
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Key Inquiry / Guiding Question
            </label>
            <input
              type="text"
              value={formData.keyInquiryQuestion || ''}
              onChange={(e) => setFormData({ ...formData, keyInquiryQuestion: e.target.value })}
              placeholder="e.g. How does the structure of the small intestine maximize nutrient absorption?"
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Specific Learning Objectives
            </label>
            <textarea
              rows={3}
              value={formData.specificLearningObjectives}
              onChange={(e) =>
                setFormData({ ...formData, specificLearningObjectives: e.target.value })
              }
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white leading-relaxed"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Textbook & Resource References
            </label>
            <input
              type="text"
              value={formData.referencesAndResources}
              onChange={(e) =>
                setFormData({ ...formData, referencesAndResources: e.target.value })
              }
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Learning Activities</label>
            <textarea
              rows={2}
              value={formData.learningActivities}
              onChange={(e) => setFormData({ ...formData, learningActivities: e.target.value })}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Assessment Method</label>
            <input
              type="text"
              value={formData.assessmentMethod}
              onChange={(e) => setFormData({ ...formData, assessmentMethod: e.target.value })}
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white"
            />
          </div>

          {/* Footer buttons */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
