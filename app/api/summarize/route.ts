import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { title, content } = await req.json();
    if (typeof content !== "string" || content.trim().length < 80) {
      return NextResponse.json({ error: "Please provide at least 80 characters of article text." }, { status: 400 });
    }
    if (content.length > 30000) {
      return NextResponse.json({ error: "Article text is too long. Please submit a shorter excerpt." }, { status: 400 });
    }
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "AI is not connected yet. Add OPENAI_API_KEY to .env.local and restart the server." }, { status: 503 });
    }
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,
      messages: [
        { role: "system", content: "You are TechPulse's technology news explainer. Summarize only the supplied text. Do not invent facts. Return: Overview, Key points, Why it matters. If the text does not support a claim, say so." },
        { role: "user", content: `Headline: ${String(title || "Untitled")}\n\nArticle:\n${content}` }
      ]
    });
    return NextResponse.json({ summary: response.choices[0]?.message?.content || "No summary was generated." });
  } catch {
    return NextResponse.json({ error: "The request could not be processed. Check the server logs and try again." }, { status: 500 });
  }
}