import React from 'react';
import { useNotes } from '../hooks/useNotes';
import { formatDate } from '../utils/dateFormat';
import { truncateText } from '../utils/helpers';
import '../assets/styles/NoteCard.css';

export default function NoteCard({ note }) {
  const {
    activeNote,
    activeNoteId,
    setActiveNote,
    setActiveNoteId,
    deleteNote,
    togglePinNote
  } = useNotes() || {};

  const currentActiveId = activeNoteId || activeNote?.id;
  const isActive = note.id === currentActiveId;

  const handleSelect = () => {
    if (setActiveNoteId) {
      setActiveNoteId(note.id);
    } else if (setActiveNote) {
      setActiveNote(note);
    }
  };

  return (
    <div
      className={`note-card ${isActive ? 'active' : ''} ${note.isPinned ? 'pinned' : ''}`}
      onClick={handleSelect}
    >
      <div className="note-card-header">
        <h4>{note.title || 'Untitled Note'}</h4>
        <button
          type="button"
          className="pin-btn"
          title={note.isPinned ? 'Unpin note' : 'Pin note to top'}
          onClick={(e) => {
            e.stopPropagation();
            if (togglePinNote) togglePinNote(note.id);
          }}
        >
          {note.isPinned ? '📌' : '📍'}
        </button>
      </div>

      <p className="note-card-excerpt">{truncateText(note.content || '', 70)}</p>

      <div className="note-card-footer">
        <span className="date">{formatDate(note.updatedAt || note.createdAt)}</span>
        <button
          type="button"
          className="delete-btn"
          title="Delete note"
          onClick={(e) => {
            e.stopPropagation();
            if (deleteNote) deleteNote(note.id);
          }}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
