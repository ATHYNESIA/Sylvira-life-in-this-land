import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const identificationSchema = {
  type: Type.OBJECT,
  properties: {
    isPlantOrAnimal: {
      type: Type.BOOLEAN,
      description:
        "True if the photo clearly depicts a plant, tree, flower, fungus, bird, mammal, reptile, amphibian, insect, marine creature, or other wildlife. False if it shows only objects, buildings, food dishes, people, or an unidentifiable blur.",
    },
    notOrganismMessage: {
      type: Type.STRING,
      description:
        "If isPlantOrAnimal is false, a warm, friendly 1-2 sentence explanation of what appears in the photo and a helpful suggestion to upload a clear photo of a plant or animal.",
    },
    commonName: {
      type: Type.STRING,
      description:
        "The everyday English common name of the plant or animal (e.g., 'Philippine Eagle', 'Sampaguita', 'Philippine Tarsier').",
    },
    localNames: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        "Up to 4 well-known Filipino, Tagalog, Cebuano, Ilocano, or other regional Philippine names if applicable (e.g., ['Haribon', 'Agila ng Pilipinas']). Empty array if none apply.",
    },
    scientificName: {
      type: Type.STRING,
      description: "The Latin binomial scientific name (e.g., 'Pithecophaga jefferyi').",
    },
    category: {
      type: Type.STRING,
      description:
        "A simple everyday category such as 'Bird', 'Flowering Plant', 'Tree', 'Orchid', 'Mammal', 'Reptile', 'Insect & Butterfly', 'Marine Life', 'Fern & Moss', or 'Wildlife'.",
    },
    matchClarity: {
      type: Type.STRING,
      description:
        "Plain-language clarity of the visual match: 'Clear match', 'Likely match', or 'Closest visual match'.",
    },
    philippinePresence: {
      type: Type.STRING,
      description:
        "Must be exactly one of: 'Endemic to the Philippines', 'Native to the Philippines', 'Cultivated or Introduced in the Philippines', or 'Not native to the Philippines'.",
    },
    philippinePresenceNote: {
      type: Type.STRING,
      description:
        "One plain, easy-to-read sentence explaining how this species relates to the Philippines (for example, whether it only lives in the Philippines, grows across Southeast Asia, or is commonly grown in Philippine gardens).",
    },
    conservationStatus: {
      type: Type.STRING,
      description:
        "Simple conservation label such as 'Common & Thriving', 'Near Threatened', 'Vulnerable', 'Endangered', 'Critically Endangered', or 'Not Evaluated'.",
    },
    conservationPlainNote: {
      type: Type.STRING,
      description:
        "One plain-language sentence explaining what its conservation status means in everyday terms.",
    },
    whereInPhilippines: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        "2 to 4 places, islands, forests, or everyday settings in the Philippines where it can be found or seen.",
    },
    howToRecognize: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        "3 to 4 simple visual clues written in plain, jargon-free English so a beginner can spot them in the photo or outdoors.",
    },
    shortStory: {
      type: Type.STRING,
      description:
        "2 to 3 warm, engaging sentences explaining why this plant or animal matters in Philippine nature, ecosystems, or everyday life.",
    },
    stewardshipTips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        "2 to 3 respectful, practical tips for observing, protecting, or caring for this species.",
    },
    didYouKnow: {
      type: Type.STRING,
      description:
        "One memorable, friendly fact that students, families, or curious readers would enjoy.",
    },
  },
  required: [
    "isPlantOrAnimal",
    "commonName",
    "localNames",
    "scientificName",
    "category",
    "matchClarity",
    "philippinePresence",
    "philippinePresenceNote",
    "conservationStatus",
    "conservationPlainNote",
    "whereInPhilippines",
    "howToRecognize",
    "shortStory",
    "stewardshipTips",
    "didYouKnow",
  ],
};

async function createApp() {
  const app = express();
  app.use(express.json({ limit: "15mb" }));

  app.post("/api/identify", async (req: Request, res: Response) => {
    try {
      const body = req.body as { imageBase64?: unknown; mimeType?: unknown; language?: unknown };
      const imageBase64 = typeof body.imageBase64 === "string" ? body.imageBase64.trim() : "";
      const mimeType = typeof body.mimeType === "string" ? body.mimeType.trim() : "image/jpeg";
      const language =
        body.language === "fil" || body.language === "ceb" || body.language === "en"
          ? body.language
          : "en";

      if (!imageBase64) {
        res.status(400).json({ error: "Please select an image file to identify." });
        return;
      }

      if (!mimeType.startsWith("image/")) {
        res.status(400).json({ error: "Only image files (JPG, PNG, WebP) can be analyzed." });
        return;
      }

      const ai = getGeminiClient();

      const languageInstruction =
        language === "fil"
          ? "Write all descriptive text fields (commonName, category, matchClarity, philippinePresenceNote, conservationStatus, conservationPlainNote, whereInPhilippines, howToRecognize, shortStory, stewardshipTips, didYouKnow, and notOrganismMessage) in warm, natural, everyday Filipino (Tagalog) that anyone can easily understand. Keep philippinePresence strictly as one of the four required English enum strings ('Endemic to the Philippines', 'Native to the Philippines', 'Cultivated or Introduced in the Philippines', or 'Not native to the Philippines')."
          : language === "ceb"
            ? "Write all descriptive text fields (commonName, category, matchClarity, philippinePresenceNote, conservationStatus, conservationPlainNote, whereInPhilippines, howToRecognize, shortStory, stewardshipTips, didYouKnow, and notOrganismMessage) in warm, natural, everyday Cebuano (Bisaya) that anyone can easily understand. Keep philippinePresence strictly as one of the four required English enum strings ('Endemic to the Philippines', 'Native to the Philippines', 'Cultivated or Introduced in the Philippines', or 'Not native to the Philippines')."
            : "Write all descriptive text fields in clear, warm, everyday English free of intimidating scientific jargon.";

      const promptText = [
        "You are a warm, knowledgeable Philippine naturalist and educator helping everyday visitors learn about plants and animals in the Philippines.",
        "Look closely at the uploaded photo and identify the plant, tree, flower, bird, mammal, insect, reptile, marine animal, or fungus.",
        "Keep every explanation friendly, clear, and free of intimidating scientific jargon so anyone—regardless of age or botanical background—can understand and enjoy it.",
        "Always note accurate Philippine local names (Tagalog, Cebuano, Ilocano, etc.) when well known, whether it is endemic or native to the Philippines, or whether it is an introduced/garden species.",
        "If the photo does not show a plant, fungus, or animal (for example, a cup, a car, or an empty wall), set isPlantOrAnimal to false and provide a warm, helpful notOrganismMessage.",
        languageInstruction,
      ].join(" ");

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: imageBase64,
              },
            },
            {
              text: promptText,
            },
          ],
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: identificationSchema,
        },
      });

      const rawText = (response.text ?? "").trim();
      if (!rawText) {
        res.status(502).json({
          error: "We could not read a response for this photo. Please try again with a clearer image.",
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({ result: parsed });
    } catch (error) {
      console.error("Error identifying species:", error);
      const message = error instanceof Error ? error.message : "Something went wrong while analyzing the image.";
      if (message.includes("GEMINI_API_KEY")) {
        res.status(500).json({
          error: "The identification service is missing its server API key configuration.",
        });
        return;
      }
      res.status(500).json({
        error: "Unable to analyze this image right now. Please try another photo or try again in a moment.",
      });
    }
  });

  if (process.env.NODE_ENV === "production") {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*splat}", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Sylvira server listening on http://0.0.0.0:${PORT}`);
  });
}

createApp();
