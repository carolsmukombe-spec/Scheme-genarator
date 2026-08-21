export type CurriculumFramework = 'standard' | 'cbc' | 'cambridge' | 'ib';

export type BloomLevel =
  | 'Remembering'
  | 'Understanding'
  | 'Applying'
  | 'Analyzing'
  | 'Evaluating'
  | 'Creating';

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

