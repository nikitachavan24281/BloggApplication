import { generateGeminiResponse } from "../configs/gemini.js";

export const generateBlog = async (req, res) => {
  try {
    const { title, category, prompt } = req.body;

    if (!title || !category) {
      return res.status(400).json({
        success: false,
        message: "Title and Category are required",
      });
    }

    const finalprompt = `
You are an expert SEO blog writer.

Write a detailed, engaging, and professional blog.

Title: ${title}

Category: ${category}

Additional Instructions:
${prompt || "Write a complete professional blog."}

Return ONLY the HTML that belongs inside the blog editor.

Requirements:

- Return ONLY clean HTML.
- Do NOT return markdown.
- Do NOT return \`\`\`html.
- Do NOT return <!DOCTYPE html>.
- Do NOT return <html>, <head>, <body>, or <style>.
- Start directly with an <h1>.
- Use only these HTML tags:
  <h1>
  <h2>
  <h3>
  <p>
  <ul>
  <li>
  <strong>
  <em>
  <blockquote>

Generate:
1. Blog Title
2. Introduction
3. Main Content
4.Bullet Points where appropriate
5. Conclusion

  Write at least 100-200 words.

The output should be clean HTML only.
`;

    const content = await generateGeminiResponse(finalprompt);

    res.json({
      success: true,
      content,
    });

  } catch (error) {
    console.log(error.response?.data || error.message);

    res.status(500).json({
      success: false,
      message: error.response?.data || error.message,
    });
  }
};

export const improveContent = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.json({
        success: false,
        message: "Content is required",
      });
    }

    const prompt = `
You are an expert content editor.

Improve the following blog.

Rules:
- Make it professional.
- Improve readability.
- Improve vocabulary.
- Keep the same meaning.
- Do NOT add markdown.
- Return ONLY clean HTML.

Blog:

${content}
`;

    const improved = await generateGeminiResponse(prompt);

    res.json({
      success: true,
      content: improved,
    });

  } catch (error) {
   console.log(error.response?.data || error);

    res.status(500).json({
      success: false,
    message: error.response?.data?.error?.message || error.message,
    });
  }
};

export const checkGrammar = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.json({
        success: false,
        message: "Content is required",
      });
    }

    const prompt = `
You are an English grammar expert.

Correct only:
- Grammar
- Spelling
- Punctuation
- Sentence structure

Rules:
- Do NOT change the meaning.
- Do NOT rewrite the article.
- Keep the same HTML tags.
- Return ONLY clean HTML.
- Do NOT return markdown.
- Do NOT return \`\`\`.

Blog:

${content}
`;

    const corrected = await generateGeminiResponse(prompt);

    res.json({
      success: true,
      content: corrected,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};