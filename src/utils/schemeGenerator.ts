import { SchemeLessonRow, SchemeMetadata } from '../types';

interface ParsedBlock {
  topic: string;
  objectives: string[];
}

export function parseSyllabus(text: string): ParsedBlock[] {
  if (!text || text.trim() === '') return [];
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const blocks: ParsedBlock[] = [];
  let currentTopic = 'General Topic';
  let currentObjectives: string[] = [];

  for (const line of lines) {
    const isHeader =
      line.toLowerCase().startsWith('unit') ||
      line.toLowerCase().startsWith('topic') ||
      line.toLowerCase().startsWith('module') ||
      line.toLowerCase().startsWith('chapter') ||
      line.endsWith(':') ||
      /^[0-9]+[\.\:]\s+[A-Z]/.test(line);

    if (isHeader) {
      if (currentObjectives.length > 0) {
        blocks.push({ topic: currentTopic, objectives: currentObjectives });
        currentObjectives = [];
      }
      currentTopic = line.replace(/[:\-#*]/g, '').trim();
    } else {
      const cleanLine = line.replace(/^[\-\*\•\d\.\)\s]+/, '').trim();
      if (cleanLine.length > 0) {
        currentObjectives.push(cleanLine);
      }
    }
  }

  if (currentObjectives.length > 0) {
    blocks.push({ topic: currentTopic, objectives: currentObjectives });
  }

  return blocks;
}

export function parseTextbook(text: string): string[] {
  if (!text || text.trim() === '') return [];
  return text
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean)
    .map(l => l.replace(/^[\-\*\•\s]+/, '').trim())
    .filter(l => l.length > 0);
}

const ACTIVITY_TEMPLATES = [
  'Teacher introduces concepts using visual diagrams; learners engage in guided questioning and note-taking.',
  'Learners collaborate in pairs on practice problems, followed by peer-review and whole-class discussion.',
  'Hands-on experimental activity/simulation; learners record observations, analyze data, and summarize findings.',
  'Teacher provides worked examples on the board; learners complete step-by-step workbook exercises.',
  'Think-Pair-Share activity exploring real-life applications; learners create summary mind-maps.',
  'Interactive digital demonstration; learners complete an inquiry-based investigation worksheet.',
  'Small-group carousel activity solving case scenarios with plenary recap by teacher.'
];

const ASSESSMENT_TEMPLATES = [
  'Oral questioning & exit ticket reflection check',
  'Formative worksheet evaluation & peer assessment',
  'Observation rubric during practical tasks / exercises',
  'Short diagnostic 5-question recap quiz',
  'Graded homework assignment & error correction',
  'Group presentation & whiteboard solution check',
  'Structured end-of-subtopic revision quiz'
];

export function generateSchemeMatrix(
  meta: SchemeMetadata,
  syllabusText: string,
  textbookText: string
): SchemeLessonRow[] {
  const totalLessons = Math.max(1, meta.numberOfWeeks * meta.lessonsPerWeek);
  const parsedSyllabus = parseSyllabus(syllabusText);
  const parsedReferences = parseTextbook(textbookText);

  // Flatten all objectives with their parent topic
  interface FlatObjective {
    topic: string;
    objective: string;
  }

  let flatList: FlatObjective[] = [];
  if (parsedSyllabus.length > 0) {
    for (const b of parsedSyllabus) {
      for (const obj of b.objectives) {
        flatList.push({ topic: b.topic, objective: obj });
      }
    }
  }

  // Fallback if no objectives parsed
  if (flatList.length === 0) {
    const subject = meta.subjectName || 'Core Curriculum';
    flatList = [
      { topic: `${subject} Foundations`, objective: `Understand fundamental concepts and core terminology in ${subject}` },
      { topic: `${subject} Foundations`, objective: `Identify standard principles, formulas, and foundational models` },
      { topic: `Core Methods & Analysis`, objective: `Apply analytical techniques to solve structured problems step-by-step` },
      { topic: `Core Methods & Analysis`, objective: `Analyze experimental / empirical scenarios and interpret data sets` },
      { topic: `Advanced Applications`, objective: `Synthesize multidisciplinary applications and evaluate case studies` },
      { topic: `Revision & Consolidation`, objective: `Consolidate term topics through comprehensive practice tests and revision` }
    ];
  }

  // Fallback references if empty
  let refList = parsedReferences;
  if (refList.length === 0) {
    refList = [
      `Standard Course Textbook Chapter 1 (pp. 1-25)`,
      `Standard Course Textbook Chapter 2 (pp. 26-55)`,
      `Standard Course Textbook Chapter 3 (pp. 56-85)`,
      `Standard Course Textbook Chapter 4 (pp. 86-120)`,
      `Curriculum Guide & Supplementary Revision Materials`
    ];
  }

  const rows: SchemeLessonRow[] = [];
  let lessonCounter = 1;

  for (let w = 1; w <= meta.numberOfWeeks; w++) {
    for (let l = 1; l <= meta.lessonsPerWeek; l++) {
      const globalIndex = lessonCounter - 1;

      // Smart index distribution
      const objIndex = Math.floor((globalIndex / totalLessons) * flatList.length) % flatList.length;
      const refIndex = Math.floor((globalIndex / totalLessons) * refList.length) % refList.length;

      const currentItem = flatList[objIndex];
      let currentRef = refList[refIndex];

      // Append classroom resource if available
      if (meta.availableResources && meta.availableResources.trim()) {
        const resList = meta.availableResources.split(',').map(r => r.trim()).filter(Boolean);
        if (resList.length > 0) {
          const res = resList[globalIndex % resList.length];
          currentRef = `${currentRef} | Equipment: ${res}`;
        }
      }

      // Select distinct activity and assessment based on lesson position
      const isReviewLesson = l === meta.lessonsPerWeek && w % 3 === 0;
      const isIntroLesson = l === 1;

      let activity = ACTIVITY_TEMPLATES[globalIndex % ACTIVITY_TEMPLATES.length];
      let assessment = ASSESSMENT_TEMPLATES[globalIndex % ASSESSMENT_TEMPLATES.length];

      if (isReviewLesson) {
        activity = 'Consolidation session: learners complete timed practice drills and address misconceptions in small study circles.';
        assessment = 'Graded diagnostic mini-test and self-assessment checklist.';
      } else if (isIntroLesson) {
        activity = 'Diagnostic entry-hook and multimedia overview; learners brainstorm prior knowledge before teacher exposition.';
        assessment = 'Formative question-and-answer probe & key term inventory.';
      }

      // Format objective with active verb if not present
      let objectiveText = currentItem.objective;
      if (!/^(identify|explain|describe|calculate|evaluate|demonstrate|solve|analyze|outline|construct|differentiate)/i.test(objectiveText)) {
        objectiveText = `By the end of the lesson, learners should be able to: ${objectiveText.charAt(0).toLowerCase() + objectiveText.slice(1)}`;
      } else {
        objectiveText = `By the end of the lesson, learners should be able to ${objectiveText.charAt(0).toLowerCase() + objectiveText.slice(1)}`;
      }

      rows.push({
        id: `row-${w}-${l}-${Date.now()}`,
        weekNumber: w,
        lessonNumber: l,
        weekLessonLabel: `W${w} L${l}`,
        topic: currentItem.topic,
        specificLearningObjectives: objectiveText,
        referencesAndResources: currentRef,
        learningActivities: activity,
        assessmentMethod: assessment,
        remarks: 'Planned'
      });

      lessonCounter++;
    }
  }

  return rows;
}
