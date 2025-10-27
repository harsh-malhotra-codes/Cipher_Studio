'use client';

import React, { useState, useEffect } from 'react';
import { Sandpack } from '@codesandbox/sandpack-react';
import { sandpackDark } from '@codesandbox/sandpack-themes';
import FileExplorer from '../../components/FileExplorer';
import EditorTabs from '../../components/EditorTabs';
import ThemeToggle from '../../components/ThemeToggle';
import UserMenu from '../../components/UserMenu';
import { useProject } from '../../context/ProjectContext';
import { fileTreeToSandpack } from '../../lib/sandpackFiles';
import { findFileById } from '../../lib/fileSystem';

const IDEPage: React.FC = () => {
  const { state, openTab, setActiveProject, createProject, updateFileContent } = useProject();
  const [selectedFileId, setSelectedFileId] = useState<string | undefined>();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    if (state.projects.length > 0 && !state.activeProjectId) {
      setActiveProject(state.projects[0].id);
    }
  }, [state.projects, state.activeProjectId, setActiveProject]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const handleFileSelect = (fileId: string) => {
    setSelectedFileId(fileId);
    openTab(fileId);
  };

  const handleFilesChange = (files: Record<string, { code: string }>) => {
    Object.entries(files).forEach(([path, { code }]) => {
      const fileName = path.split('/').pop() || '';
      const file = currentFiles.find(f => f.name === fileName && f.type === 'file');
      if (file) {
        updateFileContent(file.id, code);
      }
    });
  };

  const currentProject = state.projects.find(p => p.id === state.activeProjectId);
  const currentFiles = state.files.filter(f => f.projectId === state.activeProjectId);
  const openTabs = state.openTabs || [];
  const sandpackFiles = fileTreeToSandpack(currentFiles, openTabs);
  const activeFile = selectedFileId ? findFileById(currentFiles, selectedFileId)?.name : undefined;

  if (!currentProject) {
    return <div>Loading...</div>;
  }

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-gray-900">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-gray-800 border-b border-gray-300 dark:border-gray-700">
        <div className="flex items-center">
          <h1 className="text-xl font-bold mr-4">CipherStudio</h1>
          <span className="text-gray-600 dark:text-gray-400">{currentProject.name}</span>
        </div>
        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <UserMenu />
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* File Explorer */}
        <div className="w-64 border-r border-gray-300 dark:border-gray-700">
          <FileExplorer onFileSelect={handleFileSelect} selectedFileId={selectedFileId} />
        </div>

        {/* Editor and Preview */}
        <div className="flex-1 flex flex-col">
          {/* Editor Tabs */}
          <EditorTabs onFileSelect={handleFileSelect} selectedFileId={selectedFileId} />

          {/* Sandpack Editor and Preview */}
          <div className="flex-1">
            <Sandpack
              template="react"
              files={sandpackFiles}
              options={{
                showTabs: true,
                showLineNumbers: true,
                wrapContent: true,
                activeFile: activeFile ? `/${activeFile}` : '/src/App.js',
                externalResources: [],
                recompileMode: 'delayed',
                recompileDelay: 500,
              }}
              theme={theme === 'dark' ? sandpackDark : undefined}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IDEPage;
