export type CurriculumFramework =
  | 'standard'
  | 'cbc'
  | 'cambridge'
  | 'ib'
  | 'uk_national'
  | 'us_ngss_ccss'
  | 'waec'
  | 'caps';

export type BloomLevel =
  | 'Remembering'
  | 'Understanding'
  | 'Applying'
  | 'Analyzing'
  | 'Evaluating'
  | 'Creating';

export type SupportedLanguage = 'en' | 'fr' | 'es' | 'sw' | 'ar' | 'pt' | 'de' | 'zh';

export interface SchemeLessonRow {
  id: string;
  weekNumber: number;
  lessonNumber: number;
  weekLessonLabel: string; // e.g. "W1 L1"
  dateRange?: string; // e.g. "15 Sep - 19 Sep"
  topic: string;
  subtopic?: string;
  specificLearningObjectives: string;
  bloomLevel?: BloomLevel;
  standardCode?: string; // e.g. "BIO.8.1.2" or "MS-LS1-1"
  referencesAndResources: string;
  learningActivities: string;
  assessmentMethod: string;
  keyInquiryQuestion?: string;
  coreCompetencies?: string;
  remarks?: string;
}

export interface SchemeMetadata {
  schoolName: string;
  teacherName: string;
  subjectName: string;
  gradeLevel: string;
  termSemester: string;
  academicYear: string;
  numberOfWeeks: number;
  lessonsPerWeek: number;
  availableResources: string;
  curriculumFramework: CurriculumFramework;
  termStartDate?: string; // YYYY-MM-DD
  hasMidtermBreak?: boolean;
  midtermWeekNumber?: number;
  midtermBreakWeek?: number;
  currentLanguage?: SupportedLanguage;
}

export interface DifferentiatedLessonPlan {
  lessonId: string;
  lessonLabel: string;
  subject: string;
  grade: string;
  topic: string;
  subtopic: string;
  tieredActivities: {
    foundation: string;
    standard: string;
    challenge: string;
  };
  senAccommodations: {
    adhd: string;
    dyslexia: string;
    autism: string;
    ell: string;
    visualHearing: string;
  };
  scaffoldingTechniques: string[];
  iepGoals: string[];
  assessmentAccommodations: string[];
}

export interface CurriculumStandardItem {
  id: string;
  framework: CurriculumFramework;
  code: string;
  subject: string;
  grade: string;
  strand: string;
  substrand: string;
  standardDescription: string;
  suggestedLearningActivities?: string[];
  coreCompetencies?: string[];
}

export interface AssessmentQuestion {
  id: string;
  questionNumber: number;
  type: 'multiple-choice' | 'short-answer' | 'structured' | 'inquiry-essay';
  bloomLevel: BloomLevel;
  questionText: string;
  options?: string[]; // for multiple choice
  correctAnswer: string;
  marks: number;
  rubricCriteria: string;
}

export interface LessonAssessmentQuiz {
  lessonId: string;
  lessonLabel: string;
  subject: string;
  grade: string;
  topic: string;
  totalMarks: number;
  timeAllowedMinutes: number;
  questions: AssessmentQuestion[];
  generalInstructions: string;
  teacherMarkingGuide: string;
}

export interface PracticalLabGuide {
  lessonId: string;
  lessonLabel: string;
  subject: string;
  grade: string;
  experimentTitle: string;
  durationMinutes: number;
  targetCompetencies: string[];
  apparatusAndReagents: string[];
  safetyPrecautions: string[];
  stepByStepProcedure: string[];
  expectedObservationTable: {
    step: string;
    expectedObservation: string;
    scientificInference: string;
  }[];
  postLabInquiryQuestions: string[];
  cleanupAndDisposal: string;
}

export interface CurriculumAnalyticsData {
  totalLessons: number;
  totalWeeks: number;
  averageLessonsPerWeek: number;
  bloomCounts: Record<BloomLevel, number>;
  hotsPercentage: number; // Higher Order Thinking Skills (Analyzing + Evaluating + Creating)
  lotsPercentage: number; // Lower Order Thinking Skills (Remembering + Understanding + Applying)
  assessmentDistribution: Record<string, number>;
  pacingPillar: 'Balanced' | 'Front-loaded' | 'Back-heavy' | 'Optimized';
  strandDistribution: { name: string; count: number; percentage: number }[];
}

export interface DailyLessonPlan {
  id: string;
  lessonId: string;
  weekLessonLabel: string;
  dateStr: string;
  subject: string;
  grade: string;
  topic: string;
  subtopic: string;
  durationMinutes: number;
  bloomLevel: BloomLevel;
  specificObjectives: string[];
  keyInquiryQuestion: string;
  prerequisites: string;
  learningResources: string[];
  stages: {
    stageName: string;
    durationMins: number;
    teacherActivities: string;
    learnerActivities: string;
    pointsToNote: string;
  }[];
  differentiation: {
    remedialSupport: string;
    extensionForAdvanced: string;
  };
  assessment: string;
  reflectionNotes: string;
}

export interface SavedSchemeProject {
  id: string;
  title: string;
  lastModified: number;
  metadata: SchemeMetadata;
  syllabusText: string;
  textbookText: string;
  rows: SchemeLessonRow[];
}

export interface PresetTemplate {
  id: string;
  name: string;
  framework: CurriculumFramework;
  subject: string;
  grade: string;
  term: string;
  weeks: number;
  lessonsPerWeek: number;
  syllabusText: string;
  textbookText: string;
  resources: string;
  description?: string;
}

export interface GenerationOptions {
  useAI?: boolean;
  model?: string;
  pedagogicalFocus?: string;
}

