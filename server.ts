import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { loadProjectStateFromDb, saveProjectStateToDb, getDatabase } from "./src/db/sqliteManager.js";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// API Endpoint: Load state from SQLite database.db
app.get("/api/db/load", async (req, res) => {
  try {
    const state = await loadProjectStateFromDb();
    return res.json(state);
  } catch (err: unknown) {
    console.error("SQLite Load Error:", err);
    const msg = err instanceof Error ? err.message : "Failed to load database";
    return res.status(500).json({ error: msg });
  }
});

// API Endpoint: Save state to SQLite database.db
app.post("/api/db/save", async (req, res) => {
  try {
    const { state } = req.body;
    if (!state) {
      return res.status(400).json({ error: "Missing state in request body" });
    }
    const db = await getDatabase();
    saveProjectStateToDb(state, db);
    return res.json({ success: true });
  } catch (err: unknown) {
    console.error("SQLite Save Error:", err);
    const msg = err instanceof Error ? err.message : "Failed to save database";
    return res.status(500).json({ error: msg });
  }
});

// Initialize Gemini API

const getAi = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Endpoint: AI Routine Optimization Analysis & Suggestions
app.post("/api/ai-optimize", async (req, res) => {
  try {
    const ai = getAi();
    if (!ai) {
      return res.status(400).json({
        error: "GEMINI_API_KEY is not configured in Settings > Secrets.",
      });
    }

    const { projectState } = req.body;
    if (!projectState) {
      return res.status(400).json({ error: "Missing projectState parameter" });
    }

    const prompt = `
You are an expert Academic Timetable & Class Schedule Optimizer.
Analyze the following Class Routine configuration and schedule output:

Title: ${projectState.title}
Days: ${projectState.days.join(", ")}
Time Slots: ${projectState.slots.map((s: { label: string; group: string }) => `${s.label} (${s.group})`).join("; ")}
Rooms (${projectState.rooms.length}): ${projectState.rooms.map((r: { name: string; type: string }) => `${r.name} [${r.type}]`).join(", ")}
Batches (${projectState.batches.length}): ${projectState.batches.map((b: { name: string }) => b.name).join(", ")}
Teachers (${projectState.teachers.length}): ${projectState.teachers.map((t: { name: string; priority: number }) => `${t.name} (Prio ${t.priority})`).join(", ")}
Courses (${projectState.courses.length}): ${projectState.courses.map((c: { code: string; type: string; sessionsPerWeek: number; durationSlots: number }) => `${c.code} [${c.type}, ${c.sessionsPerWeek}x/wk, ${c.durationSlots}slot]`).join(", ")}
Scheduled Classes (${projectState.routine.length}): Total entries placed.
Unscheduled Classes (${projectState.unscheduled?.length || 0}): ${JSON.stringify(projectState.unscheduled || [])}

Please provide:
1. **Executive Timetable Audit Summary**: A concise assessment of the workload distribution and feasibility.
2. **Conflict & Unscheduled Diagnosis**: If there are unscheduled classes, explain why they conflicted and how to fix them (e.g. add a room, adjust slot duration, modify teacher priorities).
3. **Teacher Preference & Balance Rating**: How well teacher priorities and slot preferences were honored.
4. **3 Actionable Optimization Recommendations**: Direct step-by-step suggestions to improve the timetable balance.

Format your response in clean Markdown with clear section headings. Keep it direct, professional, and practical.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an AI Academic Timetable Optimizer providing concise, high-value schedule insights and fixes.",
      },
    });

    return res.json({ analysis: response.text });
  } catch (err: unknown) {
    console.error("AI Optimize Error:", err);
    const msg = err instanceof Error ? err.message : "Internal server error";
    return res.status(500).json({ error: msg });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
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
    console.log(`Smart Routine Maker Server running on http://localhost:${PORT}`);
  });
}

startServer();
