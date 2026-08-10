// src/components/Reminder.jsx
import React, { useState } from 'react';

export default function Reminder({ note, onSaveReminder }) {
  const [reminderTime, setReminderTime] = useState(note?.reminder || '');

  const handleSave = () => {
    if (onSaveReminder) {
      onSaveReminder(reminderTime);
    }
  };

  return (
    <div className="reminder-container" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <label style={{ fontSize: '12px', fontWeight: 'bold' }}>⏰ Reminder:</label>
      <input
        type="datetime-local"
        value={reminderTime}
        onChange={(e) => setReminderTime(e.target.value)}
        style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--border-color)' }}
      />
      <button type="button" className="btn-secondary" onClick={handleSave} style={{ padding: '4px 8px', fontSize: '12px' }}>
        Set Reminder
      </button>
    </div>
  );
}