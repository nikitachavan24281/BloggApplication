import axios from "axios";

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent"

export const generateGeminiResponse = async (prompt) => {
  const response = await axios.post(
    `${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`,
    {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    }
  );
  console.log("========== GEMINI RESPONSE ==========");
  console.log(JSON.stringify(response.data, null, 2));
  console.log("====================================");

  return response.data.candidates[0].content.parts[0].text;
};