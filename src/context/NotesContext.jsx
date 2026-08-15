// src/context/NotesContext.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { noteService } from '../services/noteService';
import { DEFAULT_FOLDERS } from '../utils/constants';
import { NotesContext } from './notesContext';

const INITIAL_NOTES = [
  {
    id: 'note_1',
    title: 'Welcome Note',
    content: 'Welcome to your Notes App! You can create, organize, tag, record audio, set reminders, and export your notes to PDF or Word.',
    folder: 'General',
    tags: ['Welcome', 'Guide'],
    isPinned: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    reminder: '',
    reminderTriggered: false,
    audioUrl: '',
  },
  {
    id: 'note_2',
    title: 'Project Ideas',
    content: '1. Voice notes with built-in audio recording\n2. Real-time note filtering by tags and folders\n3. Export notes to PDF and Word documents',
    folder: 'Ideas',
    tags: ['Ideas', 'Project'],
    isPinned: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    reminder: '',
    reminderTriggered: false,
    audioUrl: '',
  }
];

export function NotesProvider({ children }) {
  const [allNotes, setAllNotes] = useState(() => {
    const saved = noteService.getNotes();
    return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_NOTES;
  });

  const [folders] = useState(DEFAULT_FOLDERS);
  const [activeFolder, setActiveFolder] = useState('All');
  const [selectedTag, setSelectedTag] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNote, setActiveNote] = useState(() => allNotes[0] || null);

  // Synchronize notes to localStorage
  useEffect(() => {
    noteService.saveNotes(allNotes);
  }, [allNotes]);

  // Check reminders periodically
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      setAllNotes((prevNotes) =>
        prevNotes.map((note) => {
          if (note.reminder && !note.reminderTriggered) {
            const reminderTime = new Date(note.reminder).getTime();
            if (!isNaN(reminderTime) && reminderTime <= now) {
              alert(`⏰ Reminder: "${note.title || 'Untitled Note'}"`);
              return { ...note, reminderTriggered: true };
            }
          }
          return note;
        })
      );
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const addNote = () => {
    const newNote = {
      id: 'note_' + Date.now(),
      title: 'New Note',
      content: '',
      folder: activeFolder && activeFolder !== 'All' ? activeFolder : 'General',
      tags: selectedTag ? [selectedTag] : [],
      isPinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      reminder: '',
      reminderTriggered: false,
      audioUrl: '',
    };
    setAllNotes((prev) => [newNote, ...prev]);
    setActiveNote(newNote);
  };

  const updateNote = (updatedNote) => {
    const noteWithTimestamp = {
      ...updatedNote,
      updatedAt: new Date().toISOString(),
    };
    setAllNotes((prev) =>
      prev.map((n) => (n.id === updatedNote.id ? noteWithTimestamp : n))
    );
    setActiveNote(noteWithTimestamp);
  };

  const deleteNote = (id) => {
    setAllNotes((prev) => {
      const remaining = prev.filter((n) => n.id !== id);
      if (activeNote?.id === id) {
        setActiveNote(remaining[0] || null);
      }
      return remaining;
    });
  };

  const togglePinNote = (id) => {
    setAllNotes((prev) =>
      prev.map((n) => {
        if (n.id === id) {
          const updated = { ...n, isPinned: !n.isPinned, updatedAt: new Date().toISOString() };
          if (activeNote?.id === id) {
            setActiveNote(updated);
          }
          return updated;
        }
        return n;
      })
    );
  };

  const setActiveNoteId = (id) => {
    const found = allNotes.find((n) => n.id === id);
    if (found) {
      setActiveNote(found);
    }
  };

  // Filter notes based on activeFolder, selectedTag, and searchQuery
  const filteredNotes = useMemo(() => {
    return allNotes.filter((note) => {
      const matchesFolder =
        !activeFolder || activeFolder === 'All' || note.folder === activeFolder;
      const matchesTag =
        !selectedTag || (Array.isArray(note.tags) && note.tags.includes(selectedTag));
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        (note.title && note.title.toLowerCase().includes(query)) ||
        (note.content && note.content.toLowerCase().includes(query));

      return matchesFolder && matchesTag && matchesSearch;
    });
  }, [allNotes, activeFolder, selectedTag, searchQuery]);

  return (
    <NotesContext.Provider
      value={{
        notes: filteredNotes,
        allNotes,
        folders,
        activeFolder,
        setActiveFolder,
        selectedFolder: activeFolder,
        setSelectedFolder: setActiveFolder,
        selectedTag,
        setSelectedTag,
        searchQuery,
        setSearchQuery,
        activeNote,
        setActiveNote,
        activeNoteId: activeNote?.id || null,
        setActiveNoteId,
        addNote,
        updateNote,
        deleteNote,
        togglePinNote,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}
