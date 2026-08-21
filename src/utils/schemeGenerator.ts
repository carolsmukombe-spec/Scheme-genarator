import { BloomLevel, CurriculumFramework, DailyLessonPlan, SchemeLessonRow, SchemeMetadata } from '../types';

interface ParsedBlock {
  topic: string;
  subtopic?: string;
  objectives: string[];
  inquiryQuestion?: string;
  competency?: string;
}

export function classifyBloomLevel(text: string): BloomLevel {
  const lower = text.toLowerCase();
  if (/(design|create|formulate|devise|compose|synthesize|invent|build|model)\b/.test(lower)) {
    return 'Creating';
  }
  if (/(evaluate|assess|justify|critique|judge|appraise|recommend|conclude)\b/.test(lower)) {
    return 'Evaluating';
  }
  if (/(analyze|compare|contrast|differentiate|distinguish|investigate|examine|categorize|deconstruct)\b/.test(lower)) {
    return 'Analyzing';
  }
  if (/(calculate|solve|apply|demonstrate|compute|implement|use|practice|perform|execute|illustrate)\b/.test(lower)) {
    return 'Applying';
  }
  if (/(explain|describe|summarize|discuss|classify|interpret|outline|paraphrase|clarify)\b/.test(lower)) {
    return 'Understanding';
  }
  return 'Remembering'; // Default base level (identify, define, list, name, state, recall)
}

export function computeWeekDateRange(
  startDateStr: string | undefined,
  weekIndex: number, // 1-based
  hasMidtermBreak: boolean = false,
  midtermWeek: number = 5
): { dateRange: string; isMidterm: boolean } {
  if (!startDateStr) {
    return { dateRange: '', isMidterm: false };
  }

  const baseDate = new Date(startDateStr);
  if (isNaN(baseDate.getTime())) {
    return { dateRange: '', isMidterm: false };
  }

  // Adjust for midterm break offset
  let effectiveWeekOffset = weekIndex - 1;
  const isMidterm = hasMidtermBreak && weekIndex === midtermWeek;

  const startDayOffset = effectiveWeekOffset * 7;
  const monday = new Date(baseDate);
  monday.setDate(baseDate.getDate() + startDayOffset);

  const friday = new Date(monday);
  friday.setDate(monday.getDate() + 4);

  const formatOpts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
  const mondayStr = monday.toLocaleDateString('en-GB', formatOpts);
  const fridayStr = friday.toLocaleDateString('en-GB', formatOpts);

  return {
    dateRange: `${mondayStr} – ${fridayStr}`,
    isMidterm
  };
}

export function parseSyllabus(text: string): ParsedBlock[] {
  if (!text || text.trim() === '') return [];
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const blocks: ParsedBlock[] = [];
  let currentTopic = 'General Topic';
  let currentSubtopic: string | undefined = undefined;
  let currentObjectives: string[] = [];

  for (const line of lines) {
    const isMainHeader =
      line.toLowerCase().startsWith('unit') ||
      line.toLowerCase().startsWith('strand') ||
      line.toLowerCase().startsWith('module') ||
      line.toLowerCase().startsWith('chapter') ||
      (line.endsWith(':') && !line.toLowerCase().startsWith('sub-strand'));

    const isSubHeader =
      line.toLowerCase().startsWith('sub-strand') ||
      line.toLowerCase().startsWith('subtopic') ||
      line.toLowerCase().startsWith('topic') ||
      /^[0-9]+[\.\:]\s+[A-Z]/.test(line);

    if (isMainHeader) {
      if (currentObjectives.length > 0) {
        blocks.push({
          topic: currentTopic,
          subtopic: currentSubtopic,
          objectives: currentObjectives
        });
        currentObjectives = [];
      }
      currentTopic = line.replace(/[:\-#*]/g, '').trim();
      currentSubtopic = undefined;
    } else if (isSubHeader) {
      if (currentObjectives.length > 0) {
        blocks.push({
          topic: currentTopic,
          subtopic: currentSubtopic,
          objectives: currentObjectives
        });
        currentObjectives = [];
      }
      currentSubtopic = line.replace(/[:\-#*]/g, '').trim();
    } else {
      const cleanLine = line.replace(/^[\-\*\•\d\.\)\s]+/, '').trim();
      if (cleanLine.length > 0) {
        currentObjectives.push(cleanLine);
      }
    }
  }

  if (currentObjectives.length > 0) {
    blocks.push({
      topic: currentTopic,
      subtopic: currentSubtopic,
      objectives: currentObjectives
    });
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

const CBC_COMPETENCIES = [
  'Critical thinking and problem solving',
  'Communication and collaboration',
  'Digital literacy & technological acuity',
  'Creativity and imagination',
  'Self-efficacy and personal initiative',
  'Citizenship and leadership values'
];

const CAMBRIDGE_AO_TAGS = [
  'AO1: Knowledge with understanding',
  'AO2: Handling information and problem solving',
  'AO3: Experimental skills and investigations'
];

const IB_CRITERIA = [
  'Criterion A: Knowing and understanding',
  'Criterion B: Inquiring and designing',
  'Criterion C: Processing and evaluating',
  'Criterion D: Reflecting on impacts of science/math'
];

const ACTIVITY_TEMPLATES = [
  'Teacher introduces concepts using visual diagrams; learners engage in guided questioning and structured note-taking.',
  'Learners collaborate in pairs on practice problems, followed by peer-review and whole-class discussion.',
  'Hands-on experimental activity/simulation; learners record observations, analyze data, and summarize findings.',
  'Teacher provides worked examples on the board; learners complete step-by-step workbook exercises.',
  'Think-Pair-Share activity exploring real-life applications; learners construct concept maps.',
  'Interactive digital demonstration; learners complete an inquiry-based investigation worksheet.',
  'Small-group carousel activity solving contextual case studies with plenary recap by teacher.'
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
  const framework: CurriculumFramework = meta.curriculumFramework || 'standard';

  // Flatten all objectives with parent topics
  interface FlatObjective {
    topic: string;
    subtopic?: string;
    objective: string;
  }

  let flatList: FlatObjective[] = [];
  if (parsedSyllabus.length > 0) {
    for (const b of parsedSyllabus) {
      for (const obj of b.objectives) {
        flatList.push({
          topic: b.topic,
          subtopic: b.subtopic,
          objective: obj
        });
      }
    }
  }

  // Fallback if empty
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

  // Fallback references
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
    const { dateRange, isMidterm } = computeWeekDateRange(
      meta.termStartDate,
      w,
      meta.hasMidtermBreak,
      meta.midtermWeekNumber || 5
    );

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

      // Pedagogical variation
      const isReviewLesson = l === meta.lessonsPerWeek && w % 3 === 0;
      const isIntroLesson = l === 1;

      let activity = ACTIVITY_TEMPLATES[globalIndex % ACTIVITY_TEMPLATES.length];
      let assessment = ASSESSMENT_TEMPLATES[globalIndex % ASSESSMENT_TEMPLATES.length];

      if (isMidterm) {
        activity = 'Midterm revision carousel, addressing previous misunderstandings and conducting structured formative assessments.';
        assessment = 'Midterm diagnostic assessment and progress feedback rubric.';
      } else if (isReviewLesson) {
        activity = 'Consolidation session: learners complete timed practice drills and address misconceptions in small study circles.';
        assessment = 'Graded diagnostic mini-test and self-assessment checklist.';
      } else if (isIntroLesson) {
        activity = 'Diagnostic entry-hook and multimedia overview; learners brainstorm prior knowledge before teacher exposition.';
        assessment = 'Formative question-and-answer probe & key term inventory.';
      }

      // Format objective with active verb if not present
      let rawObj = currentItem.objective;
      const bloomLevel = classifyBloomLevel(rawObj);

      let objectiveText = rawObj;
      if (!/^(identify|explain|describe|calculate|evaluate|demonstrate|solve|analyze|outline|construct|differentiate|define|investigate)/i.test(rawObj)) {
        objectiveText = `By the end of the lesson, learners should be able to: ${rawObj.charAt(0).toLowerCase() + rawObj.slice(1)}`;
      } else {
        objectiveText = `By the end of the lesson, learners should be able to ${rawObj.charAt(0).toLowerCase() + rawObj.slice(1)}`;
      }

      // Framework-specific metadata enrichment
      let coreCompetencies: string | undefined = undefined;
      let keyInquiryQuestion: string | undefined = undefined;

      if (framework === 'cbc') {
        coreCompetencies = CBC_COMPETENCIES[globalIndex % CBC_COMPETENCIES.length];
        keyInquiryQuestion = `How does understanding ${currentItem.subtopic || currentItem.topic} help solve challenges in our community?`;
      } else if (framework === 'cambridge') {
        const ao = CAMBRIDGE_AO_TAGS[globalIndex % CAMBRIDGE_AO_TAGS.length];
        coreCompetencies = ao;
        keyInquiryQuestion = `How do mathematical and scientific models allow us to predict outcomes in ${currentItem.topic}?`;
      } else if (framework === 'ib') {
        const crit = IB_CRITERIA[globalIndex % IB_CRITERIA.length];
        coreCompetencies = crit;
        keyInquiryQuestion = `Statement of Inquiry: How does ${currentItem.topic} illustrate the interaction between human systems and the natural world?`;
      }

      rows.push({
        id: `row-${w}-${l}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        weekNumber: w,
        lessonNumber: l,
        weekLessonLabel: `W${w} L${l}`,
        dateRange: dateRange || undefined,
        topic: isMidterm ? `[Mid-Term Assessment] ${currentItem.topic}` : currentItem.topic,
        subtopic: currentItem.subtopic,
        specificLearningObjectives: objectiveText,
        bloomLevel,
        referencesAndResources: currentRef,
        learningActivities: activity,
        assessmentMethod: assessment,
        keyInquiryQuestion,
        coreCompetencies,
        remarks: isMidterm ? 'Mid-Term Break / Review' : 'Planned'
      });

      lessonCounter++;
    }
  }

  return rows;
}

export function generateDailyLessonPlan(
  row: SchemeLessonRow,
  metadata: SchemeMetadata
): DailyLessonPlan {
  const bloom = row.bloomLevel || classifyBloomLevel(row.specificLearningObjectives);
  const cleanObj = row.specificLearningObjectives.replace(/^By the end of the lesson, learners should be able to:?\s*/i, '');

  const resourcesList = row.referencesAndResources
    .split('|')
    .map(s => s.trim())
    .filter(Boolean);

  const inquiryQ =
    row.keyInquiryQuestion ||
    `Why is understanding ${row.topic} crucial for analyzing real-world systems and practical problem solving?`;

  return {
    id: `plan-${row.id}`,
    lessonId: row.id,
    weekLessonLabel: row.weekLessonLabel,
    dateStr: row.dateRange || `Week ${row.weekNumber} Lesson ${row.lessonNumber}`,
    subject: metadata.subjectName || 'Subject',
    grade: metadata.gradeLevel || 'Secondary Level',
    topic: row.topic,
    subtopic: row.subtopic || row.topic,
    durationMinutes: 45,
    bloomLevel: bloom,
    specificObjectives: [
      `Define and explain the core principles of ${row.topic}.`,
      `Apply step-by-step methods to ${cleanObj}.`,
      `Collaborate with peers to evaluate and solve practice exercises accurately.`
    ],
    keyInquiryQuestion: inquiryQ,
    prerequisites: `Learners should have basic foundational knowledge of previous lessons in ${metadata.subjectName} and key terminology.`,
    learningResources: resourcesList.length > 0 ? resourcesList : ['Prescribed Textbook', 'Interactive whiteboard / blackboard', 'Worksheet hand-outs'],
    stages: [
      {
        stageName: '1. Introduction & Hook (Set Induction)',
        durationMins: 5,
        teacherActivities: `Teacher presents an intriguing real-world hook or diagnostic question relating to "${row.topic}". Solicits quick oral responses to gauge prior understanding.`,
        learnerActivities: 'Learners brainstorm ideas in pairs, respond to teacher probing questions, and write down the daily inquiry question.',
        pointsToNote: 'Ensure active participation and activate schema.'
      },
      {
        stageName: '2. Teacher Exposition & Modeling',
        durationMins: 15,
        teacherActivities: `Teacher explicitly explains key concepts using structured visual diagrams and works through 2 concrete examples on the board, emphasizing common pitfalls and notation.`,
        learnerActivities: 'Learners take concise structured notes, copy the modeled examples, and ask clarifying questions on problem-solving steps.',
        pointsToNote: 'Check for understanding using cold-calling and mini-whiteboard checks.'
      },
      {
        stageName: '3. Guided & Collaborative Learner Practice',
        durationMins: 15,
        teacherActivities: 'Teacher circulates the room providing targeted scaffolding to struggling pairs while offering extension challenges to fast finishers. Monitors peer discussions.',
        learnerActivities: 'Learners work in pairs or small groups on assigned exercise sets, explaining their reasoning to peers and cross-verifying solutions.',
        pointsToNote: 'Provide positive reinforcement and identify shared misconceptions.'
      },
      {
        stageName: '4. Plenary, Exit Ticket & Reflection',
        durationMins: 10,
        teacherActivities: 'Teacher conducts a rapid plenary recap of the main lesson objectives and administers an exit ticket check.',
        learnerActivities: 'Learners complete the 2-minute exit ticket individually, summarize key takeaways in their learning journals, and note the homework assignment.',
        pointsToNote: 'Collect exit slips to inform the next lesson.'
      }
    ],
    differentiation: {
      remedialSupport: 'Provide step-by-step formula sheets, guided sentence starters, and paired peer tutoring.',
      extensionForAdvanced: 'Assign open-ended investigative application problems and peer mentoring roles.'
    },
    assessment: row.assessmentMethod || 'Formative exit ticket and observation during collaborative group tasks.',
    reflectionNotes: 'To be completed by the teacher after the lesson delivery (engagement levels, pacing, and areas needing reinforcement).'
  };
}

export function generateAssessmentQuiz(
  row: SchemeLessonRow,
  metadata: SchemeMetadata
): import('../types').LessonAssessmentQuiz {
  const bloom = row.bloomLevel || classifyBloomLevel(row.specificLearningObjectives);
  const topic = row.topic;
  const subtopic = row.subtopic || row.topic;

  return {
    lessonId: row.id,
    lessonLabel: row.weekLessonLabel,
    subject: metadata.subjectName || 'Subject',
    grade: metadata.gradeLevel || 'Secondary Level',
    topic: `${topic} (${subtopic})`,
    totalMarks: 25,
    timeAllowedMinutes: 30,
    generalInstructions: 'Answer all questions in the spaces provided. Show all working clearly where calculations are required.',
    questions: [
      {
        id: `q-1-${row.id}`,
        questionNumber: 1,
        type: 'multiple-choice',
        bloomLevel: 'Remembering',
        questionText: `Which of the following best defines the primary concept of ${subtopic}?`,
        options: [
          `A) The fundamental principle describing the mechanism of ${subtopic}.`,
          `B) An unrelated secondary phenomenon occurring in isolated conditions.`,
          `C) A theoretical constant with no observable physical application.`,
          `D) A temporary reaction that dissipates immediately without effect.`
        ],
        correctAnswer: 'A',
        marks: 2,
        rubricCriteria: 'Award 2 marks for correct option A; 0 marks otherwise.'
      },
      {
        id: `q-2-${row.id}`,
        questionNumber: 2,
        type: 'short-answer',
        bloomLevel: 'Understanding',
        questionText: `Explain why understanding ${subtopic} is essential when analyzing systems in ${metadata.subjectName}. State two key reasons.`,
        correctAnswer: `1. It allows direct calculation and prediction of system behaviors.\n2. It provides foundational clarity for subsequent advanced topics in ${metadata.subjectName}.`,
        marks: 4,
        rubricCriteria: '2 marks for reason 1 with valid scientific/mathematical terminology; 2 marks for reason 2.'
      },
      {
        id: `q-3-${row.id}`,
        questionNumber: 3,
        type: 'structured',
        bloomLevel: 'Applying',
        questionText: `A practical scenario requires applying principles of ${subtopic} to solve a structured problem:\n(a) Identify the required variables and formulas.\n(b) Step through the solution process and state your final conclusion clearly.`,
        correctAnswer: `(a) Correct variables identified with appropriate standard units (3 marks).\n(b) Step-by-step execution following mathematical/logical principles, arriving at valid conclusion (4 marks).`,
        marks: 7,
        rubricCriteria: '3 marks for part (a) setup and identification; 4 marks for part (b) logical progression and final answer.'
      },
      {
        id: `q-4-${row.id}`,
        questionNumber: 4,
        type: 'inquiry-essay',
        bloomLevel: bloom === 'Creating' || bloom === 'Evaluating' ? bloom : 'Analyzing',
        questionText: `${row.keyInquiryQuestion || `Critically analyze how the principles of ${subtopic} can be applied to solve a modern real-world problem. Justify your reasoning with supporting evidence.`}`,
        correctAnswer: `Comprehensive response demonstrating in-depth critical thinking, synthesis of concept principles, coherent argument structure, and realistic real-world evaluation.`,
        marks: 12,
        rubricCriteria: 'Band 1 (10-12m): Thorough analysis with exceptional depth and evidence. Band 2 (6-9m): Competent analysis with good understanding. Band 3 (1-5m): Basic descriptive points with limited justification.'
      }
    ],
    teacherMarkingGuide: `Complete marking key for ${metadata.subjectName} (${row.weekLessonLabel}). Grade constructively, awarding partial marks for valid reasoning and correct procedural working steps.`
  };
}

export function generatePracticalLabGuide(
  row: SchemeLessonRow,
  metadata: SchemeMetadata
): import('../types').PracticalLabGuide {
  const cleanTopic = row.topic.replace(/\[.*?\]/g, '').trim();
  const subtopic = row.subtopic || cleanTopic;

  const apparatus = row.referencesAndResources.includes('| Equipment:')
    ? row.referencesAndResources.split('| Equipment:')[1].split(',').map(s => s.trim())
    : [
        'Safety goggles & lab coats',
        'Precision digital balance / calibrated measuring cylinder',
        'Test tubes, beaker rack & stirring rods',
        'Digital stopwatch & temperature probe',
        'Standard reagent sample / experimental specimen kit'
      ];

  return {
    lessonId: row.id,
    lessonLabel: row.weekLessonLabel,
    subject: metadata.subjectName || 'Science & Technical',
    grade: metadata.gradeLevel || 'Secondary Level',
    experimentTitle: `Practical Investigation: Empirical Analysis of ${subtopic}`,
    durationMinutes: 60,
    targetCompetencies: [
      'Accurate apparatus assembly and calibration',
      'Systematic data collection, measurement & tabulations',
      'Scientific error mitigation and analytical deduction',
      'Laboratory safety compliance & risk management'
    ],
    apparatusAndReagents: apparatus,
    safetyPrecautions: [
      'Wear protective eye goggles and laboratory coats throughout the procedure.',
      'Handle glassware with caution; report any cracks or spills immediately to the teacher.',
      'Ensure work benches are dry and free of obstruction before beginning.',
      'Never ingest chemicals; dispose of waste only in designated hazardous receptacles.'
    ],
    stepByStepProcedure: [
      `Step 1: Set up the experimental apparatus for testing ${subtopic} according to the standardized diagram on the board.`,
      'Step 2: Calibrate all measuring sensors/instruments to baseline zero before commencing trials.',
      `Step 3: Introduce the controlled specimen/variable and record initial baseline observations in Table 1.`,
      `Step 4: Conduct three repeated measurement trials for consistency; record time intervals and quantifiable changes.`,
      'Step 5: Calculate mean values and determine percentage uncertainty across all measured parameters.'
    ],
    expectedObservationTable: [
      {
        step: 'Trial 1 (Baseline)',
        expectedObservation: `Steady quantifiable reaction/measurement consistent with ${subtopic} theory.`,
        scientificInference: `Confirms initial theoretical hypothesis under standard laboratory conditions.`
      },
      {
        step: 'Trial 2 (Variable Adjustment)',
        expectedObservation: `Proportional change in rate/magnitude corresponding to increased test variable.`,
        scientificInference: `Demonstrates direct proportionality and mechanism dynamics.`
      },
      {
        step: 'Trial 3 (Confirmatory Run)',
        expectedObservation: `Reproducible data within ±3% experimental margin of error.`,
        scientificInference: `Validates precision of testing procedure and reliability of conclusions.`
      }
    ],
    postLabInquiryQuestions: [
      `1. Explain how your measured results support or refute the core model of ${subtopic}.`,
      `2. Identify two potential sources of systematic or random experimental error and suggest specific improvements.`,
      `3. How would varying the ambient temperature or concentration alter the observed outcomes?`
    ],
    cleanupAndDisposal: 'Wash and rinse all glassware thoroughly with distilled water. Return all probes and balances to the storage station. Wipe bench surfaces clean.'
  };
}

export function calculateCurriculumAnalytics(
  rows: SchemeLessonRow[],
  metadata: SchemeMetadata
): import('../types').CurriculumAnalyticsData {
  const bloomCounts: Record<BloomLevel, number> = {
    Remembering: 0,
    Understanding: 0,
    Applying: 0,
    Analyzing: 0,
    Evaluating: 0,
    Creating: 0
  };

  const assessmentDistribution: Record<string, number> = {};
  const strandCounts: Record<string, number> = {};

  const totalLessons = rows.length;
  if (totalLessons === 0) {
    return {
      totalLessons: 0,
      totalWeeks: metadata.numberOfWeeks,
      averageLessonsPerWeek: metadata.lessonsPerWeek,
      bloomCounts,
      hotsPercentage: 0,
      lotsPercentage: 0,
      assessmentDistribution: {},
      pacingPillar: 'Balanced',
      strandDistribution: []
    };
  }

  for (const row of rows) {
    const b = row.bloomLevel || 'Understanding';
    bloomCounts[b] = (bloomCounts[b] || 0) + 1;

    // Assessment category
    const assessCategory = row.assessmentMethod.split('&')[0].trim().slice(0, 30);
    assessmentDistribution[assessCategory] = (assessmentDistribution[assessCategory] || 0) + 1;

    // Strand/Topic
    const cleanTopic = row.topic.replace(/\[.*?\]/g, '').trim();
    strandCounts[cleanTopic] = (strandCounts[cleanTopic] || 0) + 1;
  }

  const hotsCount = bloomCounts.Analyzing + bloomCounts.Evaluating + bloomCounts.Creating;
  const lotsCount = bloomCounts.Remembering + bloomCounts.Understanding + bloomCounts.Applying;

  const hotsPercentage = Math.round((hotsCount / totalLessons) * 100);
  const lotsPercentage = 100 - hotsPercentage;

  const strandDistribution = Object.entries(strandCounts)
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / totalLessons) * 100)
    }))
    .sort((a, b) => b.count - a.count);

  const pacingPillar = hotsPercentage >= 40 ? 'Optimized' : 'Balanced';

  return {
    totalLessons,
    totalWeeks: metadata.numberOfWeeks,
    averageLessonsPerWeek: metadata.lessonsPerWeek,
    bloomCounts,
    hotsPercentage,
    lotsPercentage,
    assessmentDistribution,
    pacingPillar,
    strandDistribution
  };
}

export function shiftSchemeDates(
  rows: SchemeLessonRow[],
  startDate: string,
  hasMidterm: boolean,
  midtermWeek: number
): SchemeLessonRow[] {
  return rows.map((row) => {
    const { dateRange } = computeWeekDateRange(startDate, row.weekNumber, hasMidterm, midtermWeek);
    return {
      ...row,
      dateRange: dateRange || undefined
    };
  });
}

export function reorderSchemeRows(
  rows: SchemeLessonRow[],
  fromIndex: number,
  toIndex: number
): SchemeLessonRow[] {
  if (fromIndex < 0 || fromIndex >= rows.length || toIndex < 0 || toIndex >= rows.length) {
    return rows;
  }

  const result = Array.from(rows);
  const [removed] = result.splice(fromIndex, 1);
  result.splice(toIndex, 0, removed);

  // Recalculate Wx Ly labels sequentially preserving week structure
  let currentWeek = 1;
  let currentLessonInWeek = 1;
  const lessonsPerWeek = rows[0]?.weekNumber ? Math.max(1, Math.round(rows.length / (rows[rows.length - 1].weekNumber || 1))) : 4;

  return result.map((row, idx) => {
    const week = Math.floor(idx / lessonsPerWeek) + 1;
    const lesson = (idx % lessonsPerWeek) + 1;
    return {
      ...row,
      weekNumber: week,
      lessonNumber: lesson,
      weekLessonLabel: `W${week} L${lesson}`
    };
  });
}


