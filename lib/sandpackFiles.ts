import { FileItem } from './storage';

export const defaultPackageJson = {
  dependencies: {
    react: '18.2.0',
    'react-dom': '18.2.0',
    'react-scripts': '5.0.1',
  },
  main: '/src/index.js',
};

export const defaultFiles: Record<string, { code: string }> = {
  'package.json': {
    code: JSON.stringify(defaultPackageJson, null, 2),
  },
  'public/index.html': {
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#000000" />
  <meta name="description" content="React App" />
  <title>React App</title>
</head>
<body>
  <noscript>You need to enable JavaScript to run this app.</noscript>
  <div id="root"></div>
</body>
</html>`,
  },
  'src/index.js': {
    code: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);`,
  },
  'src/App.js': {
    code: `export default function App() {
  return (
    <div className="p-8 font-bold text-2xl">
      Hello from CipherStudio!
    </div>
  );
}`,
  },
};

export const fileTreeToSandpack = (files: FileItem[], openTabs: string[] = []): Record<string, { code: string }> => {
  const sandpackFiles: Record<string, { code: string }> = {};

  // Add default files if not present
  Object.entries(defaultFiles).forEach(([path, { code }]) => {
    if (!files.some(f => f.name === path.split('/').pop() && f.type === 'file')) {
      sandpackFiles[path] = { code };
    }
  });

  // Add project files
  files.forEach(file => {
    if (file.type === 'file' && file.content) {
      const path = getFilePath(files, file.id);
      sandpackFiles[path] = { code: file.content };
    }
  });

  // Set active file to the first open tab or default
  const activeFile = openTabs.length > 0 ? getFilePath(files, openTabs[0]) : '/src/App.js';

  return sandpackFiles;
};

const getFilePath = (files: FileItem[], fileId: string): string => {
  const file = files.find(f => f.id === fileId);
  if (!file) return '';

  let path = file.name;
  let currentId = file.parentId;

  while (currentId) {
    const parent = files.find(f => f.id === currentId);
    if (parent) {
      path = `${parent.name}/${path}`;
      currentId = parent.parentId;
    } else {
      break;
    }
  }

  return `/${path}`;
};
