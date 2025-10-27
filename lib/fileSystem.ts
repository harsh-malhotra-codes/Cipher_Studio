import { FileItem } from './storage';

// Utility functions for file system operations

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const buildFileTree = (files: FileItem[]): (FileItem & { children: FileItem[] })[] => {
  const fileMap = new Map<string, FileItem & { children: FileItem[] }>();
  const rootFiles: (FileItem & { children: FileItem[] })[] = [];

  // Initialize all files with children array
  files.forEach(file => {
    fileMap.set(file.id, { ...file, children: [] });
  });

  // Build the tree
  files.forEach(file => {
    const fileWithChildren = fileMap.get(file.id)!;
    if (file.parentId) {
      const parent = fileMap.get(file.parentId);
      if (parent) {
        parent.children.push(fileWithChildren);
      }
    } else {
      rootFiles.push(fileWithChildren);
    }
  });

  return rootFiles;
};

export const findFileById = (files: FileItem[], id: string): FileItem | undefined => {
  return files.find(file => file.id === id);
};

export const getFilesInFolder = (files: FileItem[], folderId: string): FileItem[] => {
  return files.filter(file => file.parentId === folderId);
};

export const getPath = (files: FileItem[], fileId: string): string => {
  const file = findFileById(files, fileId);
  if (!file) return '';

  let path = file.name;
  let currentId = file.parentId;

  while (currentId) {
    const parent = findFileById(files, currentId);
    if (parent) {
      path = `${parent.name}/${path}`;
      currentId = parent.parentId;
    } else {
      break;
    }
  }

  return path;
};

export const isDescendant = (files: FileItem[], ancestorId: string, descendantId: string): boolean => {
  let currentId = descendantId;
  while (currentId) {
    const file = findFileById(files, currentId);
    if (!file) return false;
    if (file.parentId === ancestorId) return true;
    currentId = file.parentId!;
  }
  return false;
};
