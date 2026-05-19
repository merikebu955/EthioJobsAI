import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;
const isProd = process.env.NODE_ENV === "production";

async function startServer() {
  const app = express();
  app.use(express.json());

  // Gemini Setup
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  const MODEL_NAME = "gemini-3-flash-preview";

  // API Routes
  app.post("/api/analyze-cv", async (req, res) => {
    try {
      const { cvText } = req.body;
      const prompt = `
        Analyze the following CV text for a job seeker in Ethiopia. 
        Provide a detailed feedback in JSON format.
        CV TEXT:
        ${cvText}
      `;
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              atsScore: { type: "NUMBER" },
              missingSkills: { type: "ARRAY", items: { type: "STRING" } },
              strengths: { type: "ARRAY", items: { type: "STRING" } },
              weaknesses: { type: "ARRAY", items: { type: "STRING" } },
              suggestions: { type: "ARRAY", items: { type: "STRING" } },
              professionalSummary: { type: "STRING" },
              recommendedRoles: { type: "ARRAY", items: { type: "STRING" } }
            },
            required: ["atsScore", "missingSkills", "strengths", "weaknesses", "suggestions", "professionalSummary", "recommendedRoles"]
          }
        }
      });
      
      res.json(JSON.parse(response.text));
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to analyze CV" });
    }
  });

  app.post("/api/interview-prep", async (req, res) => {
    try {
      const { jobRole } = req.body;
      const prompt = `
        Generate 5 interview questions and their sample answers for the job role: "${jobRole}" in the context of the Ethiopian job market.
      `;
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                question: { type: "STRING" },
                sampleAnswer: { type: "STRING" }
              },
              required: ["question", "sampleAnswer"]
            }
          }
        }
      });
      
      res.json(JSON.parse(response.text));
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to generate questions" });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const chat = ai.chats.create({
        model: MODEL_NAME,
        history: history || [],
        config: {
          systemInstruction: "You are a helpful assistant for job seekers in Ethiopia."
        }
      });
      
      const response = await chat.sendMessage({ message });
      res.json({ text: response.text });
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to chat" });
    }
  });

  // Vite/Static Setup
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
