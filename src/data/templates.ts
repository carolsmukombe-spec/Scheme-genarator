import { PresetTemplate } from '../types';

export const PRESET_TEMPLATES: PresetTemplate[] = [
  {
    id: 'biology-form3',
    name: '🧬 Standard Biology - Cell Biology & Genetics',
    framework: 'standard',
    subject: 'Biology',
    grade: 'Form 3 / Grade 11',
    term: 'Term 1',
    weeks: 10,
    lessonsPerWeek: 3,
    description: 'Comprehensive high school biology aligned with standard national curriculum boards.',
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
    id: 'cbc-science-grade8',
    name: '🌿 CBC Integrated Science (Strands & Competencies)',
    framework: 'cbc',
    subject: 'Integrated Science',
    grade: 'Grade 8 (Junior School)',
    term: 'Term 1',
    weeks: 10,
    lessonsPerWeek: 4,
    description: 'Competency-Based Curriculum featuring Strands, Sub-strands, Core Competencies, Values & PCIs.',
    resources: 'Science laboratory kit, hand lenses, test tubes, Bunsen burner, local plant specimens, safety goggles, digital tablets.',
    syllabusText: `Strand 1.0: Mixtures, Elements and Compounds
- Sub-strand 1.1: Separating Immiscible and Miscible Liquids (Fractional distillation and separating funnel)
- Sub-strand 1.2: Identification of Acids, Bases and Neutral Solutions using Universal Indicators and pH scale
- Sub-strand 1.3: Applications of Neutralization Reactions in everyday life (agriculture, health, industry)

Strand 2.0: Living Things and Their Environment
- Sub-strand 2.1: Human Reproductive System (Structure, physiological functions, and menstrual hygiene management)
- Sub-strand 2.2: Excretory System in Humans (Kidney structure, nephron filtration, urine formation, and health practices)
- Sub-strand 2.3: Environmental Pollution & Waste Management (3Rs principle, compost pits, community environmental clean-up)

Strand 3.0: Energy and Machines
- Sub-strand 3.1: Forms and Transformations of Energy (Mechanical, electrical, solar, and conservation of energy)
- Sub-strand 3.2: Simple Machines and Levers (Classes of levers, mechanical advantage, velocity ratio, and efficiency)`,
    textbookText: `Grade 8 Integrated Science Learner's Book (KICD Approved)
- Chapter 1: Chemical Substances in Nature (pp. 1-32)
- Chapter 2: Acids, Bases & Indicators (pp. 33-60)
- Chapter 3: Human Anatomy & Physiology (pp. 61-104)
- Chapter 4: Waste Management and Environmental Health (pp. 105-138)
- Chapter 5: Energy Transformation & Simple Machines (pp. 139-182)`
  },
  {
    id: 'cambridge-igcse-physics',
    name: '⚡ Cambridge IGCSE Physics (AO1 / AO2 / AO3)',
    framework: 'cambridge',
    subject: 'Physics',
    grade: 'IGCSE Year 10 / Form 3',
    term: 'Term 1',
    weeks: 10,
    lessonsPerWeek: 3,
    description: 'Cambridge Assessment International Education with Assessment Objectives (AO1 Knowledge, AO2 Problem Solving, AO3 Experimental Skills).',
    resources: 'Ticker timers, dynamics trolleys, force meters (Newton meters), ray boxes, optical pins, digital multimeters, oscilloscope simulation.',
    syllabusText: `Topic 1: Motion, Forces and Energy
- 1.1 Physical Quantities and Measurement Techniques (Micrometer screw gauge, vernier calliper, scalar vs vector)
- 1.2 Speed, Velocity and Acceleration (Distance-time and velocity-time graphs calculation)
- 1.3 Mass, Weight and Resultant Forces (Newton's First, Second and Third Laws of Motion)
- 1.4 Momentum and Impulse (Conservation of momentum in collisions and safety features)
- 1.5 Work, Energy and Power (Kinetic and Gravitational Potential Energy calculations, efficiency percentage)

Topic 2: Thermal Physics
- 2.1 States of Matter and Kinetic Particle Model (Brownian motion, diffusion, absolute zero in Kelvin)
- 2.2 Thermal Expansion of Solids, Liquids and Gases (Bimetallic strips, thermometer calibration)
- 2.3 Specific Heat Capacity and Latent Heat (Thermal energy formulas Q = mcΔT and Q = mL)
- 2.4 Thermal Energy Transfers (Conduction, convection, radiation, and vacuum flask design)`,
    textbookText: `Cambridge IGCSE Physics Coursebook (David Sang)
- Section 1: Making Measurements & Kinematics (pp. 1-28)
- Section 2: Forces & Momentum in Action (pp. 29-65)
- Section 3: Energy Resources, Work & Power (pp. 66-98)
- Section 4: Kinetic Particle Theory & Thermal Properties (pp. 100-142)
- Section 5: Thermal Energy Transfer (pp. 143-170)`
  },
  {
    id: 'ib-myp-math',
    name: '🌐 IB MYP Mathematics (Inquiry & Criteria A-D)',
    framework: 'ib',
    subject: 'Mathematics',
    grade: 'MYP Year 4 / Grade 9',
    term: 'Term 1',
    weeks: 10,
    lessonsPerWeek: 4,
    description: 'International Baccalaureate Middle Years Programme with Global Contexts, Key Concepts & Inquiry Questions.',
    resources: 'Scientific/Graphic calculators, spreadsheet software, geometric dynamic software, statistical datasets, project workbooks.',
    syllabusText: `Unit 1: Algebraic Patterns & Real-World Modeling
- Key Concept: Form | Related Concepts: Representation, Model | Global Context: Scientific and Technical Innovation
- Statement of Inquiry: Mathematical models allow us to represent relationships and make predictive decisions.
- Objective A: Knowing and understanding algebraic expressions, binomial expansions, and linear systems.
- Objective B: Investigating patterns in arithmetic and geometric sequences.
- Objective C: Communicating mathematical reasoning using correct symbolic notation and graphical representations.
- Objective D: Applying mathematics in real-life contexts (economic breakeven and cost forecasting).

Unit 2: Geometric Measurement & Spatial Reasoning
- Key Concept: Relationships | Related Concepts: Measurement, Space | Global Context: Orientation in Space and Time
- Right-angled triangle trigonometry (Sine, Cosine, Tangent ratios and angles of elevation/depression)
- 3D Mensuration: Surface area and volumes of pyramids, cones, and spheres
- Deductive geometric proofs and circle theorem conjectures`,
    textbookText: `MYP Mathematics 4 & 5 (Oxford IB Diploma Programme)
- Chapter 1: Algebraic Relationships & Sequences (pp. 4-48)
- Chapter 2: Linear & Quadratic Modeling in Real Life (pp. 49-96)
- Chapter 3: Spatial Measurement & Trigonometric Applications (pp. 98-150)
- Chapter 4: Geometric Investigations & Theorems (pp. 152-198)`
  },
  {
    id: 'chemistry-form4',
    name: '⚗️ Chemistry - Stoichiometry & Chemical Bonding',
    framework: 'standard',
    subject: 'Chemistry',
    grade: 'Grade 11 / Form 3',
    term: 'Term 1',
    weeks: 10,
    lessonsPerWeek: 3,
    description: 'Comprehensive secondary chemistry covering quantitative stoichiometry and chemical bonding.',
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

