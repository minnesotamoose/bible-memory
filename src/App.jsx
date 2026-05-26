import { useState } from 'react';
import { useVerses } from './hooks/useVerses';
import { StudyMode } from './components/StudyMode';
import { ManageVerses } from './components/ManageVerses';

export default function App() {
  const [view, setView] = useState('study');
  const { verses, addVerse, updateVerse, deleteVerse } = useVerses();

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <header className="px-6 pt-14 pb-2">
        <h1 className="text-2xl font-bold text-gray-900">Scripture Memory</h1>
        <p className="text-sm text-gray-400">Hide God's word in your heart</p>
      </header>

      {/* Tab bar */}
      <div className="flex gap-1 mx-6 mt-4 mb-2 bg-gray-100 rounded-xl p-1">
        <button
          onClick={() => setView('study')}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
            view === 'study'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500'
          }`}
        >
          Study
        </button>
        <button
          onClick={() => setView('manage')}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
            view === 'manage'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500'
          }`}
        >
          My Verses
        </button>
      </div>

      {/* Main content */}
      <main className="flex flex-col flex-1 overflow-y-auto pb-8">
        {view === 'study' ? (
          <StudyMode verses={verses} onManage={() => setView('manage')} />
        ) : (
          <ManageVerses
            verses={verses}
            onAdd={addVerse}
            onUpdate={updateVerse}
            onDelete={deleteVerse}
            onBack={() => setView('study')}
          />
        )}
      </main>
    </div>
  );
}
