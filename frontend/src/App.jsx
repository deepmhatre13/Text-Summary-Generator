import React, { useState } from 'react';
import { FileText, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

function App() {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      setError('Please enter some text to summarize.');
      return;
    }

    setLoading(true);
    setError('');
    setSummary(null);

    try {
      const response = await fetch(`${API_BASE_URL}/summarize/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setSummary(data.summary_text);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Text Summarizer
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white shadow-lg rounded-xl p-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here..."
            rows={10}
            className="w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-emerald-500"
          />

          {error && (
            <div className="flex items-center bg-red-100 text-red-700 p-3 rounded-lg">
              <AlertCircle className="w-5 h-5 mr-2" />
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition disabled:opacity-50"
          >
            {loading ? (
              <div className="flex justify-center items-center">
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                Summarizing...
              </div>
            ) : (
              <div className="flex justify-center items-center">
                <FileText className="w-5 h-5 mr-2" />
                Summarize Text
              </div>
            )}
          </button>
        </form>

        {summary && (
          <div className="mt-8 bg-emerald-50 p-6 rounded-xl shadow">
            <div className="flex items-center text-emerald-800 mb-4">
              <CheckCircle className="w-5 h-5 mr-2" />
              <h2 className="text-lg font-semibold">Summary:</h2>
            </div>
            <p className="text-gray-800">{summary}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
