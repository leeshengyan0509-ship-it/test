import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

// Using Google Gemini API (free tier: 15 req/min, 1500 req/day)
// Get key at: https://aistudio.google.com/app/apikey
const GEMINI_MODEL = "gemini-1.5-flash-latest";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

export async function POST(req: NextRequest) {
  try {
    const { resume, jobDesc, tone, preview } = await req.json();

    if (!resume || !jobDesc) {
      return NextResponse.json(
        { error: "Resume and job description are required" },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        {
          error:
            "Gemini API key not configured. Add GEMINI_API_KEY to .env.local. Get a free key at https://aistudio.google.com/app/apikey",
        },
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

    const res = await fetch(`${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: preview ? 250 : 700,
        },
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Gemini error:", errText);
      return NextResponse.json(
        { error: `Gemini API error: ${res.status}` },
        { status: 500 }
      );
    }

    const data = await res.json();
    const letter =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";

    if (!letter) {
      return NextResponse.json(
        { error: "Empty response from Gemini" },
        { status: 500 }
      );
    }

    return NextResponse.json({ letter });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("Generate error:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
