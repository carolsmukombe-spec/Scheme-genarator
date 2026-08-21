import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { InputWizardPanel } from './components/InputWizardPanel';
import { MatrixGrid } from './components/MatrixGrid';
import { PythonScriptModal } from './components/PythonScriptModal';
import { EditRowModal } from './components/EditRowModal';
import { DailyLessonPlanModal } from './components/DailyLessonPlanModal';
import { PrintView } from './components/PrintView';
import { SchemeMetadata, SchemeLessonRow, DailyLessonPlan } from './types';
import { PRESET_TEMPLATES } from './data/templates';
import { generateSchemeMatrix, generateDailyLessonPlan } from './utils/schemeGenerator';
import { exportSchemeToDocx } from './utils/docxExporter';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export default function App() {
  const initialPreset = PRESET_TEMPLATES[0];

  const [metadata, setMetadata] = useState<SchemeMetadata>({
    schoolName: 'St. Lawrence High School',
    teacherName: 'Senior Educator',
    subjectName: initialPreset.subject,
    gradeLevel: initialPreset.grade,
    termSemester: initialPreset.term,
    academicYear: '2026/2027',
    numberOfWeeks: initialPreset.weeks,
    lessonsPerWeek: initialPreset.lessonsPerWeek,
    availableResources: initialPreset.resources,
    curriculumFramework: initialPreset.framework,
    termStartDate: '2026-09-01',
    hasMidtermBreak: true,
    midtermBreakWeek: 6,
  });

  const [syllabusText, setSyllabusText] = useState(initialPreset.syllabusText);
  const [textbookText, setTextbookText] = useState(initialPreset.textbookText);
  const [rows, setRows] = useState<SchemeLessonRow[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);

  // Modals and Views
  const [isPythonModalOpen, setIsPythonModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<SchemeLessonRow | null>(null);
  const [selectedLessonPlan, setSelectedLessonPlan] = useState<DailyLessonPlan | null>(null);
  const [isPrintView, setIsPrintView] = useState(false);

  // Notification Toast
  const [toast, setToast] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  const showToast = (type: 'success' | 'error' | 'info', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  // Initial generation on first mount
  useEffect(() => {
    const generated = generateSchemeMatrix(metadata, syllabusText, textbookText);
    setRows(generated);
  }, []);

  // Algorithmic Sequential Generation
  const handleGenerateAlgorithm = () => {
    setIsGenerating(true);
    try {
      const generated = generateSchemeMatrix(metadata, syllabusText, textbookText);
      setRows(generated);
      showToast(
        'success',
        `⚡ Successfully generated ${generated.length} lessons for ${metadata.subjectName} (${metadata.curriculumFramework.toUpperCase()} • ${metadata.numberOfWeeks} Wks × ${metadata.lessonsPerWeek} L/Wk)`
      );
    } catch (err: any) {
      showToast('error', `Generation failed: ${err.message || 'Unknown error'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  // Open Daily Lesson Plan
  const handleOpenLessonPlan = (row: SchemeLessonRow) => {
    const plan = generateDailyLessonPlan(row, metadata);
    setSelectedLessonPlan(plan);
  };

  // Gemini AI-Enhanced Generation
  const handleGenerateAI = async () => {
    setIsGenerating(true);
    showToast('info', '🤖 Contacting Gemini AI for pedagogical alignment...');

    try {
      const res = await fetch('/api/gemini/generate-scheme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...metadata,
          syllabusText,
          textbookText,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        // Fallback gracefully to algorithmic generator
        console.warn('AI generation endpoint fallback:', data.error);
        const fallbackRows = generateSchemeMatrix(metadata, syllabusText, textbookText);
        setRows(fallbackRows);
        showToast(
          'info',
          `AI service responded with fallback: Generated ${fallbackRows.length} lessons via algorithmic mapping.`
        );
        return;
      }

      if (data.data?.lessons && Array.isArray(data.data.lessons)) {
        const aiRows: SchemeLessonRow[] = data.data.lessons.map(
          (l: any, idx: number) => ({
            id: `row-ai-${idx}-${Date.now()}`,
            weekNumber: l.weekNumber || Math.floor(idx / metadata.lessonsPerWeek) + 1,
            lessonNumber: l.lessonNumber || (idx % metadata.lessonsPerWeek) + 1,
            weekLessonLabel: l.weekLessonLabel || `W${Math.floor(idx / metadata.lessonsPerWeek) + 1} L${(idx % metadata.lessonsPerWeek) + 1}`,
            topic: l.topic || 'Curriculum Topic',
            specificLearningObjectives: l.specificLearningObjectives || 'Understand core objectives',
            referencesAndResources: l.referencesAndResources || 'Standard Textbook',
            learningActivities: l.learningActivities || 'Guided instruction & practice',
            assessmentMethod: l.assessmentMethod || 'Formative assessment',
            remarks: 'AI Aligned',
          })
        );

        setRows(aiRows);
        showToast(
          'success',
          `✨ Gemini AI successfully generated ${aiRows.length} aligned lessons with Bloom's Taxonomy!`
        );
      }
    } catch (err: any) {
      console.error('AI generation error:', err);
      // Fallback
      const fallbackRows = generateSchemeMatrix(metadata, syllabusText, textbookText);
      setRows(fallbackRows);
      showToast(
        'info',
        `Generated ${fallbackRows.length} lessons using offline sequential mapping engine.`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  // Reset to default
  const handleReset = () => {
    setMetadata({
      schoolName: 'St. Lawrence High School',
      teacherName: 'Senior Educator',
      subjectName: initialPreset.subject,
      gradeLevel: initialPreset.grade,
      termSemester: initialPreset.term,
      academicYear: '2026/2027',
      numberOfWeeks: initialPreset.weeks,
      lessonsPerWeek: initialPreset.lessonsPerWeek,
      availableResources: initialPreset.resources,
    });
    setSyllabusText(initialPreset.syllabusText);
    setTextbookText(initialPreset.textbookText);
    const defaultRows = generateSchemeMatrix(
      {
        ...metadata,
        numberOfWeeks: initialPreset.weeks,
        lessonsPerWeek: initialPreset.lessonsPerWeek,
      },
      initialPreset.syllabusText,
      initialPreset.textbookText
    );
    setRows(defaultRows);
    showToast('info', 'Reset all inputs to default Biology template.');
  };

  // Clear Matrix
  const handleClearMatrix = () => {
    setRows([]);
    showToast('info', 'Schemes of Work matrix cleared.');
  };

  // Word DOCX Export
  const handleExportDocx = async () => {
    if (rows.length === 0) {
      showToast('error', 'Please generate the Schemes of Work matrix first.');
      return;
    }
    setIsExportingDocx(true);
    try {
      await exportSchemeToDocx(metadata, rows);
      showToast('success', '💾 Microsoft Word (.docx) document downloaded successfully!');
    } catch (err: any) {
      console.error('Docx export error:', err);
      showToast('error', `Failed to export DOCX: ${err.message}`);
    } finally {
      setIsExportingDocx(false);
    }
  };

  // CSV Export
  const handleExportCsv = () => {
    if (rows.length === 0) return;
    const headers = [
      'Week & Lesson',
      'Topic / Subtopic',
      'Specific Learning Objectives',
      'Textbook & Resources',
      'Learning Activities',
      'Assessment Method',
    ];
    const csvLines = [headers.join(',')];

    for (const r of rows) {
      const escape = (str: string) => `"${(str || '').replace(/"/g, '""')}"`;
      csvLines.push(
        [
          escape(r.weekLessonLabel),
          escape(r.topic),
          escape(r.specificLearningObjectives),
          escape(r.referencesAndResources),
          escape(r.learningActivities),
          escape(r.assessmentMethod),
        ].join(',')
      );
    }

    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Scheme_of_Work_${metadata.subjectName}_${metadata.termSemester}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('success', '📊 CSV spreadsheet exported successfully!');
  };

  // Add new blank lesson
  const handleAddRow = () => {
    const nextWeek = rows.length > 0 ? rows[rows.length - 1].weekNumber : 1;
    const nextLesson = rows.length > 0 ? (rows[rows.length - 1].lessonNumber % metadata.lessonsPerWeek) + 1 : 1;
    const newWeekNum = nextLesson === 1 && rows.length > 0 ? nextWeek + 1 : nextWeek;

    const newRow: SchemeLessonRow = {
      id: `row-custom-${Date.now()}`,
      weekNumber: newWeekNum,
      lessonNumber: nextLesson,
      weekLessonLabel: `W${newWeekNum} L${nextLesson}`,
      topic: 'New Topic',
      specificLearningObjectives: 'By the end of the lesson, learners should be able to...',
      referencesAndResources: 'Textbook Reference',
      learningActivities: 'Guided classroom instruction and exercises.',
      assessmentMethod: 'Formative questioning & worksheet',
    };

    setRows([...rows, newRow]);
    showToast('success', `Added custom lesson slot ${newRow.weekLessonLabel}`);
  };

  // Delete row
  const handleDeleteRow = (id: string) => {
    setRows(rows.filter((r) => r.id !== id));
  };

  // Save edited row
  const handleSaveRow = (updated: SchemeLessonRow) => {
    setRows(rows.map((r) => (r.id === updated.id ? updated : r)));
    showToast('success', `Updated lesson ${updated.weekLessonLabel}`);
  };

  if (isPrintView) {
    return (
      <PrintView
        metadata={metadata}
        rows={rows}
        onBack={() => setIsPrintView(false)}
        onExportDocx={handleExportDocx}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-900">
      {/* Top Header */}
      <Header
        metadata={metadata}
        rows={rows}
        onOpenPythonModal={() => setIsPythonModalOpen(true)}
        onPrint={() => setIsPrintView(true)}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 flex flex-col lg:flex-row gap-4 overflow-hidden">
        {/* Left Side: Input Panel (40% width on large screens) */}
        <div className="w-full lg:w-[380px] xl:w-[420px] shrink-0 h-[600px] lg:h-[calc(100vh-100px)]">
          <InputWizardPanel
            metadata={metadata}
            syllabusText={syllabusText}
            textbookText={textbookText}
            isGenerating={isGenerating}
            onMetadataChange={setMetadata}
            onSyllabusChange={setSyllabusText}
            onTextbookChange={setTextbookText}
            onGenerateAlgorithm={handleGenerateAlgorithm}
            onGenerateAI={handleGenerateAI}
            onReset={handleReset}
          />
        </div>

        {/* Right Side: Spreadsheet Grid Preview (60%+ width) */}
        <div className="flex-1 h-[600px] lg:h-[calc(100vh-100px)] min-w-0">
          <MatrixGrid
            rows={rows}
            metadata={metadata}
            isExportingDocx={isExportingDocx}
            onExportDocx={handleExportDocx}
            onClearMatrix={handleClearMatrix}
            onEditRow={setEditingRow}
            onDeleteRow={handleDeleteRow}
            onAddRow={handleAddRow}
            onExportCsv={handleExportCsv}
            onOpenLessonPlan={handleOpenLessonPlan}
          />
        </div>
      </main>

      {/* Standalone Python Desktop App Modal */}
      <PythonScriptModal
        isOpen={isPythonModalOpen}
        onClose={() => setIsPythonModalOpen(false)}
      />

      {/* Edit Row Modal */}
      <EditRowModal
        row={editingRow}
        isOpen={editingRow !== null}
        onClose={() => setEditingRow(null)}
        onSave={handleSaveRow}
      />

      {/* Daily Lesson Plan Modal */}
      <DailyLessonPlanModal
        plan={selectedLessonPlan}
        isOpen={selectedLessonPlan !== null}
        onClose={() => setSelectedLessonPlan(null)}
      />

      {/* Floating Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-xl border flex items-center space-x-3 text-xs font-medium max-w-md animate-in slide-in-from-bottom-5 duration-200 ${
            toast.type === 'success'
              ? 'bg-emerald-950 text-emerald-100 border-emerald-800'
              : toast.type === 'error'
              ? 'bg-rose-950 text-rose-100 border-rose-800'
              : 'bg-slate-900 text-slate-100 border-slate-800'
          }`}
        >
          {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
          {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />}
          {toast.type === 'info' && <Info className="w-4 h-4 text-sky-400 shrink-0" />}
          <span className="flex-1">{toast.message}</span>
          <button onClick={() => setToast(null)} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
