import { CurriculumFramework, CurriculumStandardItem } from '../types';

export const CURRICULUM_STANDARDS_DATABASE: CurriculumStandardItem[] = [
  // --- KENYA CBC / JSS / KCSE STANDARDS ---
  {
    id: 'cbc-sci-01',
    framework: 'cbc',
    code: 'SC.JSS.8.1.1',
    subject: 'Integrated Science',
    grade: 'Grade 8 (JSS)',
    strand: 'Living Things and Their Environment',
    substrand: 'Cell Structure and Functions',
    standardDescription: 'Identify the microscopic components of plant and animal cells and distinguish between unicellular and multicellular organisms.',
    suggestedLearningActivities: [
      'Prepare wet mount slides of onion epidermal cells and cheek cells',
      'Examine stained specimens under compound light microscope at 40x and 100x',
      'Construct a 3D clay/recycled material model of animal vs plant cell organelles'
    ],
    coreCompetencies: ['Critical thinking', 'Communication', 'Digital literacy', 'Self-efficacy']
  },
  {
    id: 'cbc-sci-02',
    framework: 'cbc',
    code: 'SC.JSS.8.1.2',
    subject: 'Integrated Science',
    grade: 'Grade 8 (JSS)',
    strand: 'Living Things and Their Environment',
    substrand: 'Diffusion and Osmosis in Living Systems',
    standardDescription: 'Investigate the physiological principles of diffusion and osmosis in plant tissues using potato osmometers.',
    suggestedLearningActivities: [
      'Set up potato cylinder experiments in hypotonic and hypertonic sucrose solutions',
      'Measure and graph percentage mass change over 60 minutes',
      'Relate turgor pressure to water uptake in crop root hairs'
    ],
    coreCompetencies: ['Problem solving', 'Scientific inquiry', 'Collaboration']
  },
  {
    id: 'cbc-sci-03',
    framework: 'cbc',
    code: 'SC.JSS.8.2.1',
    subject: 'Integrated Science',
    grade: 'Grade 8 (JSS)',
    strand: 'Matter and Energy',
    substrand: 'Acids, Bases and Common Indicators',
    standardDescription: 'Classify household chemicals into acidic, neutral, and basic substances using natural plant-derived pH indicators.',
    suggestedLearningActivities: [
      'Extract anthocyanin pigment indicators from red cabbage and hibiscus petals',
      'Test pH transitions of lemon juice, ash water, vinegar, and antacids',
      'Formulate safe neutralizing solutions for soil acid remediation'
    ],
    coreCompetencies: ['Creativity and imagination', 'Environmental citizenship']
  },
  {
    id: 'cbc-math-01',
    framework: 'cbc',
    code: 'MAT.JSS.8.1.3',
    subject: 'Mathematics',
    grade: 'Grade 8 (JSS)',
    strand: 'Numbers & Algebra',
    substrand: 'Linear Equations and Inequalities in One Variable',
    standardDescription: 'Formulate, solve, and graphically represent linear equations and inequalities arising from real-life consumer mathematics.',
    suggestedLearningActivities: [
      'Model budget constraints and savings targets as linear inequality expressions',
      'Solve two-step algebraic equations with bracket expansions',
      'Plot inequalities on number lines indicating inclusive vs non-inclusive boundary points'
    ],
    coreCompetencies: ['Financial literacy', 'Critical thinking']
  },
  {
    id: 'cbc-math-02',
    framework: 'cbc',
    code: 'MAT.JSS.7.3.2',
    subject: 'Mathematics',
    grade: 'Grade 7 (JSS)',
    strand: 'Geometry & Measurement',
    substrand: 'Surface Area and Volume of Prisms',
    standardDescription: 'Derive and compute surface areas and volumes of triangular and rectangular prisms in architectural packaging designs.',
    suggestedLearningActivities: [
      'Deconstruct cardboard prism packages into 2D nets',
      'Calculate composite area of polygonal faces',
      'Model water tank storage capacities in liters'
    ],
    coreCompetencies: ['Creativity', 'Spatial reasoning']
  },
  {
    id: 'cbc-eng-01',
    framework: 'cbc',
    code: 'ENG.JSS.8.2.4',
    subject: 'English Language',
    grade: 'Grade 8 (JSS)',
    strand: 'Reading & Literature',
    substrand: 'Narrative Tone and Characterization',
    standardDescription: 'Analyze character motivations, themes of integrity, and figurative devices in African prose anthologies.',
    suggestedLearningActivities: [
      'Hot-seating and role-play character monologues from class reader',
      'Construct character trait mind maps with textual citations',
      'Write alternative story chapter endings demonstrating moral resolution'
    ],
    coreCompetencies: ['Communication', 'Ethical leadership', 'Empathy']
  },

  // --- CAMBRIDGE IGCSE & O-LEVEL STANDARDS ---
  {
    id: 'cam-bio-01',
    framework: 'cambridge',
    code: '0610/BIO.1.1',
    subject: 'Biology (IGCSE)',
    grade: 'Year 10 / Grade 9-10',
    strand: 'Characteristics and Classification of Living Organisms',
    substrand: 'Dichotomous Keys and Binomial Nomenclature',
    standardDescription: 'Construct and interpret dichotomous identification keys based on observable morphological traits of arthropods and plants.',
    suggestedLearningActivities: [
      'Examine leaf specimens and insect orders using dual-branching identification charts',
      'Formulate a 6-tier dichotomous key for local flora',
      'Apply binomial nomenclature naming rules (Genus species in italics)'
    ],
    coreCompetencies: ['Analytical classification', 'Standardized scientific notation']
  },
  {
    id: 'cam-bio-02',
    framework: 'cambridge',
    code: '0610/BIO.3.2',
    subject: 'Biology (IGCSE)',
    grade: 'Year 10 / Grade 9-10',
    strand: 'Plant Nutrition',
    substrand: 'Photosynthesis & Leaf Anatomy',
    standardDescription: 'Explain the internal adaptations of the dicotyledonous leaf for photosynthesis and gas exchange (chloroplasts, stomata, xylem).',
    suggestedLearningActivities: [
      'Perform starch testing in variegated leaves exposed to light vs dark conditions',
      'Examine cross-sections of Helianthus leaf slides under high magnification',
      'Investigate carbon dioxide requirements using sodium hydrogencarbonate and Elodea sprigs'
    ],
    coreCompetencies: ['Experimental control', 'Hypothesis testing']
  },
  {
    id: 'cam-chem-01',
    framework: 'cambridge',
    code: '0620/CHEM.4.1',
    subject: 'Chemistry (IGCSE)',
    grade: 'Year 10 / Grade 9-10',
    strand: 'Stoichiometry & Chemical Calculations',
    substrand: 'The Mole Concept and Avogadro Constant',
    standardDescription: 'Calculate relative formula masses, empirical formulae, and moles in gas volumes and aqueous titration solutions.',
    suggestedLearningActivities: [
      'Standardize sodium hydroxide using potassium hydrogen phthalate in acid-base titration',
      'Calculate percentage yield of copper sulfate crystals from copper oxide',
      'Solve molar gas volume problems using 24 dm3 at r.t.p.'
    ],
    coreCompetencies: ['Quantitative precision', 'Dimensional analysis']
  },
  {
    id: 'cam-phys-01',
    framework: 'cambridge',
    code: '0625/PHYS.2.2',
    subject: 'Physics (IGCSE)',
    grade: 'Year 10 / Grade 9-10',
    strand: 'Thermal Physics',
    substrand: 'Specific Heat Capacity and Latent Heat',
    standardDescription: 'Measure specific heat capacity of metals and water using electrical immersion heaters and joulemeters.',
    suggestedLearningActivities: [
      'Perform calorimeter heat exchange experiment for aluminum blocks',
      'Plot cooling curves for stearic acid during liquid-solid phase change',
      'Calculate thermal energy transfer using Q = mcΔT and Q = mL'
    ],
    coreCompetencies: ['Error analysis', 'Thermal energy thermodynamics']
  },

  // --- UK NATIONAL CURRICULUM (KS3 / GCSE) ---
  {
    id: 'uk-sci-01',
    framework: 'uk_national',
    code: 'KS3-SCI-CELLS-1',
    subject: 'Science (Biology)',
    grade: 'Key Stage 3 (Year 7-8)',
    strand: 'Structure and Function of Living Organisms',
    substrand: 'Cells and Organisation',
    standardDescription: 'Cells as the fundamental unit of living organisms, including how the structural adaptations of specialised cells relate to their functions.',
    suggestedLearningActivities: [
      'Compare red blood cells, ciliated epithelial cells, sperm cells, and root hair cells',
      'Calculate image magnification using Magnification = Image / Actual size formula',
      'Prepare biological drawings with magnification scales and continuous pencil lines'
    ],
    coreCompetencies: ['Scientific drawing conventions', 'Comparative anatomy']
  },
  {
    id: 'uk-sci-02',
    framework: 'uk_national',
    code: 'KS4-GCSE-PHYS-P2',
    subject: 'Physics (GCSE)',
    grade: 'Key Stage 4 (Year 10-11)',
    strand: 'Electricity',
    substrand: 'Current, Potential Difference and Resistance in Series & Parallel Circuits',
    standardDescription: 'Investigate the I-V characteristics of a filament lamp, fixed resistor, and diode using multimeters and variable power supplies.',
    suggestedLearningActivities: [
      'Construct series and parallel circuit loops on breadboards',
      'Log voltage across test components at incremental current settings',
      'Plot non-ohmic vs ohmic characteristic curves in spreadsheet software'
    ],
    coreCompetencies: ['Circuit diagram literacy', 'Electrical safety']
  },
  {
    id: 'uk-eng-01',
    framework: 'uk_national',
    code: 'KS3-ENG-WRIT-03',
    subject: 'English Language',
    grade: 'Key Stage 3 (Year 8-9)',
    strand: 'Writing',
    substrand: 'Rhetoric, Persuasion and Viewpoint Discourse',
    standardDescription: 'Craft persuasive argumentative speeches and articles using ethos, pathos, logos, antithesis, and triadic structures.',
    suggestedLearningActivities: [
      'Deconstruct famous historical orations (e.g. Churchill, Mandela, Yousafzai)',
      'Draft a policy manifesto on climate action or digital device regulation',
      'Deliver timed speeches with peer rubric assessments on vocal cadence and body language'
    ],
    coreCompetencies: ['Rhetorical analysis', 'Public speaking']
  },

  // --- US NGSS & COMMON CORE (CCSS) ---
  {
    id: 'us-ngss-01',
    framework: 'us_ngss_ccss',
    code: 'MS-LS1-1',
    subject: 'Life Science (Middle School)',
    grade: 'Grade 6-8',
    strand: 'From Molecules to Organisms: Structures and Processes',
    substrand: 'Cellular Basis of Life',
    standardDescription: 'Conduct an investigation to provide evidence that living things are made of cells; either one cell or many different numbers and types of cells.',
    suggestedLearningActivities: [
      'Sample pond water and identify Paramecium, Euglena, and Amoeba microbes',
      'Construct computational models comparing single-cell homeostasis to specialized organ systems',
      'Publish claims, evidence, and scientific reasoning (CER) reports'
    ],
    coreCompetencies: ['Claims, Evidence, Reasoning (CER)', 'Computational modeling']
  },
  {
    id: 'us-ngss-02',
    framework: 'us_ngss_ccss',
    code: 'MS-PS1-2',
    subject: 'Physical Science (Middle School)',
    grade: 'Grade 6-8',
    strand: 'Matter and Its Interactions',
    substrand: 'Chemical Reactions & Conservation of Mass',
    standardDescription: 'Analyze and interpret data on the properties of substances before and after the substances interact to determine if a chemical reaction has occurred.',
    suggestedLearningActivities: [
      'Combine baking soda and acetic acid in closed flasks on digital balances to verify mass conservation',
      'Measure endothermic and exothermic temperature variations',
      'Test gas evolutions for carbon dioxide extinguishing splint'
    ],
    coreCompetencies: ['Data interpretation', 'Conservation laws']
  },
  {
    id: 'us-ccss-math-01',
    framework: 'us_ngss_ccss',
    code: 'CCSS.MATH.8.EE.B.5',
    subject: 'Mathematics',
    grade: 'Grade 8',
    strand: 'Expressions and Equations',
    substrand: 'Proportional Relationships and Linear Functions',
    standardDescription: 'Graph proportional relationships, interpreting the unit rate as the slope of the graph. Compare two different proportional relationships represented in different ways.',
    suggestedLearningActivities: [
      'Compare motion velocity graphs with differing slope steepness',
      'Calculate rise/run slope coordinates from real-world telemetry data',
      'Derive y = mx + b equations from scatterplots'
    ],
    coreCompetencies: ['Quantitative modeling', 'Slope-intercept interpretation']
  },

  // --- WAEC / WASSCE (WEST AFRICA - NIGERIA / GHANA) ---
  {
    id: 'waec-bio-01',
    framework: 'waec',
    code: 'WAEC-BIO-CELL-01',
    subject: 'Biology (Senior Secondary)',
    grade: 'SS2 / SS3',
    strand: 'Organization of Life',
    substrand: 'Cell Structure and Tissue Systems',
    standardDescription: 'Describe the structural specialization of xylem vessels, sieve tubes, parenchyma, and sclerenchyma tissues in flowering plants.',
    suggestedLearningActivities: [
      'Observe stained transverse sections of dicotyledonous stem under binocular microscope',
      'Map vascular bundle arrangements and cambium active growth layers',
      'Annotate anatomical diagrams according to WAEC practical drawing specifications'
    ],
    coreCompetencies: ['Microscopic drawing precision', 'Tissue organization']
  },
  {
    id: 'waec-chem-01',
    framework: 'waec',
    code: 'WAEC-CHEM-VOL-02',
    subject: 'Chemistry (Senior Secondary)',
    grade: 'SS2 / SS3',
    strand: 'Practical Chemistry',
    substrand: 'Volumetric Quantitative Analysis',
    standardDescription: 'Carry out acid-base titrations using methyl orange and phenolphthalein to determine the concentration of unknown trioxocarbonate (IV) salts.',
    suggestedLearningActivities: [
      'Standardize hydrochloric acid solution using pure anhydrous Na2CO3',
      'Record burette concordant titres to within ±0.10 cm3',
      'Calculate percentage purity of commercial soda ash samples'
    ],
    coreCompetencies: ['Analytical chemistry', 'Titration precision']
  },

  // --- CAPS (SOUTH AFRICA) ---
  {
    id: 'caps-ns-01',
    framework: 'caps',
    code: 'CAPS-NS-GR8-T1-01',
    subject: 'Natural Sciences',
    grade: 'Grade 8 (Senior Phase)',
    strand: 'Life and Living',
    substrand: 'Photosynthesis and Respiration',
    standardDescription: 'Investigate radiant solar energy conversion during photosynthesis and glucose breakdown during cellular respiration in plants and animals.',
    suggestedLearningActivities: [
      'Demonstrate carbon dioxide release during germinating bean seed respiration using limewater',
      'Compare aerobic respiration equation with photosynthetic energy storage',
      'Construct a carbon cycle flow diagram for terrestrial ecosystems'
    ],
    coreCompetencies: ['Biochemical cycle modeling', 'Practical scientific investigation']
  },
  {
    id: 'caps-math-01',
    framework: 'caps',
    code: 'CAPS-MATH-GR9-ALG-02',
    subject: 'Mathematics',
    grade: 'Grade 9 (Senior Phase)',
    strand: 'Patterns, Functions and Algebra',
    substrand: 'Factorization of Algebraic Polynomials',
    standardDescription: 'Factorize algebraic expressions including common monomial factors, difference of two squares, and quadratic trinomials.',
    suggestedLearningActivities: [
      'Utilize algebra tiles to visualize quadratic trinomial area factoring (x + a)(x + b)',
      'Decompose binomial expressions of the form a^2 - b^2',
      'Simplify complex rational algebraic fractions with polynomial denominators'
    ],
    coreCompetencies: ['Algebraic fluency', 'Abstract pattern recognition']
  },

  // --- IB MYP / DP ---
  {
    id: 'ib-myp-sci-01',
    framework: 'ib',
    code: 'IB-MYP.SCI.CRIT-A',
    subject: 'Sciences (MYP)',
    grade: 'MYP Year 4-5',
    strand: 'Knowing and Understanding',
    substrand: 'Scientific Explanation and Problem Solving',
    standardDescription: 'Explain scientific knowledge and apply scientific understanding to solve problems in both familiar and unfamiliar real-world contexts.',
    suggestedLearningActivities: [
      'Formulate testable hypotheses with clearly identified independent, dependent, and controlled variables',
      'Evaluate ethical and socio-economic implications of genetic engineering and CRISPR biotechnology',
      'Author an academic research essay citing peer-reviewed empirical evidence'
    ],
    coreCompetencies: ['Inquiry mindset', 'Global citizenship', 'Ethical scientific reasoning']
  }
];

export const FRAMEWORK_LABELS: Record<CurriculumFramework, { name: string; region: string; badge: string }> = {
  cbc: { name: 'CBC / KCSE (Kenya)', region: 'East Africa', badge: 'CBC JSS' },
  cambridge: { name: 'Cambridge IGCSE & O-Level', region: 'International', badge: 'CIE 0610/0580' },
  uk_national: { name: 'UK National Curriculum (GCSE/KS3)', region: 'United Kingdom', badge: 'UK DfE' },
  us_ngss_ccss: { name: 'US NGSS & Common Core (CCSS)', region: 'North America', badge: 'NGSS/CCSS' },
  waec: { name: 'WAEC / WASSCE (West Africa)', region: 'West Africa (NG/GH)', badge: 'WAEC SS' },
  caps: { name: 'CAPS Curriculum (South Africa)', region: 'Southern Africa', badge: 'DBE CAPS' },
  ib: { name: 'IB MYP & Diploma Programme', region: 'International Baccalaureate', badge: 'IB World' },
  standard: { name: 'Universal General Curriculum', region: 'Global / Standard', badge: 'Universal' },
};
