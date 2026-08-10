import { STORAGE_KEYS } from '../utils/constants';

export const noteService = {
  getNotes: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.NOTES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to fetch notes:', error);
      return [];
    }
  },

  saveNotes: (notes) => {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
    } catch (error) {
      console.error('Failed to save notes:', error);
    }
  },

  clearAllNotes: () => {
    localStorage.removeItem(STORAGE_KEYS.NOTES);
  },
};