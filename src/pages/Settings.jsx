import React from 'react';
import { useTheme } from '../hooks/useTheme';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{ padding: '30px', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
      <div className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2>Settings</h2>
        <div style={{ marginTop: '10px' }}>
          <h3>Appearance</h3>
          <p style={{ margin: '10px 0', fontSize: '14px', color: 'var(--text-secondary)' }}>
            Current Mode: <strong style={{ color: 'var(--text-primary)', textTransform: 'capitalize' }}>{theme}</strong>
          </p>
          <button type="button" className="btn-primary" onClick={toggleTheme}>
            Toggle to {theme === 'light' ? 'Dark' : 'Light'} Mode
          </button>
        </div>
      </div>
    </div>
  );
}
