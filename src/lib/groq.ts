
import { ChatGroq } from "@langchain/groq";
 
if (!process.env.GROQ_API_KEY) {
  console.warn("Missing GROQ_API_KEY environment variable. AI features will not work.");
}
 
// Model can be changed with GROQ_MODEL, without editing code
export const groqChat = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY || "dummy_key_for_build",
  model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
  temperature: 0.2,
});