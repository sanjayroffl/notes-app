// src/context/NotesContext.jsx
import React, { createContext, useContext, useState } from 'react';

const NotesContext = createContext();

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([
    { id: 1, title: 'Welcome Note', content: 'This is your first note!', folder: 'General', tags: ['Welcome'] }
  ]);
  const [folders] = useState(['General', 'Work', 'Personal', 'Ideas']);
  const [activeFolder, setActiveFolder] = useState('General');
  const [activeNote, setActiveNote] = useState(notes[0]);

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title: 'New Note',
      content: '',
      folder: activeFolder,
      tags: [],
    };
    setNotes([newNote, ...notes]);
    setActiveNote(newNote);
  };

  const updateNote = (updatedNote) => {
    setNotes(notes.map((n) => (n.id === updatedNote.id ? updatedNote : n)));
    setActiveNote(updatedNote);
  };

  const deleteNote = (id) => {
    const filtered = notes.filter((n) => n.id !== id);
    setNotes(filtered);
    if (activeNote?.id === id) {
      setActiveNote(filtered[0] || null);
    }
  };

  return (
    <NotesContext.Provider
      value={{
        notes: notes.filter((n) => !activeFolder || n.folder === activeFolder),
        folders,
        activeFolder,
        setActiveFolder,
        activeNote,
        setActiveNote,
        addNote,
        updateNote,
        deleteNote,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export const useNotes = () => useContext(NotesContext);