// src/components/ExportMenu.jsx
import React, { useState } from 'react';
import { exportService } from '../services/exportService';

export default function ExportMenu({ note }) {
  const [open, setOpen] = useState(false);

  if (!note) return null;

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button 
        type="button"
        className="btn-secondary" 
        onClick={() => setOpen(!open)}
        style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
      >
        📥 Export ▾
      </button>

      {open && (
        <div 
          className="export-dropdown" 
          style={{
            position: 'absolute',
            right: 0,
            top: '110%',
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            minWidth: '180px',
            overflow: 'hidden'
          }}
        >
          <button 
            style={menuItemStyle} 
            onClick={() => { exportService.toPDF(note); setOpen(false); }}
          >
            📄 Export to PDF (.pdf)
          </button>
          
          <button 
            style={menuItemStyle} 
            onClick={() => { exportService.toWord(note); setOpen(false); }}
          >
            📝 Export to Word (.doc)
          </button>
          
          <button 
            style={menuItemStyle} 
            onClick={() => { exportService.toTXT(note); setOpen(false); }}
          >
            📋 Export to Text (.txt)
          </button>
        </div>
      )}
    </div>
  );
}

const menuItemStyle = {
  padding: '10px 14px',
  background: 'none',
  border: 'none',
  textAlign: 'left',
  cursor: 'pointer',
  color: 'var(--text-primary)',
  fontSize: '13px',
  borderBottom: '1px solid var(--border-color)',
  transition: 'background-color 0.2s',
};