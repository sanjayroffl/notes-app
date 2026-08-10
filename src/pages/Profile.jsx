import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, logout } = useAuth();

  if (!user) return <div>Please log in to view profile.</div>;

  return (
    <div style={{ padding: '30px', maxWidth: '600px' }}>
      <h2>User Profile</h2>
      <div style={{ marginTop: '20px', padding: '20px', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <button className="btn-danger" style={{ marginTop: '20px' }} onClick={logout}>Log Out</button>
      </div>
    </div>
  );
}