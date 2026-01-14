// gemini.js (Node.js environment)

import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";
import fs from "fs";
import mime from "mime-types";
 // Load env variables from .env

const apiKey = import.meta.env.VITE_GOOGLE_AI_API_KEY; // Use .env file for API key
const genAI = new GoogleGenerativeAI(apiKey);

// Initialize model
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

// Configuration for responses
const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 8192,
  responseModalities: [],
  responseMimeType: "application/json",
};

// Start a chat session with history and config
export const AIchatSession = model.startChat({
  generationConfig,
  history: [], // You can store and pass history of messages here
});

    
  