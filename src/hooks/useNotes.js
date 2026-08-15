import { useContext } from 'react';
import { NotesContext } from '../context/notesContext';

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
};
