import { PresetTemplate } from '../types';

export const PRESET_TEMPLATES: PresetTemplate[] = [
  {
    id: 'biology-form3',
    name: '🧬 High School Biology - Cell Biology & Genetics',
    subject: 'Biology',
    grade: 'Form 3 / Grade 11',
    term: 'Term 1',
    weeks: 10,
    lessonsPerWeek: 3,
    resources: 'Light microscopes, prepared slides (onion root tip), Bunsen burners, petri dishes, projector, digital simulations.',
    syllabusText: `Unit 1: Cell Structure & Microscopy
- Identify parts and functions of light and electron microscopes
- Prepare temporary wet mounts of plant and animal cells
- Compare ultrastructure of eukaryotic vs prokaryotic cells
- Calculate magnification, actual size, and drawing scale
- Explain functions of cell organelles (mitochondria, chloroplasts, ribosomes)

Unit 2: Cell Physiology & Transport Mechanisms
- Explain the process and factors affecting simple diffusion
- Demonstrate osmosis using living tissue (potato osmometer)
- Distinguish between active transport and passive transport
- Describe plasmolysis, turgidity, and crenation in cells
- Apply knowledge of water potential in plant and animal systems

Unit 3: Nucleic Acids & Protein Synthesis
- Describe the double helix molecular structure of DNA
- Explain DNA replication and base-pairing rules (A-T, G-C)
- Outline transcription of DNA into mRNA in the nucleus
- Describe translation of mRNA at ribosomes into polypeptide chains
- Explain genetic mutations and their phenotypic consequences

Unit 4: Mendelian Genetics & Inheritance
- Define gene, allele, genotype, phenotype, homozygous, and heterozygous
- Construct monohybrid genetic crosses with Punnett squares
- Apply Mendel's First Law of Segregation to inheritance problems
- Analyze sex-linked inheritance (color blindness and hemophilia)
- Investigate variations in humans (continuous vs discontinuous)`,
    textbookText: `Chapter 1: The Microscopic World of Cells (pp. 12-38)
- 1.1 Types of Microscopes & Lens Systems (pp. 12-18)
- 1.2 Preparing Slide Mounts & Staining Techniques (pp. 19-25)
- 1.3 Organelles: Structure and Specialization (pp. 26-38)

Chapter 2: Transport Across Cell Membranes (pp. 42-70)
- 2.1 Diffusion Principles & Surface Area Ratios (pp. 42-50)
- 2.2 Osmosis in Living Systems & Plant Turgor (pp. 51-62)
- 2.3 Active Transport Mechanisms & ATP Utilization (pp. 63-70)

Chapter 3: Molecular Biology & Genetic Code (pp. 74-105)
- 3.1 DNA & RNA Chemical Structure (pp. 74-84)
- 3.2 DNA Replication & Repair (pp. 85-92)
- 3.3 The Central Dogma: Transcription & Translation (pp. 93-105)

Chapter 4: Principles of Genetics & Heredity (pp. 110-145)
- 4.1 Mendelian Ratios & Monohybrid Crosses (pp. 110-122)
- 4.2 Dihybrid Crosses & Independent Assortment (pp. 123-134)
- 4.3 Human Genetics & Pedigree Charts (pp. 135-145)`
  },
  {
    id: 'math-grade9',
    name: '📐 Grade 9 Mathematics - Algebra & Geometry',
    subject: 'Mathematics',
    grade: 'Grade 9',
    term: 'Term 1',
    weeks: 10,
    lessonsPerWeek: 4,
    resources: 'Scientific calculators, geometrical set, graph paper, interactive graphing software (GeoGebra), projector.',
    syllabusText: `Topic 1: Linear Equations & Inequalities
- Solve multi-step linear equations involving brackets and fractions
- Solve simultaneous linear equations by substitution method
- Solve simultaneous linear equations by elimination method
- Graph linear inequalities in one and two variables
- Formulate and solve real-world algebraic word problems

Topic 2: Quadratic Expressions & Factoring
- Expand binomial products using distributive property
- Factorize algebraic expressions by grouping terms
- Factorize quadratic trinomials (x^2 + bx + c and ax^2 + bx + c)
- Apply difference of two squares identity (a^2 - b^2)
- Solve simple quadratic equations by factoring

Topic 3: Coordinate Geometry & Linear Graphs
- Calculate gradient (slope) of a line between two points
- Determine equation of a straight line in y = mx + c form
- Identify parallel and perpendicular line relationships
- Find x-intercepts and y-intercepts from equations
- Interpret graphs representing distance-time and real scenarios

Topic 4: Mensuration & Trigonometry
- Calculate perimeter and area of composite plane shapes
- Calculate surface area and volume of prisms and cylinders
- Apply Pythagorean theorem in 2D and 3D contexts
- Define sine, cosine, and tangent ratios in right-angled triangles
- Solve angles of elevation and depression problems`,
    textbookText: `Unit 1: Algebraic Operations (pp. 1-45)
- Section 1.1 Solving Linear Equations (pp. 5-18)
- Section 1.2 Systems of Linear Equations (pp. 19-32)
- Section 1.3 Linear Inequalities & Number Lines (pp. 33-45)

Unit 2: Quadratic Equations & Polynomials (pp. 48-88)
- Section 2.1 Binomial Expansions (pp. 48-60)
- Section 2.2 Factoring Techniques (pp. 61-75)
- Section 2.3 Quadratic Solutions (pp. 76-88)

Unit 3: Coordinate Geometry & Graphing (pp. 92-130)
- Section 3.1 Gradient and Intercepts (pp. 92-108)
- Section 3.2 Equation of Lines & Parallelism (pp. 109-130)

Unit 4: Geometry & Trigonometry (pp. 134-180)
- Section 4.1 Surface Area and Volumes (pp. 134-152)
- Section 4.2 Right Triangle Trigonometric Ratios (pp. 153-180)`
  },
  {
    id: 'cs-grade10',
    name: '💻 Computer Science - Python & Algorithms',
    subject: 'Computer Science',
    grade: 'Grade 10 / Form 2',
    term: 'Term 2',
    weeks: 10,
    lessonsPerWeek: 3,
    resources: 'Computer laboratory, Python 3 IDLE / VS Code, projector, flow-chart drawing tools, online repl.',
    syllabusText: `Module 1: Computational Thinking & Algorithm Design
- Define decomposition, pattern recognition, abstraction, and algorithms
- Design algorithms using standard flowchart symbols
- Write pseudocode using standard sequencing, selection, and iteration
- Trace algorithm logic using trace tables and dry runs
- Evaluate time efficiency of simple search algorithms

Module 2: Python Programming Fundamentals
- Declare and use variables with correct data types (int, float, str, bool)
- Implement conditional logic using if, elif, and else statements
- Construct count-controlled loops using for loops and range()
- Construct condition-controlled loops using while loops
- Handle user input and format console output cleanly

Module 3: Data Structures & Modularity
- Create, access, and manipulate Python lists and indexing
- Implement list methods (append, pop, insert, sort)
- Define reusable functions with parameters and return values
- Understand local vs global variable scope
- Read and write plain text files (.txt and .csv)

Module 4: Testing, Debugging & Ethics
- Differentiate syntax errors, runtime errors, and logic errors
- Design test plans using normal, boundary, and erroneous test data
- Apply defensive programming techniques (try-except blocks)
- Discuss ethical implications of AI and computer security`,
    textbookText: `Chapter 1: Algorithms & Problem Solving (pp. 10-35)
- 1.1 Flowcharts & Pseudocode Conventions (pp. 10-22)
- 1.2 Trace Tables & Logic Verification (pp. 23-35)

Chapter 2: Core Python Constructs (pp. 38-80)
- 2.1 Variables, Types & Arithmetic (pp. 38-52)
- 2.2 Conditional Branching (pp. 53-65)
- 2.3 Iteration & Loops (pp. 66-80)

Chapter 3: Modular Code & Collections (pp. 84-125)
- 3.1 Lists, Tuples & String Methods (pp. 84-102)
- 3.2 Functions, Scope & Parameters (pp. 103-125)

Chapter 4: File I/O & Program Testing (pp. 128-160)
- 4.1 Reading/Writing Files (pp. 128-142)
- 4.2 Debugging, Test Plans & Ethics (pp. 143-160)`
  },
  {
    id: 'chemistry-form4',
    name: '⚗️ Chemistry - Stoichiometry & Chemical Bonding',
    subject: 'Chemistry',
    grade: 'Grade 11 / Form 3',
    term: 'Term 1',
    weeks: 10,
    lessonsPerWeek: 3,
    resources: 'Fume hood, analytical balance, volumetric flasks, burettes, pipettes, chemical reagents, safety goggles.',
    syllabusText: `Unit 1: Atomic Structure & The Periodic Table
- Describe subatomic particle arrangement (protons, neutrons, electrons)
- Write electronic configurations (s, p, d notation) for elements 1-30
- Explain periodic trends: atomic radius, ionization energy, electronegativity
- Distinguish between isotopes, relative atomic mass, and mass spectrometry

Unit 2: Chemical Bonding & Intermolecular Forces
- Model ionic bonding using dot-and-cross diagrams and lattice structures
- Model single, double, and triple covalent bonds
- Explain metallic bonding using electron sea model
- Compare hydrogen bonding, dipole-dipole, and London dispersion forces
- Predict physical properties (melting point, conductivity) based on bonding

Unit 3: The Mole Concept & Stoichiometry
- Define the mole and Avogadro's constant (6.022 x 10^23)
- Calculate molar mass and percentage composition by mass
- Determine empirical and molecular formulas from combustion data
- Balance complex chemical equations and apply stoichiometric ratios
- Calculate theoretical yield, actual yield, and percentage yield

Unit 4: Solution Chemistry & Acid-Base Titrations
- Define molarity (concentration) and prepare standard solutions
- Perform volumetric titration calculations (moles = C x V)
- Identify end-point using indicators (phenolphthalein, methyl orange)
- Calculate percentage purity of unknown carbonate samples`,
    textbookText: `Chapter 1: Atoms and Elements (pp. 8-40)
- 1.1 Atomic Structure & Orbitals (pp. 8-22)
- 1.2 Periodic Law & Periodicity (pp. 23-40)

Chapter 2: Chemical Bonding (pp. 44-82)
- 2.1 Ionic & Covalent Compounds (pp. 44-62)
- 2.2 Intermolecular Attractions & Properties (pp. 63-82)

Chapter 3: Quantitative Chemistry (pp. 86-130)
- 3.1 The Mole & Molar Mass Calculations (pp. 86-105)
- 3.2 Stoichiometry & Limiting Reagents (pp. 106-130)

Chapter 4: Volumetric Analysis (pp. 134-170)
- 4.1 Solution Concentration & Dilution (pp. 134-150)
- 4.2 Acid-Base Titrations in Practice (pp. 151-170)`
  }
];
