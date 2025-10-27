'use client';

import React from 'react';
import { X } from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { findFileById } from '../lib/fileSystem';

interface EditorTabsProps {
  onFileSelect: (fileId: string) => void;
  selectedFileId?: string;
}

const EditorTabs: React.FC<EditorTabsProps> = ({ onFileSelect, selectedFileId }) => {
  const { state, closeTab } = useProject();

  const openTabs = state.openTabs?.map(tabId => findFileById(state.files, tabId)).filter(Boolean) || [];

  return (
    <div className="flex bg-gray-200 dark:bg-gray-800 border-b border-gray-300 dark:border-gray-700">
      {openTabs.map(file => (
        <div
          key={file!.id}
          className={`flex items-center px-4 py-2 cursor-pointer border-r border-gray-300 dark:border-gray-700 ${
            selectedFileId === file!.id ? 'bg-white dark:bg-gray-900' : 'hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
          onClick={() => onFileSelect(file!.id)}
        >
          <span className="mr-2">{file!.name}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeTab(file!.id);
            }}
            className="ml-2 hover:bg-gray-300 dark:hover:bg-gray-600 rounded p-1"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default EditorTabs;
