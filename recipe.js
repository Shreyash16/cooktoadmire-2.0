import fetch from "node-fetch";

export async function handler(event) {
  try {
    const { ingredients, style, servings } = JSON.parse(event.body);

    const prompt = `
You are a chef for CookToAdmire 2.0.
Create one recipe using: ${ingredients}.
Style: ${style}. Servings: ${servings}.
Format:
# Recipe Title
Ingredients:
- list items
Instructions:
1) step
2) step
Tips:
- tip1
    `;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7
      })
    });

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || "No recipe generated";

    return {
      statusCode: 200,
      body: JSON.stringify({ text })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
}
