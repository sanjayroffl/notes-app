// src/components/Reminder.jsx
import React, { useState, useEffect } from 'react';

export default function Reminder({ note, onSaveReminder }) {
  const [reminderTime, setReminderTime] = useState(note?.reminder || '');

  useEffect(() => {
    setReminderTime(note?.reminder || '');
  }, [note?.id, note?.reminder]);

  const handleSave = () => {
    if (onSaveReminder) {
      onSaveReminder(reminderTime);
    }
  };

  return (
    <div className="reminder-container" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
      <label style={{ fontSize: '12px', fontWeight: 'bold' }}>⏰ Reminder:</label>
      <input
        type="datetime-local"
        value={reminderTime}
        onChange={(e) => setReminderTime(e.target.value)}
        style={{ padding: '4px 8px', borderRadius: '4px' }}
      />
      <button type="button" className="btn-secondary" onClick={handleSave} style={{ padding: '6px 10px', fontSize: '12px' }}>
        Set Reminder
      </button>
      {note?.reminder && (
        <span style={{ fontSize: '11px', color: 'var(--accent-primary, #6366f1)' }}>
          Active: {new Date(note.reminder).toLocaleString()}
        </span>
      )}
    </div>
  );
}
