import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { InputWizardPanel } from './components/InputWizardPanel';
import { MatrixGrid } from './components/MatrixGrid';
import { PythonScriptModal } from './components/PythonScriptModal';
import { EditRowModal } from './components/EditRowModal';
import { DailyLessonPlanModal } from './components/DailyLessonPlanModal';
import { AssessmentQuizModal } from './components/AssessmentQuizModal';
import { PracticalLabGuideModal } from './components/PracticalLabGuideModal';
import { AnalyticsDashboardModal } from './components/AnalyticsDashboardModal';
import { SchemePortfolioModal } from './components/SchemePortfolioModal';
import { BatchDateShiftModal } from './components/BatchDateShiftModal';
import { DifferentiatedInstructionModal } from './components/DifferentiatedInstructionModal';
import { StandardsBrowserModal } from './components/StandardsBrowserModal';
import { TranslationModal } from './components/TranslationModal';
import { PrintView } from './components/PrintView';
import {
  SchemeMetadata,
  SchemeLessonRow,
  DailyLessonPlan,
  LessonAssessmentQuiz,
  PracticalLabGuide,
  SavedSchemeProject,
  DifferentiatedLessonPlan,
  SupportedLanguage,
} from './types';
import { PRESET_TEMPLATES } from './data/templates';
import {
  generateSchemeMatrix,
  generateDailyLessonPlan,
  generateAssessmentQuiz,
  generatePracticalLabGuide,
  calculateCurriculumAnalytics,
  reorderSchemeRows,
  shiftSchemeDates,
} from './utils/schemeGenerator';
import { generateDifferentiatedPlan } from './utils/differentiationEngine';
import { exportSchemeToDocx } from './utils/docxExporter';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const STORAGE_KEY = 'ai_schemes_portfolio_v1';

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
    midtermWeekNumber: 6,
  });

  const [syllabusText, setSyllabusText] = useState(initialPreset.syllabusText);
  const [textbookText, setTextbookText] = useState(initialPreset.textbookText);
  const [rows, setRows] = useState<SchemeLessonRow[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);

  // Saved portfolio
  const [savedProjects, setSavedProjects] = useState<SavedSchemeProject[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save projects to localStorage on update
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProjects));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }, [savedProjects]);

  // Modals and Views
  const [isPythonModalOpen, setIsPythonModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<SchemeLessonRow | null>(null);
  const [selectedLessonPlan, setSelectedLessonPlan] = useState<DailyLessonPlan | null>(null);
  const [selectedQuiz, setSelectedQuiz] = useState<LessonAssessmentQuiz | null>(null);
  const [selectedLabGuide, setSelectedLabGuide] = useState<PracticalLabGuide | null>(null);
  const [selectedDiffPlan, setSelectedDiffPlan] = useState<DifferentiatedLessonPlan | null>(null);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const [isDateShiftOpen, setIsDateShiftOpen] = useState(false);
  const [isStandardsOpen, setIsStandardsOpen] = useState(false);
  const [isTranslationOpen, setIsTranslationOpen] = useState(false);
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

  // Open Formative Quiz
  const handleOpenQuiz = (row: SchemeLessonRow) => {
    const quiz = generateAssessmentQuiz(row, metadata);
    setSelectedQuiz(quiz);
  };

  // Open Practical Lab Guide
  const handleOpenLabGuide = (row: SchemeLessonRow) => {
    const lab = generatePracticalLabGuide(row, metadata);
    setSelectedLabGuide(lab);
  };

  // Open SEN & Differentiated Accommodations
  const handleOpenDifferentiation = (row: SchemeLessonRow) => {
    const plan = generateDifferentiatedPlan(row, metadata);
    setSelectedDiffPlan(plan);
  };

  // Insert Standards into Syllabus text box
  const handleInsertStandardsToSyllabus = (selectedStandardsText: string) => {
    const updated = syllabusText.trim()
      ? `${syllabusText}\n\n--- OFFICIAL CURRICULUM STANDARDS ---\n${selectedStandardsText}`
      : selectedStandardsText;
    setSyllabusText(updated);
    showToast('success', 'Inserted selected curriculum standards into Syllabus workspace.');
  };

  // Auto match standard codes across matrix
  const handleAutoMatchStandards = (updatedRows: SchemeLessonRow[]) => {
    setRows(updatedRows);
    showToast('success', 'Matched & tagged national standard codes to scheme matrix lessons.');
  };

  // Apply multilingual translation
  const handleApplyTranslation = (translatedRows: SchemeLessonRow[], lang: SupportedLanguage) => {
    setRows(translatedRows);
    setMetadata({
      ...metadata,
      currentLanguage: lang,
    });
    showToast('success', `🌐 Successfully translated Scheme of Work matrix (${lang.toUpperCase()}).`);
  };

  // Move row up
  const handleMoveRowUp = (index: number) => {
    if (index <= 0) return;
    const reordered = reorderSchemeRows(rows, index, index - 1);
    setRows(reordered);
    showToast('info', 'Shifted lesson sequence order');
  };

  // Move row down
  const handleMoveRowDown = (index: number) => {
    if (index >= rows.length - 1) return;
    const reordered = reorderSchemeRows(rows, index, index + 1);
    setRows(reordered);
    showToast('info', 'Shifted lesson sequence order');
  };

  // Batch Date Shift
  const handleApplyDateShift = (startDate: string, hasMidterm: boolean, midtermWeek: number) => {
    const updatedMetadata = {
      ...metadata,
      termStartDate: startDate,
      hasMidtermBreak: hasMidterm,
      midtermBreakWeek: midtermWeek,
      midtermWeekNumber: midtermWeek,
    };
    setMetadata(updatedMetadata);
    const updatedRows = shiftSchemeDates(rows, startDate, hasMidterm, midtermWeek);
    setRows(updatedRows);
    showToast('success', `📅 Recalculated term dates from ${startDate} with 5-day school cycles.`);
  };

  // Save current project to portfolio
  const handleSaveToPortfolio = (title: string) => {
    const newProject: SavedSchemeProject = {
      id: `proj-${Date.now()}`,
      title,
      lastModified: Date.now(),
      metadata,
      syllabusText,
      textbookText,
      rows,
    };

    setSavedProjects((prev) => [newProject, ...prev]);
    showToast('success', `Saved "${title}" to your scheme portfolio!`);
  };

  // Load project from portfolio
  const handleLoadProject = (project: SavedSchemeProject) => {
    setMetadata(project.metadata);
    setSyllabusText(project.syllabusText);
    setTextbookText(project.textbookText);
    setRows(project.rows);
    showToast('success', `Loaded "${project.title}" into workspace.`);
  };

  // Delete project
  const handleDeleteProject = (id: string) => {
    setSavedProjects((prev) => prev.filter((p) => p.id !== id));
    showToast('info', 'Removed scheme from portfolio.');
  };

  // Import backup
  const handleImportBackup = (imported: SavedSchemeProject[]) => {
    setSavedProjects((prev) => [...imported, ...prev]);
    showToast('success', `Imported ${imported.length} schemes into library.`);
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
            subtopic: l.subtopic || '',
            specificLearningObjectives: l.specificLearningObjectives || 'Understand core objectives',
            bloomLevel: l.bloomLevel || 'Understanding',
            keyInquiryQuestion: l.keyInquiryQuestion || '',
            coreCompetencies: l.coreCompetencies || '',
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
      curriculumFramework: initialPreset.framework,
      termStartDate: '2026-09-01',
      hasMidtermBreak: true,
      midtermBreakWeek: 6,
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
    showToast('info', 'Reset all inputs to default template.');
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
      'Dates',
      'Topic / Subtopic',
      'Specific Learning Objectives',
      "Bloom's Level",
      'Key Inquiry Question',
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
          escape(r.dateRange || ''),
          escape(r.topic + (r.subtopic ? ` - ${r.subtopic}` : '')),
          escape(r.specificLearningObjectives),
          escape(r.bloomLevel || ''),
          escape(r.keyInquiryQuestion || ''),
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
      bloomLevel: 'Understanding',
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

  const analyticsData = calculateCurriculumAnalytics(rows, metadata);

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
        savedCount={savedProjects.length}
        onOpenPythonModal={() => setIsPythonModalOpen(true)}
        onOpenPortfolio={() => setIsPortfolioOpen(true)}
        onOpenStandards={() => setIsStandardsOpen(true)}
        onOpenTranslation={() => setIsTranslationOpen(true)}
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
            onOpenStandards={() => setIsStandardsOpen(true)}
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
            onOpenAssessmentQuiz={handleOpenQuiz}
            onOpenLabGuide={handleOpenLabGuide}
            onOpenDifferentiation={handleOpenDifferentiation}
            onOpenAnalytics={() => setIsAnalyticsOpen(true)}
            onOpenDateShift={() => setIsDateShiftOpen(true)}
            onMoveRowUp={handleMoveRowUp}
            onMoveRowDown={handleMoveRowDown}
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

      {/* Formative Assessment & Marking Rubric Modal */}
      <AssessmentQuizModal
        quiz={selectedQuiz}
        isOpen={selectedQuiz !== null}
        onClose={() => setSelectedQuiz(null)}
      />

      {/* Practical Lab & Experiment Guide Modal */}
      <PracticalLabGuideModal
        guide={selectedLabGuide}
        isOpen={selectedLabGuide !== null}
        onClose={() => setSelectedLabGuide(null)}
      />

      {/* Differentiated Instruction & SEN Accommodations Modal */}
      <DifferentiatedInstructionModal
        plan={selectedDiffPlan}
        metadata={metadata}
        isOpen={selectedDiffPlan !== null}
        onClose={() => setSelectedDiffPlan(null)}
      />

      {/* National Curriculum Standards Library Modal */}
      <StandardsBrowserModal
        metadata={metadata}
        rows={rows}
        isOpen={isStandardsOpen}
        onClose={() => setIsStandardsOpen(false)}
        onInsertToSyllabus={handleInsertStandardsToSyllabus}
        onAutoMatchToMatrix={handleAutoMatchStandards}
      />

      {/* Multilingual Translation Modal */}
      <TranslationModal
        metadata={metadata}
        rows={rows}
        isOpen={isTranslationOpen}
        onClose={() => setIsTranslationOpen(false)}
        onApplyTranslation={handleApplyTranslation}
      />

      {/* Curriculum Analytics Dashboard */}
      <AnalyticsDashboardModal
        analytics={analyticsData}
        metadata={metadata}
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
      />

      {/* Scheme Portfolio & Multi-Subject Library */}
      <SchemePortfolioModal
        currentProject={{
          metadata,
          syllabusText,
          textbookText,
          rows,
        }}
        savedProjects={savedProjects}
        isOpen={isPortfolioOpen}
        onClose={() => setIsPortfolioOpen(false)}
        onSaveCurrent={handleSaveToPortfolio}
        onLoadProject={handleLoadProject}
        onDeleteProject={handleDeleteProject}
        onImportBackup={handleImportBackup}
      />

      {/* Academic Calendar Batch Date Shifter */}
      <BatchDateShiftModal
        metadata={metadata}
        rows={rows}
        isOpen={isDateShiftOpen}
        onClose={() => setIsDateShiftOpen(false)}
        onApplyShift={handleApplyDateShift}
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

