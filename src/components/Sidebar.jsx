// src/components/Sidebar.jsx
import React from 'react';
import { useNotes } from '../hooks/useNotes';
import TagList from './TagList';

export default function Sidebar() {
  const { folders = [], activeFolder, setActiveFolder, addNote } = useNotes() || {};

  return (
    <aside className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto' }}>
      <button className="btn-primary" onClick={addNote} style={{ width: '100%', padding: '12px' }}>
        ✨ New Note
      </button>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', letterSpacing: '1px', textTransform: 'uppercase' }}>
          Folders
        </span>

        {(folders || []).map((folder) => {
          const isActive = activeFolder === folder;
          return (
            <div
              key={folder}
              onClick={() => setActiveFolder && setActiveFolder(folder)}
              style={{
                padding: '10px 14px',
                borderRadius: '12px',
                cursor: 'pointer',
                background: isActive ? 'rgba(99, 102, 241, 0.25)' : 'transparent',
                border: isActive ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
                color: isActive ? '#fff' : 'var(--text-secondary)',
                fontWeight: isActive ? '600' : '400',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transform: isActive ? 'translateX(6px)' : 'none',
                boxShadow: isActive ? '0 4px 20px rgba(99, 102, 241, 0.2)' : 'none',
              }}
            >
              <span>{folder === 'All' ? '📑' : folder === 'General' ? '📂' : folder === 'Work' ? '💼' : folder === 'Personal' ? '👤' : '💡'}</span>
              <span>{folder}</span>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', letterSpacing: '1px', textTransform: 'uppercase' }}>
          Tags
        </span>
        <TagList />
      </div>
    </aside>
  );
}
