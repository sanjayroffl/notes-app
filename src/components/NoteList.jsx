import React from 'react';
import { useNotes } from '../context/NotesContext';
import NoteCard from './NoteCard';
import EmptyState from './EmptyState';

export default function NoteList() {
  const { notes } = useNotes();

  if (notes.length === 0) {
    return <EmptyState message="No notes found." />;
  }

  // Sort pinned notes to top
  const sortedNotes = [...notes].sort((a, b) => Number(b.isPinned) - Number(a.isPinned));

  return (
    <div className="note-list">
      {sortedNotes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  );
}