import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { PYTHON_SCRIPT_SOURCE } from './src/data/pythonScript';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Download standalone Python script directly
  app.get('/api/download/python-script', (req, res) => {
    res.setHeader('Content-Type', 'text/x-python');
    res.setHeader('Content-Disposition', 'attachment; filename="ai_schemes_of_work_generator.py"');
    res.send(PYTHON_SCRIPT_SOURCE);
  });

  // Server-side AI Scheme of Work generation using Gemini API
  app.post('/api/gemini/generate-scheme', async (req, res) => {
    try {
      const {
        subjectName,
        gradeLevel,
        termSemester,
        numberOfWeeks,
        lessonsPerWeek,
        syllabusText,
        textbookText,
        availableResources,
        pedagogicalFocus
      } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: 'GEMINI_API_KEY is not configured in server environment.',
          fallbackRecommended: true
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const totalLessons = (numberOfWeeks || 10) * (lessonsPerWeek || 3);

      const prompt = `You are an expert pedagogical curriculum designer and Senior Education Officer.
Generate an official, highly structured educational "Scheme of Work Matrix" for:
- Subject: ${subjectName || 'General Subject'}
- Grade/Form Level: ${gradeLevel || 'Secondary'}
- Term / Semester: ${termSemester || 'Term 1'}
- Timeline: Exactly ${numberOfWeeks || 10} Weeks, ${lessonsPerWeek || 3} Lessons per Week = Exactly ${totalLessons} Total Lessons.
- Available Classroom Resources: ${availableResources || 'Standard textbooks and laboratory resources'}
- Pedagogical Focus / Notes: ${pedagogicalFocus || 'Bloom taxonomy progression, active learning, formative assessments'}

Source Syllabus Text (Curriculum Topics & Objectives):
"""
${syllabusText || 'Standard comprehensive secondary school curriculum'}
"""

Source Textbook / Reference Text (Table of Contents & Chapters):
"""
${textbookText || 'Standard course textbook chapters 1-5'}
"""

INSTRUCTIONS:
1. Produce an array of EXACTLY ${totalLessons} lesson objects, sequentially indexed from Week 1 Lesson 1 up to Week ${numberOfWeeks || 10} Lesson ${lessonsPerWeek || 3}.
2. Ensure every single lesson has rich, specific learning objectives starting with active Bloom's taxonomy verbs (e.g., "By the end of the lesson, learners should be able to...").
3. Evenly distribute topics from the syllabus across the term timeline. Include periodic diagnostic review lessons (e.g., every 3rd or 4th week).
4. Cross-reference specific textbook chapters and page numbers, integrating available classroom resources.
5. Provide actionable, student-centered learning activities (e.g., practical investigations, guided problem-solving, think-pair-share, digital simulations).
6. Specify realistic formative or summative assessment methods.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are an educational master teacher who creates compliant, high-rigor Schemes of Work. Return structured JSON matching the requested schema.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              subject: { type: Type.STRING },
              grade: { type: Type.STRING },
              term: { type: Type.STRING },
              totalLessons: { type: Type.INTEGER },
              lessons: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    weekNumber: { type: Type.INTEGER },
                    lessonNumber: { type: Type.INTEGER },
                    weekLessonLabel: { type: Type.STRING, description: 'e.g. W1 L1' },
                    topic: { type: Type.STRING },
                    specificLearningObjectives: { type: Type.STRING },
                    referencesAndResources: { type: Type.STRING },
                    learningActivities: { type: Type.STRING },
                    assessmentMethod: { type: Type.STRING },
                  },
                  required: [
                    'weekNumber',
                    'lessonNumber',
                    'weekLessonLabel',
                    'topic',
                    'specificLearningObjectives',
                    'referencesAndResources',
                    'learningActivities',
                    'assessmentMethod',
                  ],
                },
              },
            },
            required: ['subject', 'lessons'],
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Empty response received from Gemini model.');
      }

      const parsedData = JSON.parse(responseText);
      res.json({ success: true, data: parsedData });
    } catch (error: any) {
      console.error('Gemini generation error:', error);
      res.status(500).json({
        error: error.message || 'Failed to generate scheme of work with AI',
        fallbackRecommended: true
      });
    }
  });

  // Server-side AI Scheme of Work translation endpoint
  app.post('/api/gemini/translate-scheme', async (req, res) => {
    try {
      const { rows, metadata, targetLanguage } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || !Array.isArray(rows) || rows.length === 0) {
        return res.status(400).json({
          error: 'Missing required parameters or GEMINI_API_KEY',
          fallbackRecommended: true,
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const langMap: Record<string, string> = {
        fr: 'French (Français)',
        es: 'Spanish (Español)',
        sw: 'Swahili (Kiswahili)',
        ar: 'Arabic (العربية)',
        pt: 'Portuguese (Português)',
        de: 'German (Deutsch)',
        zh: 'Chinese (Simplified)',
        en: 'English',
      };

      const targetLangName = langMap[targetLanguage] || targetLanguage;

      const prompt = `You are a professional educational curriculum translator.
Translate the following array of Scheme of Work lesson entries into fluent, pedagogically sound ${targetLangName}.
Preserve technical domain terminology, structure, week/lesson indexing, and Bloom taxonomy nuances.

Lesson Entries JSON:
${JSON.stringify(rows.slice(0, 40))}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: `You are an expert curriculum translator. Translate all pedagogical fields into ${targetLangName}. Return a JSON array matching the original schema.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                weekNumber: { type: Type.INTEGER },
                lessonNumber: { type: Type.INTEGER },
                weekLessonLabel: { type: Type.STRING },
                dateRange: { type: Type.STRING },
                topic: { type: Type.STRING },
                subtopic: { type: Type.STRING },
                specificLearningObjectives: { type: Type.STRING },
                bloomLevel: { type: Type.STRING },
                standardCode: { type: Type.STRING },
                referencesAndResources: { type: Type.STRING },
                learningActivities: { type: Type.STRING },
                assessmentMethod: { type: Type.STRING },
                keyInquiryQuestion: { type: Type.STRING },
                coreCompetencies: { type: Type.STRING },
                remarks: { type: Type.STRING },
              },
              required: [
                'id',
                'weekNumber',
                'lessonNumber',
                'weekLessonLabel',
                'topic',
                'specificLearningObjectives',
                'referencesAndResources',
                'learningActivities',
                'assessmentMethod',
              ],
            },
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Empty translation response from Gemini.');
      }

      const translatedRows = JSON.parse(responseText);
      res.json({ success: true, translatedRows });
    } catch (err: any) {
      console.error('Translation endpoint error:', err);
      res.status(500).json({
        error: err.message || 'Failed to translate scheme with AI',
        fallbackRecommended: true,
      });
    }
  });

  // Vite middleware for development vs Static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Schemes of Work Generator running at http://localhost:${PORT}`);
  });
}

startServer();
