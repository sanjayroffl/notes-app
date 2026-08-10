import React from 'react';
import { useNotes } from '../context/NotesContext';

const FOLDERS = ['All', 'General', 'Work', 'Personal', 'Ideas'];

export default function FolderList() {
  const { selectedFolder, setSelectedFolder } = useNotes();

  return (
    <ul className="folder-list">
      {FOLDERS.map((folder) => (
        <li
          key={folder}
          className={selectedFolder === folder ? 'active' : ''}
          onClick={() => setSelectedFolder(folder)}
        >
          📂 {folder}
        </li>
      ))}
    </ul>
  );
}