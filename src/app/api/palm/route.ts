export const runtime = "nodejs";

import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const topics = body.topics || "";
    const days = Number(body.days || 1);

    const prompt = `
Create a ${days}-day study plan for the following topics:
${topics}

Return ONLY valid JSON in this exact format:
[
  {
    "day": "Day 1",
    "topics": ["Topic A", "Topic B"],
    "subtopics": ["Subtopic 1", "Subtopic 2"],
    "hours": 2
  }
]
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
    });

    const text = completion.choices[0].message.content || "[]";

    // 🔒 Safety: extract JSON only
    const jsonStart = text.indexOf("[");
    const jsonEnd = text.lastIndexOf("]") + 1;
    const cleanJson = text.slice(jsonStart, jsonEnd);

    const parsed = JSON.parse(cleanJson);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("AI error:", error);
    return NextResponse.json(
      { error: "Failed to generate study plan" },
      { status: 500 }
    );
  }
}
