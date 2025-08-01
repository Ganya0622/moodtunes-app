import { useState } from 'react';
import { askGemini } from '../api/geminiApi';

export default function GeminiChat() {
  const [input, setInput] = useState('');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    setLoading(true);
    setReply('');
    try {
      const res = await askGemini(`Act like a music recommendation expert. ${input}`);
      setReply(res);
    } catch (error) {
      setReply('❌ Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto flex flex-col gap-4">
      <textarea
        className="border p-2 rounded"
        rows={3}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Describe how you feel..."
      />
      <button onClick={handleAsk} className="bg-indigo-600 text-white px-4 py-2 rounded">
        Ask AI
      </button>
      {loading && <p>Loading...</p>}
      {reply && <div className="bg-gray-100 p-3 rounded">{reply}</div>}
    </div>
  );
}
