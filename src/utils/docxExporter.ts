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
import { DailyLessonPlan, LessonAssessmentQuiz, PracticalLabGuide, SchemeLessonRow, SchemeMetadata } from '../types';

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

  const isCBC = meta.curriculumFramework === 'cbc';
  const isCambridge = meta.curriculumFramework === 'cambridge';
  const isIB = meta.curriculumFramework === 'ib';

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
            children: [new TextRun({ text: 'Wk & Lesson', bold: true, color: tableHeaderStyle.color, size: 17 })],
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
            children: [
              new TextRun({
                text: isCBC ? 'Strand / Sub-strand' : 'Topic / Subtopic',
                bold: true,
                color: tableHeaderStyle.color,
                size: 17
              })
            ],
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
            children: [
              new TextRun({
                text: isCBC ? 'Specific Learning Outcomes & Competencies' : 'Specific Learning Objectives',
                bold: true,
                color: tableHeaderStyle.color,
                size: 17
              })
            ],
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
            children: [new TextRun({ text: 'Textbook & Resources', bold: true, color: tableHeaderStyle.color, size: 17 })],
          }),
        ],
      }),
      new TableCell({
        width: { size: 20, type: WidthType.PERCENTAGE },
        shading: { fill: tableHeaderStyle.fill, type: ShadingType.CLEAR },
        borders: borderConfig,
        children: [
          new Paragraph({
            alignment: AlignmentType.LEFT,
            children: [new TextRun({ text: 'Learning Activities / Inquiry', bold: true, color: tableHeaderStyle.color, size: 17 })],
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
            children: [new TextRun({ text: 'Assessment Method', bold: true, color: tableHeaderStyle.color, size: 17 })],
          }),
        ],
      }),
    ],
  });

  // Data Rows
  const tableDataRows = rows.map((row, index) => {
    const isZebra = index % 2 === 1;
    const bgFill = isZebra ? 'F8FAFC' : 'FFFFFF';

    const labelWithDate = row.dateRange
      ? `${row.weekLessonLabel}\n(${row.dateRange})`
      : row.weekLessonLabel;

    // Build enriched objectives block
    const objChildren: Paragraph[] = [
      new Paragraph({
        children: [
          new TextRun({ text: row.specificLearningObjectives, size: 16, color: '1E293B' }),
        ],
      })
    ];

    if (row.bloomLevel) {
      objChildren.push(
        new Paragraph({
          spacing: { before: 40 },
          children: [
            new TextRun({ text: `[Bloom's: ${row.bloomLevel}] `, bold: true, size: 14, color: '2563EB' }),
            row.coreCompetencies ? new TextRun({ text: `| ${row.coreCompetencies}`, size: 14, color: '059669' }) : new TextRun({ text: '' })
          ]
        })
      );
    }

    // Build enriched activities block
    const actChildren: Paragraph[] = [
      new Paragraph({
        children: [new TextRun({ text: row.learningActivities, size: 16, color: '334155' })]
      })
    ];

    if (row.keyInquiryQuestion) {
      actChildren.push(
        new Paragraph({
          spacing: { before: 40 },
          children: [
            new TextRun({ text: 'Inquiry: ', bold: true, size: 14, color: '4B5563' }),
            new TextRun({ text: row.keyInquiryQuestion, italics: true, size: 14, color: '4B5563' })
          ]
        })
      );
    }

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
              children: [
                new TextRun({ text: row.weekLessonLabel, bold: true, size: 17, color: '1E293B' }),
                row.dateRange ? new TextRun({ text: `\n${row.dateRange}`, size: 13, color: '64748B' }) : new TextRun({ text: '' })
              ],
            }),
          ],
        }),
        new TableCell({
          width: { size: 16, type: WidthType.PERCENTAGE },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: borderConfig,
          children: [
            new Paragraph({
              children: [new TextRun({ text: row.topic, bold: true, size: 17, color: '0F172A' })],
            }),
            row.subtopic ? new Paragraph({ children: [new TextRun({ text: row.subtopic, italics: true, size: 14, color: '475569' })] }) : new Paragraph({ children: [] })
          ],
        }),
        new TableCell({
          width: { size: 26, type: WidthType.PERCENTAGE },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: borderConfig,
          children: objChildren,
        }),
        new TableCell({
          width: { size: 16, type: WidthType.PERCENTAGE },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: borderConfig,
          children: [
            new Paragraph({
              children: [new TextRun({ text: row.referencesAndResources, size: 16, color: '334155' })],
            }),
          ],
        }),
        new TableCell({
          width: { size: 20, type: WidthType.PERCENTAGE },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: borderConfig,
          children: actChildren,
        }),
        new TableCell({
          width: { size: 12, type: WidthType.PERCENTAGE },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: borderConfig,
          children: [
            new Paragraph({
              children: [new TextRun({ text: row.assessmentMethod, size: 16, color: '334155' })],
            }),
          ],
        }),
      ],
    });
  });

  const frameworkLabel =
    meta.curriculumFramework === 'cbc'
      ? 'Competency-Based Curriculum (CBC)'
      : meta.curriculumFramework === 'cambridge'
      ? 'Cambridge International (CAIE)'
      : meta.curriculumFramework === 'ib'
      ? 'International Baccalaureate (IB)'
      : 'National Curriculum Standard';

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              orientation: PageOrientation.LANDSCAPE,
            },
            margin: { top: 720, bottom: 720, left: 720, right: 720 },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: `${meta.schoolName ? meta.schoolName + ' | ' : ''}Scheme of Work: ${meta.subjectName} - ${meta.gradeLevel} (${frameworkLabel})`,
                    size: 15,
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
                  new TextRun({ text: `Generated via AI Schemes of Work Generator | Academic Year: ${meta.academicYear || '2026/2027'}`, size: 15, color: '94A3B8' }),
                  new TextRun({ text: '  Page ', size: 15, color: '94A3B8' }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 15, color: '94A3B8' }),
                  new TextRun({ text: ' of ', size: 15, color: '94A3B8' }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 15, color: '94A3B8' }),
                ],
              }),
            ],
          }),
        },
        children: [
          new Paragraph({
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
            children: [
              new TextRun({
                text: meta.schoolName ? meta.schoolName.toUpperCase() : 'OFFICIAL SCHEME OF WORK',
                bold: true,
                size: 26,
                color: '1E3A8A',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 180 },
            children: [
              new TextRun({
                text: `DEPARTMENT OF ${meta.subjectName ? meta.subjectName.toUpperCase() : 'ACADEMICS'} — ${frameworkLabel.toUpperCase()}`,
                bold: true,
                size: 18,
                color: '475569',
              }),
            ],
          }),

          // Metadata Info Box Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            margins: { top: 80, bottom: 80, left: 120, right: 120 },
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
                          new TextRun({ text: 'Subject: ', bold: true, size: 17 }),
                          new TextRun({ text: meta.subjectName || 'N/A', size: 17 }),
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
                          new TextRun({ text: 'Grade / Level: ', bold: true, size: 17 }),
                          new TextRun({ text: meta.gradeLevel || 'N/A', size: 17 }),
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
                          new TextRun({ text: 'Term: ', bold: true, size: 17 }),
                          new TextRun({ text: meta.termSemester || 'Term 1', size: 17 }),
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
                          new TextRun({ text: 'Academic Year: ', bold: true, size: 17 }),
                          new TextRun({ text: meta.academicYear || '2026/2027', size: 17 }),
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
                          new TextRun({ text: 'Framework: ', bold: true, size: 17 }),
                          new TextRun({ text: frameworkLabel, size: 16 }),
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
                          new TextRun({ text: 'Period Distribution: ', bold: true, size: 17 }),
                          new TextRun({ text: `${meta.numberOfWeeks} Wks × ${meta.lessonsPerWeek} Lsn (${meta.numberOfWeeks * meta.lessonsPerWeek} Total)`, size: 16 }),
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
                          new TextRun({ text: 'Educator: ', bold: true, size: 17 }),
                          new TextRun({ text: meta.teacherName || 'Subject Educator', size: 17 }),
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
                          new TextRun({ text: 'Status: ', bold: true, size: 17 }),
                          new TextRun({ text: 'Official Curriculum Plan', size: 17, color: '15803D' }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          new Paragraph({ spacing: { after: 160 } }),

          // Main Scheme Matrix Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            margins: { top: 70, bottom: 70, left: 90, right: 90 },
            rows: [headerRow, ...tableDataRows],
          }),

          new Paragraph({ spacing: { before: 200, after: 100 } }),

          // Approvals & Signatures Box
          new Paragraph({
            children: [
              new TextRun({ text: 'ADMINISTRATIVE ENDORSEMENTS & QUALITY ASSURANCE', bold: true, size: 17, color: '1E3A8A' }),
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
                      new Paragraph({ children: [new TextRun({ text: 'Subject Teacher:', bold: true, size: 17 })] }),
                      new Paragraph({ children: [new TextRun({ text: `Name: ${meta.teacherName || '.....................................'}`, size: 15 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Signature: ......................... Date: .................', size: 15 })] }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 33, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: 'Head of Department (HOD):', bold: true, size: 17 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Name: .................................................', size: 15 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Signature: ......................... Date: .................', size: 15 })] }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 34, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: 'Academic Dean / Principal:', bold: true, size: 17 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Name: .................................................', size: 15 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Stamp & Sign: ..................... Date: .................', size: 15 })] }),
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

export async function exportDailyLessonPlanToDocx(plan: DailyLessonPlan): Promise<void> {
  const borderConfig = {
    top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    left: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
  };

  const stageRows = plan.stages.map((stage) => {
    return new TableRow({
      cantSplit: true,
      children: [
        new TableCell({
          width: { size: 22, type: WidthType.PERCENTAGE },
          borders: borderConfig,
          shading: { fill: 'F8FAFC', type: ShadingType.CLEAR },
          children: [
            new Paragraph({
              children: [
                new TextRun({ text: stage.stageName, bold: true, size: 16, color: '1E3A8A' }),
                new TextRun({ text: `\n(${stage.durationMins} mins)`, size: 14, color: '64748B' })
              ]
            })
          ]
        }),
        new TableCell({
          width: { size: 36, type: WidthType.PERCENTAGE },
          borders: borderConfig,
          children: [
            new Paragraph({
              children: [new TextRun({ text: stage.teacherActivities, size: 16, color: '1E293B' })]
            })
          ]
        }),
        new TableCell({
          width: { size: 42, type: WidthType.PERCENTAGE },
          borders: borderConfig,
          children: [
            new Paragraph({
              children: [new TextRun({ text: stage.learnerActivities, size: 16, color: '1E293B' })]
            }),
            new Paragraph({
              spacing: { before: 40 },
              children: [
                new TextRun({ text: 'Points to Note: ', bold: true, size: 14, color: '059669' }),
                new TextRun({ text: stage.pointsToNote, italics: true, size: 14, color: '059669' })
              ]
            })
          ]
        })
      ]
    });
  });

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, bottom: 720, left: 720, right: 720 },
          }
        },
        children: [
          new Paragraph({
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: 'DAILY LESSON PLAN', bold: true, size: 26, color: '1E3A8A' })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 160 },
            children: [
              new TextRun({ text: `${plan.subject} | ${plan.grade} | ${plan.weekLessonLabel} (${plan.dateStr})`, bold: true, size: 18, color: '475569' })
            ]
          }),

          // Metadata Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            margins: { top: 60, bottom: 60, left: 100, right: 100 },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 50, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: 'Topic: ', bold: true, size: 16 }), new TextRun({ text: plan.topic, size: 16 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Subtopic: ', bold: true, size: 16 }), new TextRun({ text: plan.subtopic, size: 16 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Duration: ', bold: true, size: 16 }), new TextRun({ text: `${plan.durationMinutes} Minutes`, size: 16 })] })
                    ]
                  }),
                  new TableCell({
                    width: { size: 50, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: "Bloom's Cognitive Level: ", bold: true, size: 16 }), new TextRun({ text: plan.bloomLevel, color: '2563EB', bold: true, size: 16 })] }),
                      new Paragraph({ children: [new TextRun({ text: 'Prerequisites: ', bold: true, size: 16 }), new TextRun({ text: plan.prerequisites, size: 15 })] })
                    ]
                  })
                ]
              })
            ]
          }),

          new Paragraph({ spacing: { before: 120, after: 60 }, children: [new TextRun({ text: 'KEY INQUIRY QUESTION', bold: true, size: 16, color: '1E3A8A' })] }),
          new Paragraph({ children: [new TextRun({ text: plan.keyInquiryQuestion, italics: true, size: 16 })] }),

          new Paragraph({ spacing: { before: 120, after: 60 }, children: [new TextRun({ text: 'SPECIFIC LESSON OBJECTIVES', bold: true, size: 16, color: '1E3A8A' })] }),
          ...plan.specificObjectives.map(obj => new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: obj, size: 16 })] })),

          new Paragraph({ spacing: { before: 120, after: 60 }, children: [new TextRun({ text: 'LEARNING RESOURCES & APPARATUS', bold: true, size: 16, color: '1E3A8A' })] }),
          ...plan.learningResources.map(res => new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: res, size: 16 })] })),

          new Paragraph({ spacing: { before: 160, after: 80 }, children: [new TextRun({ text: 'LESSON DELIVERY STAGES', bold: true, size: 18, color: '1E3A8A' })] }),

          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            margins: { top: 60, bottom: 60, left: 100, right: 100 },
            rows: [
              new TableRow({
                tableHeader: true,
                children: [
                  new TableCell({ width: { size: 22, type: WidthType.PERCENTAGE }, shading: { fill: '1E3A8A', type: ShadingType.CLEAR }, borders: borderConfig, children: [new Paragraph({ children: [new TextRun({ text: 'Stage & Time', bold: true, color: 'FFFFFF', size: 16 })] })] }),
                  new TableCell({ width: { size: 36, type: WidthType.PERCENTAGE }, shading: { fill: '1E3A8A', type: ShadingType.CLEAR }, borders: borderConfig, children: [new Paragraph({ children: [new TextRun({ text: 'Teacher Activities', bold: true, color: 'FFFFFF', size: 16 })] })] }),
                  new TableCell({ width: { size: 42, type: WidthType.PERCENTAGE }, shading: { fill: '1E3A8A', type: ShadingType.CLEAR }, borders: borderConfig, children: [new Paragraph({ children: [new TextRun({ text: 'Learner Activities & Key Notes', bold: true, color: 'FFFFFF', size: 16 })] })] }),
                ]
              }),
              ...stageRows
            ]
          }),

          new Paragraph({ spacing: { before: 140, after: 60 }, children: [new TextRun({ text: 'DIFFERENTIATION STRATEGIES', bold: true, size: 16, color: '1E3A8A' })] }),
          new Paragraph({ children: [new TextRun({ text: '• Remedial / Scaffolding: ', bold: true, size: 15 }), new TextRun({ text: plan.differentiation.remedialSupport, size: 15 })] }),
          new Paragraph({ children: [new TextRun({ text: '• Extension / Gifted: ', bold: true, size: 15 }), new TextRun({ text: plan.differentiation.extensionForAdvanced, size: 15 })] }),

          new Paragraph({ spacing: { before: 140, after: 60 }, children: [new TextRun({ text: 'ASSESSMENT & POST-LESSON REFLECTION', bold: true, size: 16, color: '1E3A8A' })] }),
          new Paragraph({ children: [new TextRun({ text: `Assessment Strategy: ${plan.assessment}`, size: 15 })] }),
          new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: `Teacher's Self-Evaluation / Notes: ${plan.reflectionNotes}`, italics: true, size: 14, color: '64748B' })] })
        ]
      }
    ]
  });

  const blob = await Packer.toBlob(doc);
  const safeFilename = `Lesson_Plan_${plan.subject}_${plan.weekLessonLabel.replace(/\s+/g, '_')}.docx`;
  saveAs(blob, safeFilename);
}

export async function exportAssessmentQuizToDocx(quiz: LessonAssessmentQuiz, includeAnswers: boolean = true): Promise<void> {
  const borderConfig = {
    top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    left: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
  };

  const questionElements: Paragraph[] = [];

  quiz.questions.forEach((q) => {
    questionElements.push(
      new Paragraph({
        spacing: { before: 120, after: 40 },
        children: [
          new TextRun({ text: `Question ${q.questionNumber} `, bold: true, size: 17, color: '1E3A8A' }),
          new TextRun({ text: `[${q.marks} Marks | Bloom: ${q.bloomLevel}]`, bold: true, size: 14, color: '475569' })
        ]
      }),
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: q.questionText, size: 16, color: '0F172A' })]
      })
    );

    if (q.options && q.options.length > 0) {
      q.options.forEach((opt) => {
        questionElements.push(
          new Paragraph({
            spacing: { after: 30 },
            indent: { left: 360 },
            children: [new TextRun({ text: opt, size: 15, color: '334155' })]
          })
        );
      });
    }

    if (includeAnswers) {
      questionElements.push(
        new Paragraph({
          spacing: { before: 40, after: 40 },
          indent: { left: 360 },
          children: [
            new TextRun({ text: 'Answer / Model Solution: ', bold: true, size: 14, color: '059669' }),
            new TextRun({ text: q.correctAnswer, size: 14, color: '059669' })
          ]
        }),
        new Paragraph({
          spacing: { after: 80 },
          indent: { left: 360 },
          children: [
            new TextRun({ text: 'Marking Criteria: ', bold: true, size: 13, color: '64748B' }),
            new TextRun({ text: q.rubricCriteria, italics: true, size: 13, color: '64748B' })
          ]
        })
      );
    } else {
      questionElements.push(
        new Paragraph({
          spacing: { after: 120 },
          children: [new TextRun({ text: '_________________________________________________________________________________', color: 'CBD5E1' })]
        })
      );
    }
  });

  const doc = new Document({
    sections: [
      {
        properties: {
          page: { margin: { top: 720, bottom: 720, left: 720, right: 720 } }
        },
        children: [
          new Paragraph({
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: includeAnswers ? 'LESSON ASSESSMENT & MARKING SCHEME' : 'LESSON ASSESSMENT TEST PAPER', bold: true, size: 24, color: '1E3A8A' })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 140 },
            children: [
              new TextRun({ text: `${quiz.subject} • ${quiz.grade} • ${quiz.lessonLabel} (${quiz.topic})`, bold: true, size: 17, color: '475569' })
            ]
          }),

          // Info Header Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            margins: { top: 60, bottom: 60, left: 100, right: 100 },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 33, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    children: [new Paragraph({ children: [new TextRun({ text: `Total Marks: ${quiz.totalMarks}`, bold: true, size: 16 })] })]
                  }),
                  new TableCell({
                    width: { size: 33, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    children: [new Paragraph({ children: [new TextRun({ text: `Time Allowed: ${quiz.timeAllowedMinutes} Mins`, bold: true, size: 16 })] })]
                  }),
                  new TableCell({
                    width: { size: 34, type: WidthType.PERCENTAGE },
                    borders: borderConfig,
                    children: [new Paragraph({ children: [new TextRun({ text: `Candidate Name: ....................`, bold: true, size: 15 })] })]
                  })
                ]
              })
            ]
          }),

          new Paragraph({
            spacing: { before: 100, after: 60 },
            children: [
              new TextRun({ text: 'General Instructions: ', bold: true, size: 15 }),
              new TextRun({ text: quiz.generalInstructions, size: 15 })
            ]
          }),

          ...questionElements
        ]
      }
    ]
  });

  const blob = await Packer.toBlob(doc);
  const filename = `Quiz_${quiz.subject}_${quiz.lessonLabel.replace(/\s+/g, '_')}${includeAnswers ? '_Teacher_Key' : '_Student'}.docx`;
  saveAs(blob, filename);
}

export async function exportPracticalLabGuideToDocx(lab: PracticalLabGuide): Promise<void> {
  const borderConfig = {
    top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    left: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
    right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
  };

  const doc = new Document({
    sections: [
      {
        properties: {
          page: { margin: { top: 720, bottom: 720, left: 720, right: 720 } }
        },
        children: [
          new Paragraph({
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: 'LABORATORY INVESTIGATION & PRACTICAL PROTOCOL', bold: true, size: 24, color: '1E3A8A' })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 140 },
            children: [
              new TextRun({ text: `${lab.subject} • ${lab.grade} • ${lab.lessonLabel}`, bold: true, size: 17, color: '475569' })
            ]
          }),
          new Paragraph({
            spacing: { after: 80 },
            children: [new TextRun({ text: lab.experimentTitle, bold: true, size: 18, color: '0F172A' })]
          }),

          new Paragraph({ spacing: { before: 100, after: 40 }, children: [new TextRun({ text: 'TARGET SCIENTIFIC COMPETENCIES', bold: true, size: 16, color: '1E3A8A' })] }),
          ...lab.targetCompetencies.map(c => new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: c, size: 15 })] })),

          new Paragraph({ spacing: { before: 100, after: 40 }, children: [new TextRun({ text: 'REQUIRED APPARATUS & REAGENTS', bold: true, size: 16, color: '1E3A8A' })] }),
          ...lab.apparatusAndReagents.map(a => new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: a, size: 15 })] })),

          new Paragraph({ spacing: { before: 100, after: 40 }, children: [new TextRun({ text: 'LABORATORY SAFETY & RISK PRECAUTIONS', bold: true, size: 16, color: 'DC2626' })] }),
          ...lab.safetyPrecautions.map(s => new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: s, size: 15, color: '991B1B' })] })),

          new Paragraph({ spacing: { before: 120, after: 60 }, children: [new TextRun({ text: 'EXPERIMENTAL METHOD & STEP-BY-STEP PROCEDURE', bold: true, size: 16, color: '1E3A8A' })] }),
          ...lab.stepByStepProcedure.map(step => new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: step, size: 15 })] })),

          new Paragraph({ spacing: { before: 120, after: 60 }, children: [new TextRun({ text: 'OBSERVATION & DATA COLLECTION TABLE', bold: true, size: 16, color: '1E3A8A' })] }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            margins: { top: 60, bottom: 60, left: 80, right: 80 },
            rows: [
              new TableRow({
                tableHeader: true,
                children: [
                  new TableCell({ width: { size: 25, type: WidthType.PERCENTAGE }, shading: { fill: '1E3A8A', type: ShadingType.CLEAR }, borders: borderConfig, children: [new Paragraph({ children: [new TextRun({ text: 'Experimental Stage', bold: true, color: 'FFFFFF', size: 15 })] })] }),
                  new TableCell({ width: { size: 40, type: WidthType.PERCENTAGE }, shading: { fill: '1E3A8A', type: ShadingType.CLEAR }, borders: borderConfig, children: [new Paragraph({ children: [new TextRun({ text: 'Expected Observation', bold: true, color: 'FFFFFF', size: 15 })] })] }),
                  new TableCell({ width: { size: 35, type: WidthType.PERCENTAGE }, shading: { fill: '1E3A8A', type: ShadingType.CLEAR }, borders: borderConfig, children: [new Paragraph({ children: [new TextRun({ text: 'Scientific Inference', bold: true, color: 'FFFFFF', size: 15 })] })] })
                ]
              }),
              ...lab.expectedObservationTable.map(row => new TableRow({
                children: [
                  new TableCell({ width: { size: 25, type: WidthType.PERCENTAGE }, borders: borderConfig, children: [new Paragraph({ children: [new TextRun({ text: row.step, bold: true, size: 15 })] })] }),
                  new TableCell({ width: { size: 40, type: WidthType.PERCENTAGE }, borders: borderConfig, children: [new Paragraph({ children: [new TextRun({ text: row.expectedObservation, size: 15 })] })] }),
                  new TableCell({ width: { size: 35, type: WidthType.PERCENTAGE }, borders: borderConfig, children: [new Paragraph({ children: [new TextRun({ text: row.scientificInference, size: 15 })] })] })
                ]
              }))
            ]
          }),

          new Paragraph({ spacing: { before: 120, after: 40 }, children: [new TextRun({ text: 'POST-LAB INQUIRY QUESTIONS', bold: true, size: 16, color: '1E3A8A' })] }),
          ...lab.postLabInquiryQuestions.map(q => new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: q, size: 15 })] })),

          new Paragraph({ spacing: { before: 100 }, children: [new TextRun({ text: `Waste Disposal: ${lab.cleanupAndDisposal}`, italics: true, size: 14, color: '64748B' })] })
        ]
      }
    ]
  });

  const blob = await Packer.toBlob(doc);
  const filename = `Lab_Practical_${lab.subject}_${lab.lessonLabel.replace(/\s+/g, '_')}.docx`;
  saveAs(blob, filename);
}


