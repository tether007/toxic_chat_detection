export default function ResultCard({ result }) {
  if (!result) return null;

  const isToxic = result.verdict?.toLowerCase() === 'toxic';
  const colorClass = isToxic ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200';
  const badgeClass = isToxic ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800';

  return (
    <div className={`rounded-lg border p-6 mb-6 transition-all duration-150 ${colorClass}`}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-gray-900 m-0">Verdict</h2>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${badgeClass}`}>
            {result.verdict}
          </span>
        </div>
        <div className="flex gap-4 text-sm">
          <div className="flex flex-col items-end">
            <span className="text-gray-500">Confidence</span>
            <span className="font-medium text-gray-900">{result.confidence}%</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-gray-500">Language</span>
            <span className="font-medium text-gray-900 capitalize">{result.detected_language}</span>
          </div>
          {isToxic && result.category && result.category !== 'clean' && (
            <div className="flex flex-col items-end">
              <span className="text-gray-500">Category</span>
              <span className="font-medium text-gray-900 capitalize">{result.category.replace('_', ' ')}</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="bg-white/60 rounded-lg p-4 text-gray-800 text-sm border border-white/40">
        <span className="font-medium text-gray-600 block mb-1">Reasoning</span>
        {result.reason}
      </div>
    </div>
  );
}
