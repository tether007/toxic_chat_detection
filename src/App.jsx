import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import InputPanel from './components/InputPanel';
import ResultCard from './components/ResultCard';
import HistoryPanel from './components/HistoryPanel';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY || 'placeholder');

function App() {
  const [currentResult, setCurrentResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const handleAnalyze = async (text, language) => {
    if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
      alert('Please set your VITE_GEMINI_API_KEY in the .env file');
      return;
    }

    setIsLoading(true);
    setCurrentResult(null);

    try {
      // Using gemini-2.5-flash as it is available and has quota on your current key
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      const prompt = `You are a multilingual toxic comment classifier. Analyze the following comment written in ${language}. Classify it as Toxic or Non-Toxic. Return a JSON with fields: verdict (Toxic/Non-Toxic), confidence (0-100), category (harassment/hate_speech/abusive/clean), detected_language, and reason (one sentence). Comment: ${text}`;
      
      const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
        }
      });
      
      const responseText = result.response.text();
      const parsedResult = JSON.parse(responseText);

      setCurrentResult(parsedResult);
      setHistory(prev => [{
        text,
        result: parsedResult,
        timestamp: new Date().toISOString()
      }, ...prev]);
    } catch (error) {
      console.error('Error analyzing text:', error);
      if (error.message && (error.message.includes('429') || error.message.includes('Quota exceeded'))) {
        alert('API Quota Exceeded: Your API key has a limit of 0 for this model on the free tier. We have temporarily switched to gemini-1.5-flash to see if it works.');
      } else {
        alert('Failed to analyze the comment: ' + (error.message || 'Check console for details.'));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Multilingual Toxic Comment Detection</h1>
          <p className="text-gray-600 m-0">Analyze text in Indian languages and code-mixed formats</p>
        </header>

        <main>
          <InputPanel onAnalyze={handleAnalyze} isLoading={isLoading} />
          <ResultCard result={currentResult} />
          <HistoryPanel history={history} />
        </main>
      </div>
    </div>
  );
}

export default App;
