// src/pages/Home.jsx
import React from 'react';
import Sidebar from '../components/Sidebar';
import NoteList from '../components/NoteList';
import NoteEditor from '../components/NoteEditor';

export default function Home() {
  return (
    <div className="main-content">
      <Sidebar />
      <NoteList />
      <NoteEditor />
    </div>
  );
}