import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return <div style={{ padding: '30px' }}>Please log in to view profile.</div>;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div style={{ padding: '30px', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
      <div className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2>User Profile</h2>
        <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>User ID:</strong> {user.id}</p>
        </div>
        <button className="btn-secondary" style={{ alignSelf: 'flex-start', marginTop: '12px' }} onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </div>
  );
}
