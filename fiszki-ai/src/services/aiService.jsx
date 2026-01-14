import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export const generateFlashcards = async (topic, material, count) => {
  // ZMIANA: Używamy wersji z Twojego polecenia CURL: "gemini-2.0-flash"
  // Jeśli to nadal nie zadziała, zmień na bezpieczne "gemini-pro"
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
    You are a helpful tutor. Create ${count} flashcards about "${topic}. They have to contain random but personal and connected with topic questions".
    Context material: "${material}".
    
    CRITICAL: Respond ONLY with a valid JSON array. Do not wrap it in markdown code blocks like \`\`\`json. 
    Just raw JSON.
    
    Structure:
    [
      {
        "id": "1",
        "question": "Question text?",
        "answer": "Answer text",
        "explanation": "Brief explanation",
        "source": "Book or URL reference"
      }
    ]
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    // Czyszczenie formatowania Markdown, które AI lubi dodawać
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return JSON.parse(text);
  } catch (error) {
    console.error("AI Error:", error);
    throw new Error(`Błąd AI: ${error.message}`);
  }
};