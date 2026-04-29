export default function HistoryPanel({ history }) {
  if (!history || history.length === 0) return null;

  return (
    <div className="bg-white rounded-lg shadow-[0_2px_10px_-3px_rgba(0,0,0,0.1)] p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4 pb-2 border-b border-gray-100 m-0">
        Session History
      </h2>
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
        {history.map((item, index) => {
          const isToxic = item.result?.verdict?.toLowerCase() === 'toxic';
          return (
            <div key={index} className="flex flex-col sm:flex-row gap-3 items-start border-b border-gray-50 pb-4 last:border-0 last:pb-0">
              <span className={`shrink-0 px-2.5 py-1 rounded text-xs font-medium ${isToxic ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                {item.result?.verdict}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800 truncate m-0" title={item.text}>
                  "{item.text}"
                </p>
                <div className="flex gap-2 mt-1 text-xs text-gray-500">
                  <span>{new Date(item.timestamp).toLocaleTimeString()}</span>
                  <span>&middot;</span>
                  <span className="capitalize">{item.result?.detected_language}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
