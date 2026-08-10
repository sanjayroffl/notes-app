// src/components/NoteEditor.jsx
import React from 'react';
import { useNotes } from '../context/NotesContext';
import { exportService } from '../services/exportService';
import ExportMenu from './ExportMenu';
import Reminder from './Reminder';
import AudioRecorder from './AudioRecorder';

export default function NoteEditor() {
  const { activeNote, updateNote } = useNotes();

  if (!activeNote) {
    return (
      <div className="glass-panel" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
        <h3>Select or create a note to begin editing</h3>
      </div>
    );
  }

  return (
    <div className="glass-panel" style={{ height: '100%', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
      
      {/* Top Toolbar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
        
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <select
            value={activeNote.folder}
            onChange={(e) => updateNote({ ...activeNote, folder: e.target.value })}
          >
            <option value="General">📂 General</option>
            <option value="Work">💼 Work</option>
            <option value="Personal">👤 Personal</option>
            <option value="Ideas">💡 Ideas</option>
          </select>

          <input
            type="text"
            placeholder="Tags (comma separated)..."
            value={activeNote.tags ? activeNote.tags.join(', ') : ''}
            onChange={(e) =>
              updateNote({
                ...activeNote,
                tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean),
              })
            }
          />
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button 
            type="button" 
            className="btn-secondary" 
            onClick={() => exportService.toPDF(activeNote)}
          >
            📄 PDF
          </button>
          
          <button 
            type="button" 
            className="btn-secondary" 
            onClick={() => exportService.toWord(activeNote)}
          >
            📝 Word
          </button>

          <ExportMenu note={activeNote} />
        </div>
      </div>

      {/* Reminder & Audio Utilities */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', padding: '12px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
        <Reminder
          note={activeNote}
          onSaveReminder={(time) => updateNote({ ...activeNote, reminder: time, reminderTriggered: false })}
        />
        <AudioRecorder
          note={activeNote}
          onSaveAudio={(audioBase64) => updateNote({ ...activeNote, audioUrl: audioBase64 })}
        />
      </div>

      {/* Note Inputs */}
      <input
        type="text"
        placeholder="Note Title..."
        value={activeNote.title}
        onChange={(e) => updateNote({ ...activeNote, title: e.target.value })}
        style={{ fontSize: '1.5rem', fontWeight: '700', background: 'transparent', border: 'none', borderBottom: '1px solid var(--glass-border)', borderRadius: '0', padding: '8px 0' }}
      />

      <textarea
        placeholder="Type your note here..."
        value={activeNote.content}
        onChange={(e) => updateNote({ ...activeNote, content: e.target.value })}
        style={{ flex: 1, minHeight: '300px', background: 'transparent', border: 'none', resize: 'none', lineHeight: '1.6', fontSize: '1rem' }}
      />
    </div>
  );
}