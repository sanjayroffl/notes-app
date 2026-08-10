// src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="glass-panel" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div className="navbar-brand">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.5rem', filter: 'drop-shadow(0 0 8px rgba(99, 102, 241, 0.6))' }}>✨</span>
          <h1 style={{ fontSize: '1.25rem', fontWeight: '700', background: 'linear-gradient(135deg, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            NotesGlass
          </h1>
        </Link>
      </div>

      <SearchBar />

      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <ThemeToggle />
        
        {isAuthenticated ? (
          <>
            <Link to="/profile" className="btn-secondary" style={{ textDecoration: 'none' }}>👤 Profile</Link>
            <Link to="/settings" className="btn-secondary" style={{ textDecoration: 'none' }}>⚙️ Settings</Link>
            <button className="btn-primary" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-secondary" style={{ textDecoration: 'none' }}>Sign In</Link>
            <Link to="/register" className="btn-primary" style={{ textDecoration: 'none' }}>Register</Link>
          </>
        )}
      </div>
    </header>
  );
}