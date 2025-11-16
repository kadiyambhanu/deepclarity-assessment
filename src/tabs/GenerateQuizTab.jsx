import React, { useState } from 'react';
import { generateQuiz } from '../services/api';
import QuizDisplay from '../components/QuizDisplay';

const GenerateQuizTab = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [quizData, setQuizData] = useState(null);

  // Normalize user input so it can handle things like:
  // - "@https://en.wikipedia.org/wiki/Alan_Turing)"
  // - "[Alan Turing](https://en.wikipedia.org/wiki/Alan_Turing)"
  const normalizeUrlInput = (raw) => {
    if (!raw) return '';

    const trimmed = raw.trim();

    // Try to extract a bare Wikipedia URL even if wrapped in extra characters / Markdown
    const match = trimmed.match(/https:\/\/en\.wikipedia\.org\/wiki\/[^\s\]\)]+/);
    if (match) {
      return match[0];
    }

    return trimmed;
  };

  const validateUrl = (urlString) => {
    const normalized = normalizeUrlInput(urlString);
    if (!normalized) return false;

    try {
      const urlObj = new URL(normalized);
      return urlObj.hostname === 'en.wikipedia.org' && urlObj.pathname.startsWith('/wiki/');
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!url.trim()) {
      setError('Please enter a Wikipedia URL');
      return;
    }

    if (!validateUrl(url.trim())) {
      setError('Please enter a valid Wikipedia URL (e.g., https://en.wikipedia.org/wiki/Alan_Turing)');
      return;
    }

    setLoading(true);
    setError(null);
    setQuizData(null);

    try {
      // Always send a clean, normalized URL to the backend
      const normalizedUrl = normalizeUrlInput(url.trim());
      const response = await generateQuiz(normalizedUrl);
      setQuizData(response);
      setUrl(''); // Clear input after successful generation
    } catch (err) {
      setError(err.message || 'Failed to generate quiz. Please try again.');
      console.error('Error generating quiz:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Generate Quiz</h1>
        <p className="text-gray-600">
          Enter a Wikipedia article URL and we'll generate a quiz for you using AI.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex gap-4">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://en.wikipedia.org/wiki/Alan_Turing"
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-lg"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-lg"
          >
            {loading ? 'Generating...' : 'Generate Quiz'}
          </button>
        </div>
      </form>

      {error && (
        <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded">
          <p className="font-semibold">Error:</p>
          <p>{error}</p>
        </div>
      )}

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Scraping Wikipedia article and generating quiz...</p>
          <p className="mt-2 text-sm text-gray-500">This may take 30-60 seconds</p>
        </div>
      )}

      {quizData && !loading && (
        <div className="mt-8">
          <QuizDisplay quizData={quizData} />
        </div>
      )}
    </div>
  );
};

export default GenerateQuizTab;
