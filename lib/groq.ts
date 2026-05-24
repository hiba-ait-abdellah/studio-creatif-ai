import Groq from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY;

// Only instantiate if API key is provided, otherwise we'll run in mock fallback mode
export const groq = apiKey && apiKey !== "your_groq_api_key_here"
  ? new Groq({ apiKey })
  : null;
