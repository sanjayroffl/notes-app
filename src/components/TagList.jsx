import React from 'react';
import { useNotes } from '../hooks/useNotes';

export default function TagList() {
  const { allNotes = [], selectedTag, setSelectedTag } = useNotes() || {};

  // Extract unique tags from all notes
  const allTags = Array.from(new Set((allNotes || []).flatMap((n) => n.tags || []))).filter(Boolean);

  return (
    <div className="tag-list" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
      <span
        className={`tag-chip ${selectedTag === null ? 'active' : ''}`}
        onClick={() => setSelectedTag && setSelectedTag(null)}
        style={{
          fontSize: '12px',
          padding: '4px 10px',
          borderRadius: '12px',
          cursor: 'pointer',
          background: selectedTag === null ? 'var(--accent-primary, #6366f1)' : 'rgba(255, 255, 255, 0.06)',
          color: selectedTag === null ? '#fff' : 'var(--text-secondary)',
          border: '1px solid var(--glass-border, rgba(255, 255, 255, 0.12))',
          transition: 'all 0.2s ease',
        }}
      >
        All
      </span>
      {allTags.map((tag) => {
        const isActive = selectedTag === tag;
        return (
          <span
            key={tag}
            className={`tag-chip ${isActive ? 'active' : ''}`}
            onClick={() => setSelectedTag && setSelectedTag(isActive ? null : tag)}
            style={{
              fontSize: '12px',
              padding: '4px 10px',
              borderRadius: '12px',
              cursor: 'pointer',
              background: isActive ? 'var(--accent-primary, #6366f1)' : 'rgba(255, 255, 255, 0.06)',
              color: isActive ? '#fff' : 'var(--text-secondary)',
              border: '1px solid var(--glass-border, rgba(255, 255, 255, 0.12))',
              transition: 'all 0.2s ease',
            }}
          >
            #{tag}
          </span>
        );
      })}
    </div>
  );
}
