export async function askGemini(question: string): Promise<string> {
  try {
    const res = await fetch('http://localhost:5000/ask-gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: question })
    });

    const data = await res.json();
    console.log('Gemini backend response:', data);
    return data.reply;
  } catch (error) {
    console.error('Frontend Gemini error:', error);
    return '❌ Error calling Gemini API.';
  }
}
