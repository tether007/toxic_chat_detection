import { useState } from 'react';

const LANGUAGES = [
  'Auto-Detect',
  'Hindi',
  'Tamil',
  'Telugu',
  'Kannada',
  'Bengali',
  'Marathi',
  'Hinglish (Code-mixed)',
];

export default function InputPanel({ onAnalyze, isLoading }) {
  const [text, setText] = useState('');
  const [language, setLanguage] = useState(LANGUAGES[0]);

  const handleAnalyze = () => {
    if (!text.trim()) return;
    onAnalyze(text, language);
  };

  return (
    <div className="bg-white rounded-lg shadow-[0_2px_10px_-3px_rgba(0,0,0,0.1)] p-6 mb-6">
      <div className="mb-4">
        <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
          Comment to analyze
        </label>
        <textarea
          id="comment"
          className="w-full min-h-[120px] p-3 border border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-y transition-all duration-150"
          placeholder="Paste or type a comment here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="w-full sm:w-auto">
          <label htmlFor="language" className="sr-only">Select Language</label>
          <select
            id="language"
            className="w-full sm:w-auto px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-150"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={isLoading || !text.trim()}
          className="w-full sm:w-auto px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium rounded-lg transition-all duration-150 shadow-sm"
        >
          {isLoading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>
    </div>
  );
}
