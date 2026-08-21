export interface SchemeLessonRow {
  id: string;
  weekNumber: number;
  lessonNumber: number;
  weekLessonLabel: string; // e.g. "W1 L1"
  topic: string;
  specificLearningObjectives: string;
  referencesAndResources: string;
  learningActivities: string;
  assessmentMethod: string;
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
}

export interface PresetTemplate {
  id: string;
  name: string;
  subject: string;
  grade: string;
  term: string;
  weeks: number;
  lessonsPerWeek: number;
  syllabusText: string;
  textbookText: string;
  resources: string;
}

export interface GenerationOptions {
  useAI?: boolean;
  model?: string;
  pedagogicalFocus?: string;
}
