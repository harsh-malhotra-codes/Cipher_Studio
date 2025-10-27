'use client';

import React, { useState, useRef } from 'react';
import { ChevronRight, ChevronDown, File, Folder, FolderOpen, Plus, Edit, Trash2 } from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { FileItem } from '../lib/storage';
import { buildFileTree, findFileById, getFilesInFolder } from '../lib/fileSystem';

interface FileExplorerProps {
  onFileSelect: (fileId: string) => void;
  selectedFileId?: string;
}

const FileExplorer: React.FC<FileExplorerProps> = ({ onFileSelect, selectedFileId }) => {
  const { state, createFile, deleteFile, renameFile } = useProject();
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; fileId: string | null } | null>(null);
  const [editingFile, setEditingFile] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const fileTree = buildFileTree(state.files.filter(f => f.projectId === state.activeProjectId));

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const handleContextMenu = (e: React.MouseEvent, fileId: string | null) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, fileId });
  };

  const closeContextMenu = () => {
    setContextMenu(null);
  };

  const handleCreateFile = (type: 'file' | 'folder') => {
    if (contextMenu?.fileId && state.activeProjectId) {
      const file = findFileById(state.files, contextMenu.fileId);
      const parentId = file?.type === 'folder' ? contextMenu.fileId : file?.parentId || null;
      const name = type === 'file' ? 'newfile.js' : 'newfolder';
      createFile(state.activeProjectId, parentId, name, type);
    }
    closeContextMenu();
  };

  const handleDelete = () => {
    if (contextMenu?.fileId) {
      deleteFile(contextMenu.fileId);
    }
    closeContextMenu();
  };

  const handleRename = () => {
    if (contextMenu?.fileId) {
      setEditingFile(contextMenu.fileId);
      const file = findFileById(state.files, contextMenu.fileId);
      setEditName(file?.name || '');
      setTimeout(() => inputRef.current?.focus(), 0);
    }
    closeContextMenu();
  };

  const saveRename = () => {
    if (editingFile && editName.trim()) {
      renameFile(editingFile, editName.trim());
    }
    setEditingFile(null);
    setEditName('');
  };

  const cancelRename = () => {
    setEditingFile(null);
    setEditName('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      saveRename();
    } else if (e.key === 'Escape') {
      cancelRename();
    }
  };

  const renderFile = (file: FileItem & { children: FileItem[] }) => {
    const isExpanded = expandedFolders.has(file.id);
    const isSelected = selectedFileId === file.id;
    const isEditing = editingFile === file.id;

    return (
      <div key={file.id}>
        <div
          className={`flex items-center py-1 px-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 ${
            isSelected ? 'bg-blue-200 dark:bg-blue-800' : ''
          }`}
          onClick={() => {
            if (file.type === 'folder') {
              toggleFolder(file.id);
            } else {
              onFileSelect(file.id);
            }
          }}
          onContextMenu={(e) => handleContextMenu(e, file.id)}
        >
          {file.type === 'folder' ? (
            <>
              {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              {isExpanded ? <FolderOpen size={16} className="ml-1" /> : <Folder size={16} className="ml-1" />}
            </>
          ) : (
            <>
              <div className="w-4" />
              <File size={16} className="ml-1" />
            </>
          )}
          {isEditing ? (
            <input
              ref={inputRef}
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onBlur={saveRename}
              onKeyDown={handleKeyDown}
              className="ml-2 flex-1 bg-transparent border border-gray-300 dark:border-gray-600 rounded px-1"
            />
          ) : (
            <span className="ml-2 flex-1">{file.name}</span>
          )}
        </div>
        {file.type === 'folder' && isExpanded && file.children.length > 0 && (
          <div className="ml-4">
            {file.children.map(renderFile)}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-full bg-gray-100 dark:bg-gray-900 p-2 overflow-auto">
      {fileTree.map(renderFile)}
      {contextMenu && (
        <div
          className="fixed bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded shadow-lg z-50"
          style={{ left: contextMenu.x, top: contextMenu.y }}
          onClick={closeContextMenu}
        >
          <div className="p-2">
            <button
              onClick={() => handleCreateFile('file')}
              className="flex items-center w-full text-left px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <Plus size={16} className="mr-2" />
              New File
            </button>
            <button
              onClick={() => handleCreateFile('folder')}
              className="flex items-center w-full text-left px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <Plus size={16} className="mr-2" />
              New Folder
            </button>
            <button
              onClick={handleRename}
              className="flex items-center w-full text-left px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <Edit size={16} className="mr-2" />
              Rename
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center w-full text-left px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-700 text-red-500"
            >
              <Trash2 size={16} className="mr-2" />
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileExplorer;
