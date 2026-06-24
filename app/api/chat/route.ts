import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { textToSubmit, systemInstruction } = await req.json();
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'API key is missing' }, { status: 500 });
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: textToSubmit }] }],
        systemInstruction: { parts: [{ text: systemInstruction }] }
      })
    });
    
    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";
    const cleanedText = rawText.replace(/\*/g, '').trim();

    return NextResponse.json({ text: cleanedText });
  } catch (error) {
    return NextResponse.json({ error: 'AI request failed' }, { status: 500 });
  }
}