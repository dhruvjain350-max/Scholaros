import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { question, subject, language } = await request.json();

    if (typeof question !== "string" || !question.trim()) {
      return NextResponse.json({ error: "Please enter a question." }, { status: 400 });
    }

    // Free local AI: install Ollama and pull a model (see README).
    // The model runs on your computer; no paid AI API key is required.
    const ollamaUrl = process.env.OLLAMA_URL || "http://127.0.0.1:11434";
    const model = process.env.OLLAMA_MODEL || "qwen2.5:3b";

    const prompt = `You are ScholarOS AI, a patient academic tutor for school and college students.
Answer in ${language || "English"}. Subject: ${subject || "General"}.
Explain clearly in simple language, show steps for calculations, mention assumptions,
and finish with one short takeaway. If the question is unclear, ask a clarifying question.
Student's question: ${question}`;

    const response = await fetch(`${ollamaUrl}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, prompt, stream: false }),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json({
        error: "ScholarOS AI is not connected. Start Ollama and download the model using the setup steps in README.md."
      }, { status: 503 });
    }

    const data = await response.json();
    return NextResponse.json({ answer: data.response || "I couldn't generate an answer. Please try again." });
  } catch {
    return NextResponse.json({
      error: "Could not reach the local AI model. Check that Ollama is running."
    }, { status: 503 });
  }
}
