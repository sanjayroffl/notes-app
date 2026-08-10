import React from 'react';
import { useNotes } from '../context/NotesContext';

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useNotes();

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search title or content..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}