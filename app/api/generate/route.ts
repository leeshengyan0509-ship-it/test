import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const runtime = "nodejs";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { resume, jobDesc, tone, preview } = await req.json();

    if (!resume || !jobDesc) {
      return NextResponse.json(
        { error: "Resume and job description are required" },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key not configured. Add OPENAI_API_KEY to .env.local" },
        { status: 500 }
      );
    }

    const wordLimit = preview ? 120 : 350;
    const previewNote = preview
      ? "\n\nThis is a SHORT preview (max ~120 words). Stop after a brief intro paragraph."
      : "";

    const prompt = `You are an expert career coach. Write a ${tone} cover letter tailored to the job below using the candidate's resume.

Rules:
- ${wordLimit} words maximum
- Match keywords from the job description
- Open with a strong hook, not "I am writing to apply..."
- One concrete achievement with metrics if possible
- End with a confident call to action
- Plain text, no markdown, ATS-friendly${previewNote}

=== RESUME ===
${resume}

=== JOB DESCRIPTION ===
${jobDesc}

=== COVER LETTER ===`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: preview ? 250 : 700,
    });

    const letter = completion.choices[0]?.message?.content?.trim() || "";

    return NextResponse.json({ letter });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("Generate error:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
