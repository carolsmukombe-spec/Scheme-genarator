import {
  Document,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
  AlignmentType,
  BorderStyle,
  HeadingLevel,
  PageOrientation,
  ShadingType,
  Header,
  Footer,
  PageNumber
} from 'docx';
import saveAs from 'file-saver';
import { SchemeLessonRow, SchemeMetadata } from '../types';

export async function exportSchemeToDocx(meta: SchemeMetadata, rows: SchemeLessonRow[]): Promise<void> {
  const tableHeaderStyle = {
    fill: '1E3A8A', // Deep navy blue
    color: 'FFFFFF',
  };

  const borderConfig = {
    top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    left: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
  };

  // Header Row
  const headerRow = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: [
      new TableCell({
        width: { size: 10, type: WidthType.PERCENTAGE },
        shading: { fill: tableHeaderStyle.fill, type: ShadingType.CLEAR },
        borders: borderConfig,
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: 'Week & Lesson', bold: true, color: tableHeaderStyle.color, size: 18 })],
          }),
        ],
      }),
      new TableCell({
        width: { size: 16, type: WidthType.PERCENTAGE },
        shading: { fill: tableHeaderStyle.fill, type: ShadingType.CLEAR },
        borders: borderConfig,
        children: [
          new Paragraph({
            alignment: AlignmentType.LEFT,
            children: [new TextRun({ text: 'Topic / Subtopic', bold: true, color: tableHeaderStyle.color, size: 18 })],
          }),
        ],
      }),
      new TableCell({
        width: { size: 26, type: WidthType.PERCENTAGE },
        shading: { fill: tableHeaderStyle.fill, type: ShadingType.CLEAR },
        borders: borderConfig,
        children: [
          new Paragraph({
            alignment: AlignmentType.LEFT,
            children: [new TextRun({ text: 'Specific Learning Objectives', bold: true, color: tableHeaderStyle.color, size: 18 })],
          }),
        ],
      }),
      new TableCell({
        width: { size: 18, type: WidthType.PERCENTAGE },
        shading: { fill: tableHeaderStyle.fill, type: ShadingType.CLEAR },
        borders: borderConfig,
        children: [
          new Paragraph({
            alignment: AlignmentType.LEFT,
            children: [new TextRun({ text: 'Textbook & Resources', bold: true, color: tableHeaderStyle.color, size: 18 })],
          }),
        ],
      }),
      new TableCell({
        width: { size: 18, type: WidthType.PERCENTAGE },
        shading: { fill: tableHeaderStyle.fill, type: ShadingType.CLEAR },
        borders: borderConfig,
        children: [
          new Paragraph({
            alignment: AlignmentType.LEFT,
            children: [new TextRun({ text: 'Learning Activities', bold: true, color: tableHeaderStyle.color, size: 18 })],
          }),
        ],
      }),
      new TableCell({
        width: { size: 12, type: WidthType.PERCENTAGE },
        shading: { fill: tableHeaderStyle.fill, type: ShadingType.CLEAR },
        borders: borderConfig,
        children: [
          new Paragraph({
            alignment: AlignmentType.LEFT,
            children: [new TextRun({ text: 'Assessment Method', bold: true, color: tableHeaderStyle.color, size: 18 })],
          }),
        ],
      }),
    ],
  });

  // Data Rows
  const tableDataRows = rows.map((row, index) => {
    const isZebra = index % 2 === 1;
    const bgFill = isZebra ? 'F8FAFC' : 'FFFFFF';

    return new TableRow({
      cantSplit: true,
      children: [
        new TableCell({
          width: { size: 10, type: WidthType.PERCENTAGE },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: borderConfig,
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [new TextRun({ text: row.weekLessonLabel, bold: true, size: 18, color: '1E293B' })],
            }),
          ],
        }),
        new TableCell({
          width: { size: 16, type: WidthType.PERCENTAGE },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: borderConfig,
          children: [
            new Paragraph({
              children: [new TextRun({ text: row.topic, bold: true, size: 18, color: '0F172A' })],
            }),
          ],
        }),
        new TableCell({
          width: { size: 26, type: WidthType.PERCENTAGE },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: borderConfig,
          children: [
            new Paragraph({
              children: [new TextRun({ text: row.specificLearningObjectives, size: 17, color: '334155' })],
            }),
          ],
        }),
        new TableCell({
          width: { size: 18, type: WidthType.PERCENTAGE },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: borderConfig,
          children: [
            new Paragraph({
              children: [new TextRun({ text: row.referencesAndResources, size: 17, color: '334155' })],
            }),
          ],
        }),
        new TableCell({
          width: { size: 18, type: WidthType.PERCENTAGE },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: borderConfig,
          children: [
            new Paragraph({
              children: [new TextRun({ text: row.learningActivities, size: 17, color: '334155' })],
            }),
          ],
        }),
        new TableCell({
          width: { size: 12, type: WidthType.PERCENTAGE },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: borderConfig,
          children: [
            new Paragraph({
              children: [new TextRun({ text: row.assessmentMethod, size: 17, color: '334155' })],
            }),
          ],
        }),
      ],
    });
  });

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              orientation: PageOrientation.LANDSCAPE,
            },
            margin: { top: 720, bottom: 720, left: 720, right: 720 }, // 0.5 inch margins
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: `${meta.schoolName ? meta.schoolName + ' | ' : ''}Scheme of Work: ${meta.subjectName} - ${meta.gradeLevel}`,
                    size: 16,
                    color: '94A3B8',
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({ text: `Generated via AI Schemes of Work Generator | Academic Year: ${meta.academicYear || '2026/2027'}`, size: 16, color: '94A3B8' }),
                  new TextRun({ text: '  Page ', size: 16, color: '94A3B8' }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '94A3B8' }),
                  new TextRun({ text: ' of ', size: 16, color: '94A3B8' }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16, color: '94A3B8' }),
                ],
              }),
            ],
          }),
        },
        children: [
          new Paragraph({
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: meta.schoolName ? meta.schoolName.toUpperCase() : 'OFFICIAL SCHEME OF WORK',
                bold: true,
                size: 28,
                color: '1E3A8A',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: `DEPARTMENT OF ${meta.subjectName ? meta.subjectName.toUpperCase() : 'ACADEMICS'} — TEACHING & LEARNING PLAN`,
                bold: true,
                size: 20,
                color: '475569',
              }),
            ],
          }),

          // Metadata Info Box Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            margins: { top: 100, bottom: 100, left: 150, right: 150 },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 25, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Subject: ', bold: true, size: 18 }),
                          new TextRun({ text: meta.subjectName || 'N/A', size: 18 }),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 25, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Grade / Form: ', bold: true, size: 18 }),
                          new TextRun({ text: meta.gradeLevel || 'N/A', size: 18 }),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 25, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Term / Semester: ', bold: true, size: 18 }),
                          new TextRun({ text: meta.termSemester || 'Term 1', size: 18 }),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 25, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Academic Year: ', bold: true, size: 18 }),
                          new TextRun({ text: meta.academicYear || '2026/2027', size: 18 }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 25, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Total Weeks: ', bold: true, size: 18 }),
                          new TextRun({ text: `${meta.numberOfWeeks} Weeks`, size: 18 }),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 25, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Lessons / Week: ', bold: true, size: 18 }),
                          new TextRun({ text: `${meta.lessonsPerWeek} Lessons (${meta.numberOfWeeks * meta.lessonsPerWeek} Total)`, size: 18 }),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 25, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Teacher: ', bold: true, size: 18 }),
                          new TextRun({ text: meta.teacherName || 'Subject Educator', size: 18 }),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 25, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    shading: { fill: 'F1F5F9', type: ShadingType.CLEAR },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Status: ', bold: true, size: 18 }),
                          new TextRun({ text: 'Approved Scheme', size: 18, color: '15803D' }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          new Paragraph({ spacing: { after: 200 } }),

          // Main Scheme Matrix Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            margins: { top: 80, bottom: 80, left: 100, right: 100 },
            rows: [headerRow, ...tableDataRows],
          }),

          new Paragraph({ spacing: { before: 240, after: 120 } }),

          // Approvals & Signatures Box
          new Paragraph({
            children: [
              new TextRun({ text: 'ADMINISTRATIVE ENDORSEMENTS & VERIFICATION', bold: true, size: 18, color: '1E3A8A' }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            margins: { top: 80, bottom: 80, left: 100, right: 100 },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 33, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: 'Teacher in Charge:', bold: true, size: 18 })] }),
                      new Paragraph({ children: [new TextRun({ text: `Name: ${meta.teacherName || '.....................................'}`, size: 16 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Sign: ................................ Date: .................', size: 16 })] }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 33, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: 'Head of Department (HOD):', bold: true, size: 18 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Name: .................................................', size: 16 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Sign: ................................ Date: .................', size: 16 })] }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 34, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: 'Principal / Academic Dean:', bold: true, size: 18 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Name: .................................................', size: 16 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Sign / Stamp: .................... Date: .................', size: 16 })] }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const safeFilename = `${meta.subjectName.replace(/[^a-zA-Z0-9_-]/g, '_') || 'Scheme_of_Work'}_${meta.gradeLevel.replace(/[^a-zA-Z0-9_-]/g, '_')}_${meta.termSemester.replace(/[^a-zA-Z0-9_-]/g, '_')}.docx`;
  saveAs(blob, safeFilename);
}
