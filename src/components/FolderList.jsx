import React from 'react';
import { useNotes } from '../hooks/useNotes';
import { DEFAULT_FOLDERS } from '../utils/constants';

export default function FolderList() {
  const {
    folders = DEFAULT_FOLDERS,
    activeFolder,
    selectedFolder,
    setActiveFolder,
    setSelectedFolder
  } = useNotes() || {};

  const currentFolder = activeFolder || selectedFolder || 'All';
  const handleSelect = setSelectedFolder || setActiveFolder;

  return (
    <ul className="folder-list">
      {(folders || DEFAULT_FOLDERS).map((folder) => (
        <li
          key={folder}
          className={currentFolder === folder ? 'active' : ''}
          onClick={() => handleSelect && handleSelect(folder)}
        >
          📂 {folder}
        </li>
      ))}
    </ul>
  );
}
