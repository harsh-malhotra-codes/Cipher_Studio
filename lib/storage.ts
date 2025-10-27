// localStorage utilities for CipherStudio

const STORAGE_KEY = 'cipherstudio';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface FileItem {
  id: string;
  projectId: string;
  parentId: string | null;
  name: string;
  type: 'file' | 'folder';
  content?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  rootFolderId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppState {
  user: User;
  projects: Project[];
  files: FileItem[];
  openTabs?: string[];
  activeProjectId?: string;
}

const defaultState: AppState = {
  user: { id: '1', name: 'Guest', email: 'guest@local' },
  projects: [],
  files: [],
};

export const loadState = (): AppState => {
  if (typeof window === 'undefined') return defaultState;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultState;
  } catch (error) {
    console.error('Error loading state:', error);
    return defaultState;
  }
};

export const saveState = (state: AppState): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Error saving state:', error);
  }
};

export const clearState = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
};
