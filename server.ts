import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not defined.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 🤖 Gemini AI Optimization Endpoint
app.post("/api/ai/optimize", async (req, res) => {
  try {
    const { section, command, pageName } = req.body;

    if (!section || !command) {
      return res.status(400).json({ error: "Missing required parameters: 'section' and 'command'." });
    }

    const ai = getGeminiClient();
    
    const prompt = `
      You are an elite UX designer, copywriter, and travel architect for "Al-Saqib Travels" (a luxurious, spiritual, and elite travel agency).
      
      The user wants to optimize or alter this homepage section based on the command: "${command}".
      The active page is: "${pageName || 'homepage'}".
      
      Below is the current JSON schema and data for this section:
      ${JSON.stringify(section, null, 2)}
      
      YOUR TASK:
      1. Rewrite the copy (title, subtitle, tagline, description, list items, quotes, buttons, etc.) to be incredibly high-end, premium, evocative, persuasive, and aligned with elite spiritual (Umrah/Hajj) or high-net-worth leisure travel.
      2. If the user requests stylistic changes (e.g., center text, make margins larger, change fonts, add dark overlays), modify the parameters under "styles" appropriately.
         Available fonts: "sans", "serif", "space", "mono".
         Available padding limits: paddingTop (0-24), paddingBottom (0-24).
         Available text alignments: "left", "center", "right".
      3. Do NOT change the section "id" or "type".
      4. Preserve all list arrays, sub-items, keys, and values. Only optimize their text, values, or styles.
      5. Do not include any markdown, backticks, or comments. Return ONLY the valid JSON object.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are a professional travel agency copywriter and UI specialist. Always output valid JSON strictly matching the original object format.",
        temperature: 0.7,
      }
    });

    const resultText = response.text || "{}";
    const cleanedText = resultText.trim().replace(/^```json\s*/i, '').replace(/```$/, '').trim();
    
    let updatedSection;
    try {
      updatedSection = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error("Failed to parse Gemini output as JSON:", cleanedText);
      return res.status(500).json({ 
        error: "Failed to parse AI response. Try re-running or refining your command.", 
        rawText: resultText 
      });
    }

    // Ensure ID and Type are preserved
    updatedSection.id = section.id;
    updatedSection.type = section.type;
    if (!updatedSection.content) updatedSection.content = section.content;
    if (!updatedSection.styles) updatedSection.styles = section.styles || {};

    return res.json({ updatedSection });

  } catch (error: any) {
    console.error("Error in AI optimization endpoint:", error);
    return res.status(500).json({ error: error.message || "An error occurred with the Gemini AI service." });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
