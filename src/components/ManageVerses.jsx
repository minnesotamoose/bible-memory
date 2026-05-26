import { useState } from 'react';

const EMPTY_FORM = { reference: '', text: '', translation: 'NIV' };

export function ManageVerses({ verses, onAdd, onUpdate, onDelete, onBack }) {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.reference.trim() || !form.text.trim()) return;
    if (editId) {
      onUpdate(editId, { ...form });
      setEditId(null);
    } else {
      onAdd(form.reference.trim(), form.text.trim(), form.translation.trim() || 'NIV');
    }
    setForm(EMPTY_FORM);
    setShowForm(false);
  }

  function startEdit(verse) {
    setForm({ reference: verse.reference, text: verse.text, translation: verse.translation });
    setEditId(verse.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelForm() {
    setForm(EMPTY_FORM);
    setEditId(null);
    setShowForm(false);
  }

  return (
    <div className="flex flex-col flex-1 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={onBack} className="text-indigo-600 font-medium py-1">
          ← Back
        </button>
        <h2 className="text-base font-bold text-gray-900">
          My Verses ({verses.length})
        </h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="text-indigo-600 font-medium py-1"
          >
            + Add
          </button>
        )}
        {showForm && (
          <button onClick={cancelForm} className="text-gray-400 font-medium py-1">
            Cancel
          </button>
        )}
      </div>

      {/* Add / Edit form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-4 mb-4 space-y-3">
          <h3 className="font-semibold text-gray-900">
            {editId ? 'Edit Verse' : 'Add New Verse'}
          </h3>
          <input
            value={form.reference}
            onChange={e => setForm(f => ({ ...f, reference: e.target.value }))}
            placeholder="Reference (e.g. John 3:16)"
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-400"
          />
          <textarea
            value={form.text}
            onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
            placeholder="Verse text..."
            rows={4}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-400 resize-none"
          />
          <input
            value={form.translation}
            onChange={e => setForm(f => ({ ...f, translation: e.target.value }))}
            placeholder="Translation (NIV, ESV, KJV…)"
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 rounded-xl text-white font-semibold"
          >
            {editId ? 'Save Changes' : 'Add Verse'}
          </button>
        </form>
      )}

      {/* Verse list */}
      <div className="space-y-3">
        {verses.map(verse => (
          <div key={verse.id} className="bg-white rounded-xl shadow-sm p-4 flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 text-sm">{verse.reference}</p>
              <p className="text-xs text-indigo-400 mb-1">{verse.translation}</p>
              <p className="text-sm text-gray-500 line-clamp-2">{verse.text}</p>
            </div>
            <div className="flex flex-col gap-2 flex-shrink-0">
              <button
                onClick={() => startEdit(verse)}
                className="p-1.5 text-gray-400 hover:text-indigo-600"
                aria-label="Edit"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => onDelete(verse.id)}
                className="p-1.5 text-gray-400 hover:text-red-500"
                aria-label="Delete"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
