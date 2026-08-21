import { DifferentiatedLessonPlan, SchemeLessonRow, SchemeMetadata } from '../types';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType, ShadingType } from 'docx';

export function generateDifferentiatedPlan(
  row: SchemeLessonRow,
  metadata: SchemeMetadata
): DifferentiatedLessonPlan {
  const topic = row.topic;
  const subtopic = row.subtopic || 'Core Principles';
  const bloom = row.bloomLevel || 'Understanding';

  return {
    lessonId: row.id,
    lessonLabel: row.weekLessonLabel,
    subject: metadata.subjectName,
    grade: metadata.gradeLevel,
    topic,
    subtopic,
    tieredActivities: {
      foundation: `Provide scaffolded graphic organizers with color-coded key terms (e.g. word banks and visual anchor charts). Learners match key concepts of ${topic} to labeled diagrams with 1-on-1 teacher check-ins.`,
      standard: `Learners collaborate in heterogeneous pairs to complete guided inquiry problems and structured investigation tasks on ${topic}. They explain mechanisms in full sentences and complete workbook exercises.`,
      challenge: `Advanced inquiry extension: Formulate alternative hypotheses or critique real-world case studies related to ${topic}. Learners design an experimental extension or synthesize a peer-teaching explanation.`
    },
    senAccommodations: {
      adhd: `Break tasks into 10-minute distinct intervals with clear countdown timer cues. Provide fidget sensory tools and designate a peer accountability buddy for pacing.`,
      dyslexia: `Provide high-contrast, enlarged sans-serif text notes with highlighted key vocabulary. Permit oral explanations, bulleted notes, or voice-recorded responses instead of lengthy handwriting.`,
      autism: `Use explicit visual schedules with clear start/stop criteria. Minimize unexpected loud classroom transitions and allow noise-dampening headphones during independent work.`,
      ell: `Provide dual-language bilingual glossaries and visual anchor charts. Pair with a proficient peer language buddy and provide structured sentence stems (e.g., "The reason why... is because...").`,
      visualHearing: `Seat learner in front row near demonstration table. Provide high-resolution printed slide copies with 18pt font and ensure subtitled video materials.`
    },
    scaffoldingTechniques: [
      'Gradual Release of Responsibility (I Do, We Do, You Do)',
      'Pre-teaching essential domain vocabulary 5 minutes prior to main instruction',
      'Visual Concept Maps and Labeled Structural Anchor Charts',
      'Cloze passage worksheets with optional word banks for foundational learners'
    ],
    iepGoals: [
      `Learner will identify and articulate at least 3 core features of ${topic} with 80% accuracy using visual aids.`,
      `Learner will sustain active on-task engagement during independent practice for at least 15 continuous minutes.`,
      `Learner will utilize self-regulation checklist to independently organize lab materials and record observations.`
    ],
    assessmentAccommodations: [
      'Extended time allowance (extra 25% for written quizzes)',
      'Option for oral verbal examination / scribe assistance',
      'Reduced question volume focusing on high-priority core competencies',
      'Use of calculator / formula sheet / periodic table reference sheet'
    ]
  };
}

/**
 * Exports a comprehensive Differentiated Support Plan to Microsoft Word (.docx)
 */
export async function exportDifferentiationToDocx(
  plan: DifferentiatedLessonPlan,
  metadata: SchemeMetadata
): Promise<void> {
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, bottom: 720, left: 720, right: 720 },
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: metadata.schoolName.toUpperCase(),
                bold: true,
                size: 26,
                color: '1E3A8A',
                font: 'Calibri',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'DIFFERENTIATED INSTRUCTION & SEN / IEP ACCOMMODATION PROFILE',
                bold: true,
                size: 22,
                color: '0F172A',
                font: 'Calibri',
              }),
            ],
            spacing: { after: 180 },
          }),

          // Metadata Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: 'Subject / Grade:', bold: true }), new TextRun({ text: ` ${plan.subject} (${plan.grade})` })] })],
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR, color: 'auto' },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: 'Lesson Slot:', bold: true }), new TextRun({ text: ` ${plan.lessonLabel}` })] })],
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR, color: 'auto' },
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: 'Topic / Subtopic:', bold: true }), new TextRun({ text: ` ${plan.topic} - ${plan.subtopic}` })] })],
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR, color: 'auto' },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: 'Lead Teacher:', bold: true }), new TextRun({ text: ` ${metadata.teacherName}` })] })],
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR, color: 'auto' },
                  }),
                ],
              }),
            ],
          }),

          new Paragraph({ text: '', spacing: { after: 150 } }),

          // 3-Tier Activity Breakdown
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [
              new TextRun({
                text: '1. Three-Tier Leveled Instructional Activities (Mixed Ability)',
                bold: true,
                size: 20,
                color: '1E40AF',
              }),
            ],
            spacing: { before: 120, after: 80 },
          }),

          new Paragraph({
            children: [
              new TextRun({ text: '• Tier 1 (Foundation Support): ', bold: true, color: '0284C7' }),
              new TextRun({ text: plan.tieredActivities.foundation }),
            ],
            spacing: { after: 60 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: '• Tier 2 (Standard Core Curriculum): ', bold: true, color: '16A34A' }),
              new TextRun({ text: plan.tieredActivities.standard }),
            ],
            spacing: { after: 60 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: '• Tier 3 (Advanced Challenge & Extension): ', bold: true, color: '7C3AED' }),
              new TextRun({ text: plan.tieredActivities.challenge }),
            ],
            spacing: { after: 140 },
          }),

          // SEN Specific Accommodations
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [
              new TextRun({
                text: '2. Neurodiversity, Special Needs & Language Accommodations (SEN / ELL)',
                bold: true,
                size: 20,
                color: '1E40AF',
              }),
            ],
            spacing: { before: 120, after: 80 },
          }),

          new Paragraph({
            children: [
              new TextRun({ text: '• ADHD & Executive Function: ', bold: true }),
              new TextRun({ text: plan.senAccommodations.adhd }),
            ],
            spacing: { after: 50 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: '• Dyslexia & Reading Support: ', bold: true }),
              new TextRun({ text: plan.senAccommodations.dyslexia }),
            ],
            spacing: { after: 50 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: '• Autism & Sensory Processing: ', bold: true }),
              new TextRun({ text: plan.senAccommodations.autism }),
            ],
            spacing: { after: 50 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: '• English Language Learners (ELL / EAL): ', bold: true }),
              new TextRun({ text: plan.senAccommodations.ell }),
            ],
            spacing: { after: 50 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: '• Physical & Visual Accommodations: ', bold: true }),
              new TextRun({ text: plan.senAccommodations.visualHearing }),
            ],
            spacing: { after: 140 },
          }),

          // IEP Goals
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [
              new TextRun({
                text: '3. Individualized Education Program (IEP) Observable Targets',
                bold: true,
                size: 20,
                color: '1E40AF',
              }),
            ],
            spacing: { before: 120, after: 80 },
          }),

          ...plan.iepGoals.map(
            (goal) =>
              new Paragraph({
                children: [
                  new TextRun({ text: '✔ ', bold: true, color: '16A34A' }),
                  new TextRun({ text: goal }),
                ],
                spacing: { after: 40 },
              })
          ),

          // Assessment Modifications
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [
              new TextRun({
                text: '4. Formative Assessment & Evaluation Modifications',
                bold: true,
                size: 20,
                color: '1E40AF',
              }),
            ],
            spacing: { before: 140, after: 80 },
          }),

          ...plan.assessmentAccommodations.map(
            (acc) =>
              new Paragraph({
                children: [
                  new TextRun({ text: '• ', bold: true, color: '2563EB' }),
                  new TextRun({ text: acc }),
                ],
                spacing: { after: 40 },
              })
          ),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Differentiation_Profile_${plan.subject}_${plan.lessonLabel.replace(/\s+/g, '_')}.docx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
