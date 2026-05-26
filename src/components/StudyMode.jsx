import { useState } from 'react';
import { FlashCard } from './FlashCard';

export function StudyMode({ verses, onManage }) {
  const [index, setIndex] = useState(0);
  const [known, setKnown] = useState(new Set());
  const [learning, setLearning] = useState(new Set());
  const [done, setDone] = useState(false);

  if (verses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 p-8 text-center">
        <p className="text-5xl mb-4">📖</p>
        <p className="text-gray-500 mb-6">No verses yet. Add some to get started!</p>
        <button
          onClick={onManage}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold"
        >
          Add Verses
        </button>
      </div>
    );
  }

  function handleKnow() {
    setKnown(prev => new Set(prev).add(verses[index].id));
    advance();
  }

  function handleLearn() {
    setLearning(prev => new Set(prev).add(verses[index].id));
    advance();
  }

  function advance() {
    if (index < verses.length - 1) {
      setIndex(i => i + 1);
    } else {
      setDone(true);
    }
  }

  function restart() {
    setIndex(0);
    setKnown(new Set());
    setLearning(new Set());
    setDone(false);
  }

  if (done) {
    const pct = Math.round((known.size / verses.length) * 100);
    return (
      <div className="flex flex-col items-center justify-center flex-1 p-8 text-center">
        <p className="text-6xl mb-4">{pct >= 80 ? '🎉' : '💪'}</p>
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Session Complete!</h2>
        <p className="text-gray-500 mb-1">{known.size} of {verses.length} known</p>
        <div className="w-full max-w-xs bg-gray-100 rounded-full h-3 mb-8">
          <div
            className="bg-green-500 h-3 rounded-full transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="w-full max-w-xs space-y-3">
          <button
            onClick={restart}
            className="w-full py-4 bg-indigo-600 text-white rounded-xl font-semibold"
          >
            Study Again
          </button>
          <button
            onClick={onManage}
            className="w-full py-4 border-2 border-gray-200 text-gray-600 rounded-xl font-semibold"
          >
            Manage Verses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 p-4">
      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-400 mb-1">
          <span>{index + 1} of {verses.length}</span>
          <span className="text-green-500 font-medium">{known.size} known</span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-400 rounded-full transition-all duration-300"
            style={{ width: `${((index + 1) / verses.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Card */}
      <FlashCard verse={verses[index]} onKnow={handleKnow} onLearn={handleLearn} />

      {/* Skip navigation */}
      <div className="flex justify-between mt-4">
        <button
          onClick={() => setIndex(i => Math.max(0, i - 1))}
          disabled={index === 0}
          className="px-4 py-2 text-sm text-gray-400 disabled:opacity-30"
        >
          ← Prev
        </button>
        <button
          onClick={() => setIndex(i => Math.min(verses.length - 1, i + 1))}
          disabled={index === verses.length - 1}
          className="px-4 py-2 text-sm text-gray-400 disabled:opacity-30"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
