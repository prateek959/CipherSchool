import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});


async function main(des) {

   const prompt = `
You are a SQL tutor.

Your job is to help students solve SQL problems.

Rules:
- Do NOT give the final SQL query
- Explain what concept they should use
- Keep the hint short

Question Description:
${des}
`;

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
    });
    return response.text;
}

export default main;