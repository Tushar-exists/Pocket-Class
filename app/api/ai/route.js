import { NextResponse } from "next/server";

const MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";
const MAX_CHARS = 20000;

const PROMPTS = {
  refine: (note) =>
    `You are a world-class editor. Refine the following note to improve its clarity, style, and grammar, while preserving the core meaning. Do not add any new information. ORIGINAL NOTE: ${note} REFINED NOTE:`,
  generateTitle: (note) =>
    `Based on the following note, generate a single, short, and compelling title. Do not add any extra text or quotation marks. NOTE: ${note} TITLE:`,
};

const fail = (status, error) => NextResponse.json({ error }, { status });

// Only signed-in users may spend the API quota.
async function isSignedIn(request) {
  const idToken = request.headers.get("authorization")?.replace(/^Bearer /, "");
  if (!idToken) return false;
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${process.env.NEXT_PUBLIC_FIREBASE_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
    }
  );
  return res.ok;
}

export async function POST(request) {
  if (!process.env.GOOGLE_API_KEY) return fail(503, "AI features are not configured.");

  const { task, content } = await request.json().catch(() => ({}));
  if (!Object.hasOwn(PROMPTS, task ?? "")) return fail(400, "Unknown task.");
  if (typeof content !== "string" || !content.trim()) return fail(400, "The note is empty.");
  if (content.length > MAX_CHARS) return fail(413, "The note is too long.");

  try {
    if (!(await isSignedIn(request))) return fail(401, "Please log in again.");

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GOOGLE_API_KEY },
        body: JSON.stringify({ contents: [{ parts: [{ text: PROMPTS[task](content) }] }] }),
      }
    );
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!res.ok || !text) {
      console.error("Gemini request failed:", res.status, data.error?.message);
      return fail(502, "The AI service did not answer. Please try again.");
    }
    return NextResponse.json({ text });
  } catch (err) {
    console.error("AI route failed:", err);
    return fail(502, "The AI service did not answer. Please try again.");
  }
}
