import React from 'react';
import { useNotes } from '../hooks/useNotes';
import NoteCard from './NoteCard';
import EmptyState from './EmptyState';

export default function NoteList() {
  const { notes = [] } = useNotes() || {};

  if (!notes || notes.length === 0) {
    return (
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <EmptyState message="No notes found." />
      </div>
    );
  }

  // Sort pinned notes to top
  const sortedNotes = [...notes].sort((a, b) => Number(b.isPinned || 0) - Number(a.isPinned || 0));

  return (
    <div
      className="glass-panel note-list"
      style={{
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        overflowY: 'auto',
        height: '100%',
      }}
    >
      {sortedNotes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  );
}
