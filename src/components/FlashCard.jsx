import { useState } from 'react';

export function FlashCard({ verse, onKnow, onLearn }) {
  const [revealed, setRevealed] = useState(false);

  function handleKnow() {
    setRevealed(false);
    onKnow();
  }

  function handleLearn() {
    setRevealed(false);
    onLearn();
  }

  return (
    <div className="w-full bg-white rounded-2xl shadow-md overflow-hidden">
      {/* Front: reference */}
      <div className="flex flex-col items-center justify-center px-8 py-12 min-h-48">
        <p className="text-xs font-semibold tracking-widest uppercase text-indigo-400 mb-3">
          Reference
        </p>
        <h2 className="text-4xl font-bold text-gray-900 text-center">{verse.reference}</h2>
        <p className="text-sm text-gray-400 mt-2">{verse.translation}</p>
      </div>

      {/* Divider / reveal */}
      {!revealed ? (
        <div className="px-6 pb-6">
          <button
            onClick={() => setRevealed(true)}
            className="w-full py-4 rounded-xl bg-indigo-600 text-white font-semibold text-base active:bg-indigo-800 transition-colors"
          >
            Reveal Verse
          </button>
        </div>
      ) : (
        <>
          <div className="px-8 pb-6 border-t border-gray-100 pt-6">
            <p className="text-gray-700 text-lg leading-relaxed text-center italic">
              "{verse.text}"
            </p>
          </div>
          <div className="flex gap-3 px-6 pb-6">
            <button
              onClick={handleLearn}
              className="flex-1 py-4 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold active:bg-gray-100 transition-colors"
            >
              Still Learning
            </button>
            <button
              onClick={handleKnow}
              className="flex-1 py-4 rounded-xl bg-green-500 text-white font-semibold active:bg-green-700 transition-colors"
            >
              Got It ✓
            </button>
          </div>
        </>
      )}
    </div>
  );
}
