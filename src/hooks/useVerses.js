import { useState, useEffect } from 'react';
import { DEFAULT_VERSES } from '../data/verses';

export function useVerses() {
  const [verses, setVerses] = useState(() => {
    try {
      const stored = localStorage.getItem('bible-memory-verses');
      return stored ? JSON.parse(stored) : DEFAULT_VERSES;
    } catch {
      return DEFAULT_VERSES;
    }
  });

  useEffect(() => {
    localStorage.setItem('bible-memory-verses', JSON.stringify(verses));
  }, [verses]);

  function addVerse(reference, text, translation = 'NIV') {
    const id = Date.now().toString();
    setVerses(prev => [...prev, { id, reference, text, translation }]);
  }

  function updateVerse(id, updates) {
    setVerses(prev => prev.map(v => v.id === id ? { ...v, ...updates } : v));
  }

  function deleteVerse(id) {
    setVerses(prev => prev.filter(v => v.id !== id));
  }

  return { verses, addVerse, updateVerse, deleteVerse };
}
