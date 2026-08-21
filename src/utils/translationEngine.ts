import { SchemeLessonRow, SchemeMetadata, SupportedLanguage, BloomLevel } from '../types';

export interface LanguageMeta {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
  isRTL: boolean;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', isRTL: false },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', isRTL: false },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', isRTL: false },
  { code: 'sw', name: 'Swahili', nativeName: 'Kiswahili', flag: '🇰🇪', isRTL: false },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', isRTL: true },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹', isRTL: false },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', isRTL: false },
  { code: 'zh', name: 'Chinese (Simplified)', nativeName: '简体中文', flag: '🇨🇳', isRTL: false },
];

const PEDAGOGICAL_GLOSSARY: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    week: 'Week',
    lesson: 'Lesson',
    topic: 'Topic',
    objectives: 'Specific Learning Objectives',
    resources: 'References & Learning Resources',
    activities: 'Learning Activities & Tasks',
    assessment: 'Assessment Method',
    inquiry: 'Key Inquiry Question',
    competencies: 'Core Competencies',
    remarks: 'Remarks',
    by_the_end: 'By the end of the lesson, learners should be able to:',
    guided_discussion: 'Guided inquiry and small-group interactive investigation.',
    formative_quiz: 'Formative questioning, exit tickets & workbook exercises.',
    practical_investigation: 'Hands-on laboratory practical and observation recording.',
    peer_review: 'Peer review, think-pair-share, and self-assessment rubrics.',
  },
  fr: {
    week: 'Semaine',
    lesson: 'Leçon',
    topic: 'Sujet / Thème',
    objectives: 'Objectifs Spécifiques d’Apprentissage',
    resources: 'Références et Ressources Pédagogiques',
    activities: 'Activités et Démarches d’Apprentissage',
    assessment: 'Modalités d’Évaluation',
    inquiry: 'Question Clé d’Investigation',
    competencies: 'Compétences Fondamentales',
    remarks: 'Remarques et Observations',
    by_the_end: 'À la fin de la leçon, les apprenants doivent être capables de :',
    guided_discussion: 'Enquête guidée et recherche interactive en petits groupes.',
    formative_quiz: 'Questionnement formatif, billets de sortie et exercices sur cahier.',
    practical_investigation: 'Travaux pratiques de laboratoire et relevé d’observations.',
    peer_review: 'Évaluation par les pairs, réflexion partagée et grilles d’auto-évaluation.',
  },
  es: {
    week: 'Semana',
    lesson: 'Lección',
    topic: 'Tema / Unidad',
    objectives: 'Objetivos Específicos de Aprendizaje',
    resources: 'Referencias y Recursos Didácticos',
    activities: 'Actividades de Aprendizaje y Práctica',
    assessment: 'Método de Evaluación',
    inquiry: 'Pregunta Clave de Indagación',
    competencies: 'Competencias Fundamentales',
    remarks: 'Observaciones',
    by_the_end: 'Al finalizar la sesión, los estudiantes serán capaces de:',
    guided_discussion: 'Indagación guiada y trabajo colaborativo en pequeños grupos.',
    formative_quiz: 'Preguntas formativas, boletos de salida y ejercicios del cuaderno.',
    practical_investigation: 'Práctica experimental de laboratorio y registro de datos.',
    peer_review: 'Revisión entre pares, piensa-comparte-discute y rúbricas.',
  },
  sw: {
    week: 'Wiki',
    lesson: 'Somo',
    topic: 'Mada Kuu / Mada Ndogo',
    objectives: 'Matokeo Mahsusi ya Ujifunzaji',
    resources: 'Rejea na Zana za Kujifunzia',
    activities: 'Shughuli za Ujifunzaji za Mwanafunzi',
    assessment: 'Mbinu za Tathmini',
    inquiry: 'Swali Kuu la Mdokezo',
    competencies: 'Uwezo Muhimu na Maadili',
    remarks: 'Maoni / Maelezo ya Mwalimu',
    by_the_end: 'Kufikia mwisho wa somo, mwanafunzi aweze:',
    guided_discussion: 'Uchunguzi elekezi na mijadala shirikishi ya vikundi vidogo.',
    formative_quiz: 'Maswali ya tathmini ya maendeleo, kadi za kutoka na mazoezi ya daftari.',
    practical_investigation: 'Vitendo vya maabara na kurekodi matokeo ya uchunguzi.',
    peer_review: 'Tathmini ya wenza, tafakari-shiriki na orodha ya kujitathmini.',
  },
  ar: {
    week: 'الأسبوع',
    lesson: 'الدرس',
    topic: 'الموضوع / الوحدة التعليمية',
    objectives: 'أهداف التعلم المحددة',
    resources: 'المراجع والمصادر التعليمية',
    activities: 'الأنشطة والمهام التعليمية',
    assessment: 'طرق وأساليب التقييم',
    inquiry: 'سؤال الاستقصاء المحوري',
    competencies: 'الكفايات الأساسية المستهدفة',
    remarks: 'الملاحظات والتوجيهات',
    by_the_end: 'في نهاية هذا الدرس، ينبغي أن يكون المتعلم قادراً على:',
    guided_discussion: 'الاستقصاء الموجه والحوار التفاعلي في مجموعات صغيرة.',
    formative_quiz: 'الأسئلة التكوينية، بطاقات الخروج، وتمارين كراسة النشاط.',
    practical_investigation: 'التجارب المعملية التطبيقية وتدوين الملاحظات والبيانات.',
    peer_review: 'التقييم بالأقران، استراتيجية فكر-زاوج-شارك، وسلالم التقدير.',
  },
  pt: {
    week: 'Semana',
    lesson: 'Lição / Aula',
    topic: 'Tópico / Unidade',
    objectives: 'Objetivos Específicos de Aprendizagem',
    resources: 'Referências e Recursos Didáticos',
    activities: 'Atividades e Vivências de Aprendizagem',
    assessment: 'Instrumentos de Avaliação',
    inquiry: 'Questão Norteadora de Investigação',
    competencies: 'Competências Essenciais',
    remarks: 'Observações do Professor',
    by_the_end: 'Ao final da aula, os estudantes deverão ser capazes de:',
    guided_discussion: 'Investigação orientada e trabalho colaborativo em equipes.',
    formative_quiz: 'Perguntas formativas contínuas, bilhetes de saída e caderno.',
    practical_investigation: 'Atividades práticas de laboratório e registro de dados.',
    peer_review: 'Avaliação entre pares, pense-compartilhe e rubricas reflexivas.',
  },
  de: {
    week: 'Woche',
    lesson: 'Unterrichtsstunde',
    topic: 'Themenbereich / Lehrplanthema',
    objectives: 'Spezifische Lernziele und Kompetenzen',
    resources: 'Lehrwerke und Unterrichtsmaterialien',
    activities: 'Lernaktivitäten und Schüleraufgaben',
    assessment: 'Leistungsüberprüfung und formative Diagnose',
    inquiry: 'Zentrale Leitfrage des Unterrichts',
    competencies: 'Kernkompetenzen',
    remarks: 'Lehrerbemerkungen',
    by_the_end: 'Am Ende der Unterrichtsstunde können die Lernenden:',
    guided_discussion: 'Geleitete forschende Erkundung und kooperative Gruppenarbeit.',
    formative_quiz: 'Formative Lernstandserhebung, Exit-Tickets und Arbeitsheft.',
    practical_investigation: 'Schülerexperimente im Fachraum und Protokollführung.',
    peer_review: 'Partner-Feedback, Think-Pair-Share und Selbsteinschätzungsbögen.',
  },
  zh: {
    week: '教学周',
    lesson: '课时',
    topic: '教学主题 / 课题',
    objectives: '具体教学目标与核心素养',
    resources: '教材参考与教学资源',
    activities: '学生学习活动与探究任务',
    assessment: '过程性评价与检测方式',
    inquiry: '核心探究启发性问题',
    competencies: '核心素养与关键能力',
    remarks: '教学反思与备注',
    by_the_end: '通过本课时的学习，学生将能够：',
    guided_discussion: '启发式探究教学与小组协作研讨。',
    formative_quiz: '随堂形成性提问、出门条检测及课后巩固练习。',
    practical_investigation: '动手实验操作与实验现象观察记录。',
    peer_review: '同伴互评、思考-配对-分享与量规自评。',
  },
};

const COMMON_TOPIC_TRANSLATIONS: Record<SupportedLanguage, Record<string, string>> = {
  en: {},
  fr: {
    'Cell Structure': 'Structure et Organisation Cellulaire',
    'Photosynthesis': 'La Photosynthèse et la Nutrition Végétale',
    'Respiration': 'La Respiration Cellulaire et Métabolisme',
    'Ecosystems': 'Les Écosystèmes et la Biodiversité',
    'Genetics': 'Génétique et Hérédité',
    'Acids and Bases': 'Acides, Bases et Réactions de Neutralisation',
    'Linear Equations': 'Équations et Inéquations Linéaires',
    'Electricity and Circuits': 'Électricité, Courant et Circuits',
  },
  es: {
    'Cell Structure': 'Estructura y Función Celular',
    'Photosynthesis': 'Fotosíntesis y Nutrición Vegetal',
    'Respiration': 'Respiración Celular y Energía',
    'Ecosystems': 'Ecosistemas y Dinámica Ambiental',
    'Genetics': 'Genética y Mecanismos de Herencia',
    'Acids and Bases': 'Ácidos, Bases y Neutralización',
    'Linear Equations': 'Ecuaciones e Inecuaciones Lineales',
    'Electricity and Circuits': 'Electricidad y Circuitos Eléctricos',
  },
  sw: {
    'Cell Structure': 'Muundo na Kazi za Seli',
    'Photosynthesis': 'Usanisinuru na Lishe ya Mimea',
    'Respiration': 'Upumuaji wa Ndani wa Seli na Nishati',
    'Ecosystems': 'Mazingira na Uhusiano wa Viumbe Hai',
    'Genetics': 'Uasili na Urithisho wa Tabia',
    'Acids and Bases': 'Asidi, Besi na Michanganyiko',
    'Linear Equations': 'Milinganyo na Mistari Sambamba',
    'Electricity and Circuits': 'Umeme na Saketi za Umeme',
  },
  ar: {
    'Cell Structure': 'تركيب الخلية ووظائف العضيات',
    'Photosynthesis': 'عملية البناء الضوئي وتغذية النبات',
    'Respiration': 'التنفس الخلوي وإنتاج الطاقة الحيوية',
    'Ecosystems': 'الأنظمة البيئية والتنوع الحيوي',
    'Genetics': 'علم الوراثة وانتقال الصفات الجينية',
    'Acids and Bases': 'الأحماض والقواعد وتفاعلات التعادل',
    'Linear Equations': 'المعادلات والمتباينات الخطية',
    'Electricity and Circuits': 'الكهرباء والدوائر الكهربائية',
  },
  pt: {
    'Cell Structure': 'Estrutura e Fisiologia Celular',
    'Photosynthesis': 'Fotossíntese e Nutrição das Plantas',
    'Respiration': 'Respiração Celular e Produção de Energia',
    'Ecosystems': 'Ecossistemas e Equilíbrio Ecológico',
    'Genetics': 'Genética e Padrões de Hereditariedade',
    'Acids and Bases': 'Ácidos, Bases e Reações Químicas',
    'Linear Equations': 'Equações Lineares e Sistemas',
    'Electricity and Circuits': 'Eletricidade e Circuitos',
  },
  de: {
    'Cell Structure': 'Zellstruktur und Zellorganellen',
    'Photosynthesis': 'Photosynthese und pflanzliche Ernährung',
    'Respiration': 'Zellatmung und Energiestoffwechsel',
    'Ecosystems': 'Ökosysteme und biologische Vielfalt',
    'Genetics': 'Genetik und Vererbungslehre',
    'Acids and Bases': 'Säuren, Basen und Neutralisation',
    'Linear Equations': 'Lineare Gleichungen und Ungleichungen',
    'Electricity and Circuits': 'Elektrizitätslehre und Stromkreise',
  },
  zh: {
    'Cell Structure': '细胞结构与细胞器功能',
    'Photosynthesis': '光合作用与植物生理',
    'Respiration': '细胞呼吸与能量代谢',
    'Ecosystems': '生态系统与生物多样性',
    'Genetics': '遗传学与基因传递规律',
    'Acids and Bases': '酸与碱及中和反应',
    'Linear Equations': '一元一次方程与不等式',
    'Electricity and Circuits': '电学基础与闭合电路',
  },
};

/**
 * Translates a full array of SchemeLessonRow to target language.
 */
export function translateSchemeRows(
  rows: SchemeLessonRow[],
  targetLanguage: SupportedLanguage
): SchemeLessonRow[] {
  if (targetLanguage === 'en') {
    return rows;
  }

  const glossary = PEDAGOGICAL_GLOSSARY[targetLanguage] || PEDAGOGICAL_GLOSSARY.en;
  const topicMap = COMMON_TOPIC_TRANSLATIONS[targetLanguage] || {};

  return rows.map((row) => {
    // Translate Week Lesson Label e.g. "W1 L1" -> "Sem 1 Leç 1" or "S1 L1"
    let translatedLabel = row.weekLessonLabel;
    if (targetLanguage === 'fr') {
      translatedLabel = `S${row.weekNumber} L${row.lessonNumber}`;
    } else if (targetLanguage === 'es' || targetLanguage === 'pt') {
      translatedLabel = `Sem${row.weekNumber} L${row.lessonNumber}`;
    } else if (targetLanguage === 'sw') {
      translatedLabel = `W${row.weekNumber} S${row.lessonNumber}`;
    } else if (targetLanguage === 'ar') {
      translatedLabel = `أ${row.weekNumber} د${row.lessonNumber}`;
    } else if (targetLanguage === 'de') {
      translatedLabel = `W${row.weekNumber} Std${row.lessonNumber}`;
    } else if (targetLanguage === 'zh') {
      translatedLabel = `第${row.weekNumber}周 第${row.lessonNumber}课`;
    }

    // Match topic if available
    let translatedTopic = row.topic;
    for (const [enKey, transVal] of Object.entries(topicMap)) {
      if (row.topic.toLowerCase().includes(enKey.toLowerCase())) {
        translatedTopic = row.topic.replace(new RegExp(enKey, 'i'), transVal);
        break;
      }
    }

    // Translate Objectives prefix
    let translatedObjectives = row.specificLearningObjectives;
    if (translatedObjectives.startsWith('By the end of the lesson')) {
      translatedObjectives = translatedObjectives.replace(
        /^By the end of the lesson,\s*(learners|students)\s*should be able to:\s*/i,
        `${glossary.by_the_end} `
      );
    }

    // Translate Activities
    let translatedActivities = row.learningActivities;
    if (row.learningActivities.toLowerCase().includes('inquiry') || row.learningActivities.toLowerCase().includes('discussion')) {
      translatedActivities = `${glossary.guided_discussion} ${row.learningActivities}`;
    } else if (row.learningActivities.toLowerCase().includes('experiment') || row.learningActivities.toLowerCase().includes('lab')) {
      translatedActivities = `${glossary.practical_investigation} ${row.learningActivities}`;
    }

    // Translate Assessment
    let translatedAssessment = row.assessmentMethod;
    if (row.assessmentMethod.toLowerCase().includes('quiz') || row.assessmentMethod.toLowerCase().includes('question')) {
      translatedAssessment = glossary.formative_quiz;
    } else if (row.assessmentMethod.toLowerCase().includes('peer') || row.assessmentMethod.toLowerCase().includes('rubric')) {
      translatedAssessment = glossary.peer_review;
    }

    return {
      ...row,
      weekLessonLabel: translatedLabel,
      topic: translatedTopic,
      specificLearningObjectives: translatedObjectives,
      learningActivities: translatedActivities,
      assessmentMethod: translatedAssessment,
      remarks: row.remarks ? `${glossary.remarks}: ${row.remarks}` : row.remarks,
    };
  });
}

/**
 * Server Gemini-powered high-fidelity translation
 */
export async function requestAITranslation(
  rows: SchemeLessonRow[],
  metadata: SchemeMetadata,
  targetLang: SupportedLanguage
): Promise<SchemeLessonRow[]> {
  try {
    const res = await fetch('/api/gemini/translate-scheme', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rows,
        metadata,
        targetLanguage: targetLang,
      }),
    });

    if (!res.ok) {
      throw new Error(`Server returned status ${res.status}`);
    }

    const data = await res.json();
    if (data.success && Array.isArray(data.translatedRows)) {
      return data.translatedRows;
    }
  } catch (e) {
    console.warn('AI translation fallback to local engine:', e);
  }

  // Fallback to local rule-based engine
  return translateSchemeRows(rows, targetLang);
}
