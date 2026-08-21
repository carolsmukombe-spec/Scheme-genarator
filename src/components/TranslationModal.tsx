import React, { useState } from 'react';
import {
  X,
  Languages,
  Globe,
  Check,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  FileText
} from 'lucide-react';
import { SchemeLessonRow, SchemeMetadata, SupportedLanguage } from '../types';
import { SUPPORTED_LANGUAGES, translateSchemeRows, requestAITranslation } from '../utils/translationEngine';

interface TranslationModalProps {
  metadata: SchemeMetadata;
  rows: SchemeLessonRow[];
  isOpen: boolean;
  onClose: () => void;
  onApplyTranslation: (translatedRows: SchemeLessonRow[], lang: SupportedLanguage) => void;
}

export const TranslationModal: React.FC<TranslationModalProps> = ({
  metadata,
  rows,
  isOpen,
  onClose,
  onApplyTranslation,
}) => {
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>(
    metadata.currentLanguage || 'fr'
  );
  const [isTranslating, setIsTranslating] = useState(false);
  const [previewRows, setPreviewRows] = useState<SchemeLessonRow[]>(() =>
    translateSchemeRows(rows.slice(0, 3), 'fr')
  );

  if (!isOpen) return null;

  const handleLanguageChange = (lang: SupportedLanguage) => {
    setSelectedLang(lang);
    setPreviewRows(translateSchemeRows(rows.slice(0, 3), lang));
  };

  const handleApply = async () => {
    setIsTranslating(true);
    try {
      // Try AI translation, fallback to local engine
      const translated = await requestAITranslation(rows, metadata, selectedLang);
      onApplyTranslation(translated, selectedLang);
      onClose();
    } catch (e) {
      console.error('Translation error:', e);
      const translated = translateSchemeRows(rows, selectedLang);
      onApplyTranslation(translated, selectedLang);
      onClose();
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <div
      id="modal-translation"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/95">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Multilingual Scheme & Curriculum Translator
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-semibold">
                  8 International Languages
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Translate entire Schemes of Work, lesson objectives, and pedagogical activities.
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

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs custom-scrollbar">
          {/* Target Language Selection Grid */}
          <div className="space-y-2">
            <label className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
              <Languages className="w-4 h-4 text-blue-600" />
              <span>Select Target Instructional Language</span>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SUPPORTED_LANGUAGES.map((lang) => {
                const isSelected = selectedLang === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/80 shadow-xs ring-1 ring-blue-500'
                        : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xl">{lang.flag}</span>
                      {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                    </div>

                    <div className="mt-2">
                      <div className="font-bold text-slate-900 text-xs">{lang.name}</div>
                      <div className="text-slate-500 text-[11px] font-medium">{lang.nativeName}</div>
                    </div>

                    {lang.isRTL && (
                      <span className="mt-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 self-start">
                        RTL Script
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Translation Live Preview */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-blue-600" />
                <span>Translation Sample Preview (First 3 Lessons)</span>
              </span>
              <span className="text-[11px] text-slate-500 font-mono">
                {rows.length} Total Lessons will be translated
              </span>
            </div>

            <div className="space-y-2">
              {previewRows.map((pRow, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-white border border-slate-200 rounded-lg space-y-1 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-blue-700 text-xs">
                      {pRow.weekLessonLabel}: {pRow.topic}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Sample #{idx + 1}</span>
                  </div>
                  <p className="text-slate-700 text-[11px] leading-relaxed">
                    {pRow.specificLearningObjectives}
                  </p>
                  <p className="text-slate-500 text-[10px] italic">
                    {pRow.learningActivities}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl flex items-start gap-2 text-slate-700 text-[11px]">
            <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <p>
              Applying translation will instantly update your on-screen matrix, Word (.docx) export, CSV, daily lesson plans, and formative quizzes into the selected language. You can revert back to English at any time.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={handleApply}
            disabled={isTranslating}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold transition-all shadow-xs disabled:opacity-50 cursor-pointer"
          >
            {isTranslating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Languages className="w-3.5 h-3.5" />}
            <span>{isTranslating ? 'Translating Matrix...' : 'Translate Entire Scheme'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
