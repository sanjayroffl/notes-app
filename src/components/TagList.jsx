import React from 'react';
import { useNotes } from '../context/NotesContext';

export default function TagList() {
  const { allNotes, selectedTag, setSelectedTag } = useNotes();

  // Extract unique tags from all notes
  const allTags = Array.from(new Set(allNotes.flatMap((n) => n.tags || [])));

  return (
    <div className="tag-list">
      <span
        className={`tag-chip ${selectedTag === null ? 'active' : ''}`}
        onClick={() => setSelectedTag(null)}
      >
        All Tags
      </span>
      {allTags.map((tag) => (
        <span
          key={tag}
          className={`tag-chip ${selectedTag === tag ? 'active' : ''}`}
          onClick={() => setSelectedTag(tag)}
        >
          #{tag}
        </span>
      ))}
    </div>
  );
}