import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'meridian-finance-academy' });
  });

  // 1. Grade Mastery Assessment (Mathematical, Applied Scenario, Critical Thinking)
  app.post('/api/professor/grade', async (req, res) => {
    try {
      const { day, lessonTitle, questions, answers } = req.body as {
        day: number;
        lessonTitle: string;
        questions: { id: string; type: string; prompt: string; modelAnswer: string; maxPoints: number }[];
        answers: Record<string, string>;
      };

      if (!questions || !answers) {
        return res.status(400).json({ error: 'Missing questions or student answers.' });
      }

      const ai = getGeminiClient();

      const rubricPrompt = `You are a rigorous University Finance Professor, Financial Economist, and Quantitative Mentor.
Evaluate the student's submitted answers for Day ${day}: "${lessonTitle}".

Grading Standards:
- Be intellectually honest and rigorous. Do NOT inflate scores or claim mastery if formulas, economic mechanisms, or logic are flawed or vague.
- Passing threshold is 75/100.
- Check mathematical precision, economic mechanism clarity, and critical thinking depth.
- Identify specific weak topics (short 2-4 word tags like "Fisher Real Rate" or "Maturity Transformation") only if errors or gaps appear.
- Provide targeted revision exercises if score < 85 or any question lost points.

Questions & Student Responses:
${questions
  .map(
    (q, idx) => `
Question ${idx + 1} (${q.type}, Max ${q.maxPoints} pts):
Prompt: ${q.prompt}
Reference Model Answer: ${q.modelAnswer}
Student Answer: ${answers[q.id] || '[No answer submitted]'}
`
  )
  .join('\n')}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: rubricPrompt,
        config: {
          systemInstruction:
            'You are an exacting university finance professor. Grade fairly, explain exact mathematical or conceptual mistakes clearly, never hype or flatter, and return valid JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              totalScore: { type: Type.INTEGER, description: 'Integer score from 0 to 100.' },
              passed: { type: Type.BOOLEAN, description: 'True only if totalScore >= 75.' },
              overallFeedback: { type: Type.STRING, description: 'Concise academic summary of performance.' },
              questionResults: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    questionId: { type: Type.STRING },
                    pointsAwarded: { type: Type.INTEGER },
                    feedback: { type: Type.STRING },
                    mistakeExplanation: { type: Type.STRING },
                  },
                },
              },
              weakTopics: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Concise weak concept labels if any errors occurred.',
              },
              targetedRevision: {
                type: Type.STRING,
                description: 'Specific mathematical or conceptual drill the student should review next.',
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      return res.json(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to grade assessment.';
      console.error('Grade endpoint error:', err);
      return res.status(500).json({ error: message });
    }
  });

  // 2. Ask University Finance Professor (Socratic Mentor)
  app.post('/api/professor/ask', async (req, res) => {
    try {
      const { question, currentDay, lessonTitle, moduleTitle, weakAreas, history } = req.body as {
        question: string;
        currentDay: number;
        lessonTitle: string;
        moduleTitle: string;
        weakAreas: string[];
        history?: { role: 'user' | 'assistant'; text: string }[];
      };

      if (!question?.trim()) {
        return res.status(400).json({ error: 'Question cannot be empty.' });
      }

      const ai = getGeminiClient();

      const contextHistory = (history || [])
        .slice(-6)
        .map((m) => `${m.role === 'user' ? 'Student' : 'Professor'}: ${m.text}`)
        .join('\n');

      const prompt = `Current Context: Day ${currentDay} (${lessonTitle}) in Module "${moduleTitle}".
Student Weak Areas Recorded: ${weakAreas.length > 0 ? weakAreas.join(', ') : 'None flagged yet'}.

Recent Conversation:
${contextHistory}

Student Question:
${question}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are a university-level finance professor, financial economist, real estate analyst, forex/derivatives specialist, and quantitative Python instructor. Explain underlying mechanisms clearly before jargon, include worked mathematical formulas when relevant, use both Kenyan (CBK, NSE, M-Pesa, SACCOs, T-Bills, Land Law) and international examples, distinguish established principles from market theories/speculation, never invent live market statistics, and never promise wealth or guaranteed profits.',
        },
      });

      return res.json({ reply: response.text ?? 'Unable to generate response.' });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Professor service unavailable.';
      console.error('Ask endpoint error:', err);
      return res.status(500).json({ error: message });
    }
  });

  // 3. Dynamically Expand Full 6-Part University Seminar for Any of the 180 Days
  app.post('/api/professor/lesson', async (req, res) => {
    try {
      const { day, title, moduleTitle, moduleSummary } = req.body as {
        day: number;
        title: string;
        moduleTitle: string;
        moduleSummary: string;
      };

      const ai = getGeminiClient();

      const prompt = `Generate a complete, rigorous university-level finance seminar for:
Day ${day} of 180
Module: ${moduleTitle} (${moduleSummary})
Lesson Title: ${title}

Requirements:
- Start from clear first principles and explain every financial term in glossary before deep usage.
- Teach underlying economic/financial mechanisms, not shallow definitions.
- Include realistic comparative examples from both Kenya (CBK, NSE, SACCOs, Kenyan T-Bills, Kenyan property/tax law where applicable) and international markets (Fed, ECB, NYSE, etc.).
- Include 2 worked mathematical formulas with numerical inputs, step-by-step calculations, and "why it works" intuition.
- Include common misconceptions explicitly tagged as Established Principle, Empirical Regularity, or Market Theory.
- Include a Python quantitative exercise using basic Python lists/loops/math (compatible with lightweight execution) and line-by-line explanations.
- Include 3 rigorous assessment questions (1 math, 1 applied scenario, 1 critical thinking) with model answers.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are a university finance curriculum author. Produce academically rigorous, mathematically accurate, non-promotional financial education in strict JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              subtitle: { type: Type.STRING },
              glossary: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    term: { type: Type.STRING },
                    definition: { type: Type.STRING },
                    mechanism: { type: Type.STRING },
                  },
                },
              },
              theoreticalSections: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    heading: { type: Type.STRING },
                    body: { type: Type.ARRAY, items: { type: Type.STRING } },
                    mechanismHighlight: { type: Type.STRING },
                  },
                },
              },
              workedExamples: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    formula: { type: Type.STRING },
                    whyItWorks: { type: Type.STRING },
                    inputs: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: { label: { type: Type.STRING }, value: { type: Type.STRING } },
                      },
                    },
                    steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                    result: { type: Type.STRING },
                  },
                },
              },
              comparativeCases: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    kenyaContext: { type: Type.STRING },
                    globalContext: { type: Type.STRING },
                    keyTakeaway: { type: Type.STRING },
                  },
                },
              },
              misconceptions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    myth: { type: Type.STRING },
                    reality: { type: Type.STRING },
                    epistemicStatus: { type: Type.STRING },
                  },
                },
              },
              practicalAssignment: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  context: { type: Type.STRING },
                  deliverables: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
              },
              researchBrief: {
                type: Type.OBJECT,
                properties: {
                  topic: { type: Type.STRING },
                  sourcesToConsult: { type: Type.ARRAY, items: { type: Type.STRING } },
                  guidingQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
              },
              pythonModule: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                  code: { type: Type.STRING },
                  lineByLine: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: { lines: { type: Type.STRING }, meaning: { type: Type.STRING } },
                    },
                  },
                },
              },
              assessment: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    type: { type: Type.STRING },
                    prompt: { type: Type.STRING },
                    hint: { type: Type.STRING },
                    expectedConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
                    modelAnswer: { type: Type.STRING },
                    maxPoints: { type: Type.INTEGER },
                  },
                },
              },
            },
          },
        },
      });

      const generated = JSON.parse((response.text ?? '{}').trim());
      return res.json(generated);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to expand lesson.';
      console.error('Lesson generation error:', err);
      return res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Meridian Finance Academy server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
