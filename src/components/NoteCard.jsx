import React from 'react';
import { useNotes } from '../context/NotesContext';
import { formatDate } from '../utils/dateFormat';
import { truncateText } from '../utils/helpers';
import '../assets/styles/NoteCard.css';

export default function NoteCard({ note }) {
  const { activeNoteId, setActiveNoteId, deleteNote, togglePinNote } = useNotes();
  const isActive = note.id === activeNoteId;

  return (
    <div
      className={`note-card ${isActive ? 'active' : ''} ${note.isPinned ? 'pinned' : ''}`}
      onClick={() => setActiveNoteId(note.id)}
    >
      <div className="note-card-header">
        <h4>{note.title || 'Untitled Note'}</h4>
        <button
          className="pin-btn"
          onClick={(e) => {
            e.stopPropagation();
            togglePinNote(note.id);
          }}
        >
          {note.isPinned ? '📌' : '📍'}
        </button>
      </div>

      <p className="note-card-excerpt">{truncateText(note.content, 70)}</p>

      <div className="note-card-footer">
        <span className="date">{formatDate(note.updatedAt)}</span>
        <button
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            deleteNote(note.id);
          }}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}