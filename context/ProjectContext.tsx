'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppState, User, Project, FileItem, loadState, saveState } from '../lib/storage';
import { generateId, buildFileTree } from '../lib/fileSystem';
import { defaultFiles } from '../lib/sandpackFiles';

interface ProjectContextType {
  state: AppState;
  dispatch: React.Dispatch<ProjectAction>;
  createProject: (name: string) => void;
  deleteProject: (id: string) => void;
  renameProject: (id: string, name: string) => void;
  createFile: (projectId: string, parentId: string | null, name: string, type: 'file' | 'folder') => void;
  deleteFile: (id: string) => void;
  renameFile: (id: string, name: string) => void;
  updateFileContent: (id: string, content: string) => void;
  openTab: (fileId: string) => void;
  closeTab: (fileId: string) => void;
  setActiveProject: (projectId: string) => void;
  updateUser: (user: User) => void;
}

type ProjectAction =
  | { type: 'LOAD_STATE'; payload: AppState }
  | { type: 'CREATE_PROJECT'; payload: { name: string } }
  | { type: 'DELETE_PROJECT'; payload: { id: string } }
  | { type: 'RENAME_PROJECT'; payload: { id: string; name: string } }
  | { type: 'CREATE_FILE'; payload: { projectId: string; parentId: string | null; name: string; type: 'file' | 'folder' } }
  | { type: 'DELETE_FILE'; payload: { id: string } }
  | { type: 'RENAME_FILE'; payload: { id: string; name: string } }
  | { type: 'UPDATE_FILE_CONTENT'; payload: { id: string; content: string } }
  | { type: 'OPEN_TAB'; payload: { fileId: string } }
  | { type: 'CLOSE_TAB'; payload: { fileId: string } }
  | { type: 'SET_ACTIVE_PROJECT'; payload: { projectId: string } }
  | { type: 'UPDATE_USER'; payload: { user: User } };

const initialState: AppState = {
  user: { id: '1', name: 'Guest', email: 'guest@local' },
  projects: [],
  files: [],
};

const projectReducer = (state: AppState, action: ProjectAction): AppState => {
  let newState: AppState;
  switch (action.type) {
    case 'LOAD_STATE':
      return action.payload;
    case 'CREATE_PROJECT':
      const newProject: Project = {
        id: generateId(),
        name: action.payload.name,
        rootFolderId: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const rootFolder: FileItem = {
        id: newProject.rootFolderId,
        projectId: newProject.id,
        parentId: null,
        name: action.payload.name,
        type: 'folder',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      newState = {
        ...state,
        projects: [...state.projects, newProject],
        files: [...state.files, rootFolder],
      };
      // Add default files
      Object.entries(defaultFiles).forEach(([path, { code }]) => {
        const parts = path.split('/');
        let parentId = newProject.rootFolderId;
        for (let i = 0; i < parts.length - 1; i++) {
          const folder = state.files.find(f => f.parentId === parentId && f.name === parts[i] && f.type === 'folder');
          if (folder) {
            parentId = folder.id;
          }
        }
        const file: FileItem = {
          id: generateId(),
          projectId: newProject.id,
          parentId,
          name: parts[parts.length - 1],
          type: 'file',
          content: code,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        newState.files.push(file);
      });
      return newState;
    case 'DELETE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter(p => p.id !== action.payload.id),
        files: state.files.filter(f => f.projectId !== action.payload.id),
      };
    case 'RENAME_PROJECT':
      return {
        ...state,
        projects: state.projects.map(p =>
          p.id === action.payload.id ? { ...p, name: action.payload.name, updatedAt: new Date().toISOString() } : p
        ),
        files: state.files.map(f =>
          f.id === action.payload.id ? { ...f, name: action.payload.name, updatedAt: new Date().toISOString() } : f
        ),
      };
    case 'CREATE_FILE':
      const newFile: FileItem = {
        id: generateId(),
        projectId: action.payload.projectId,
        parentId: action.payload.parentId,
        name: action.payload.name,
        type: action.payload.type,
        content: action.payload.type === 'file' ? '' : undefined,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return {
        ...state,
        files: [...state.files, newFile],
      };
    case 'DELETE_FILE':
      return {
        ...state,
        files: state.files.filter(f => f.id !== action.payload.id && f.parentId !== action.payload.id),
      };
    case 'RENAME_FILE':
      return {
        ...state,
        files: state.files.map(f =>
          f.id === action.payload.id ? { ...f, name: action.payload.name, updatedAt: new Date().toISOString() } : f
        ),
      };
    case 'UPDATE_FILE_CONTENT':
      return {
        ...state,
        files: state.files.map(f =>
          f.id === action.payload.id ? { ...f, content: action.payload.content, updatedAt: new Date().toISOString() } : f
        ),
      };
    case 'OPEN_TAB':
      return {
        ...state,
        openTabs: state.openTabs ? [...new Set([...state.openTabs, action.payload.fileId])] : [action.payload.fileId],
      };
    case 'CLOSE_TAB':
      return {
        ...state,
        openTabs: state.openTabs ? state.openTabs.filter(id => id !== action.payload.fileId) : [],
      };
    case 'SET_ACTIVE_PROJECT':
      return {
        ...state,
        activeProjectId: action.payload.projectId,
      };
    case 'UPDATE_USER':
      return {
        ...state,
        user: action.payload.user,
      };
    default:
      return state;
  }
};

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(projectReducer, initialState);

  useEffect(() => {
    const loadedState = loadState();
    dispatch({ type: 'LOAD_STATE', payload: loadedState });
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const createProject = (name: string) => {
    dispatch({ type: 'CREATE_PROJECT', payload: { name } });
  };

  const deleteProject = (id: string) => {
    dispatch({ type: 'DELETE_PROJECT', payload: { id } });
  };

  const renameProject = (id: string, name: string) => {
    dispatch({ type: 'RENAME_PROJECT', payload: { id, name } });
  };

  const createFile = (projectId: string, parentId: string | null, name: string, type: 'file' | 'folder') => {
    dispatch({ type: 'CREATE_FILE', payload: { projectId, parentId, name, type } });
  };

  const deleteFile = (id: string) => {
    dispatch({ type: 'DELETE_FILE', payload: { id } });
  };

  const renameFile = (id: string, name: string) => {
    dispatch({ type: 'RENAME_FILE', payload: { id, name } });
  };

  const updateFileContent = (id: string, content: string) => {
    dispatch({ type: 'UPDATE_FILE_CONTENT', payload: { id, content } });
  };

  const openTab = (fileId: string) => {
    dispatch({ type: 'OPEN_TAB', payload: { fileId } });
  };

  const closeTab = (fileId: string) => {
    dispatch({ type: 'CLOSE_TAB', payload: { fileId } });
  };

  const setActiveProject = (projectId: string) => {
    dispatch({ type: 'SET_ACTIVE_PROJECT', payload: { projectId } });
  };

  const updateUser = (user: User) => {
    dispatch({ type: 'UPDATE_USER', payload: { user } });
  };

  return (
    <ProjectContext.Provider
      value={{
        state,
        dispatch,
        createProject,
        deleteProject,
        renameProject,
        createFile,
        deleteFile,
        renameFile,
        updateFileContent,
        openTab,
        closeTab,
        setActiveProject,
        updateUser,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};
