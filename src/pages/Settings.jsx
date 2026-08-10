import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{ padding: '30px', maxWidth: '600px' }}>
      <h2>Settings</h2>
      <div style={{ marginTop: '20px', padding: '20px', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
        <h3>Appearance</h3>
        <p style={{ margin: '10px 0', fontSize: '14px' }}>Current Mode: <strong>{theme}</strong></p>
        <button className="btn-primary" onClick={toggleTheme}>Toggle Theme</button>
      </div>
    </div>
  );
}