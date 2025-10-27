# CipherStudio

A browser-based React IDE similar to CodeSandbox, built with Next.js, Sandpack, and localStorage for persistence.

## Features

- **File Explorer**: Tree view with drag & drop, context menu for create/rename/delete
- **Code Editor**: Multi-tab support with Monaco editor via Sandpack
- **Live Preview**: Real-time React app preview
- **Persistence**: All data stored in localStorage
- **Theme Toggle**: Light/Dark mode
- **User Management**: Fake login/logout
- **Project Management**: Create, rename, delete projects
- **Auto-save**: Debounced save on changes

## Tech Stack

- **Frontend**: Next.js (App Router), React, TypeScript
- **Editor & Preview**: Sandpack by CodeSandbox
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context + useReducer
- **Persistence**: localStorage

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd cipherstudio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. On first visit, a default project "My React App" is created.
2. Use the File Explorer to create new files/folders, rename, or delete.
3. Click on files to open them in the editor.
4. Edit code in the Sandpack editor; changes are auto-saved to localStorage.
5. View live preview in the right panel.
6. Use tabs to switch between open files.
7. Toggle theme with the sun/moon icon.
8. Edit user name via the user menu.

## Project Structure

```
cipherstudio/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page
│   ├── ide/page.tsx        # Main IDE page
│   └── globals.css         # Global styles
├── components/
│   ├── FileExplorer.tsx    # File tree with context menu
│   ├── EditorTabs.tsx      # Multi-tab support
│   ├── ThemeToggle.tsx     # Light/Dark toggle
│   └── UserMenu.tsx        # User management
├── context/
│   └── ProjectContext.tsx  # Global state management
├── lib/
│   ├── storage.ts          # localStorage utilities
│   ├── fileSystem.ts       # File tree operations
│   └── sandpackFiles.ts    # Convert files to Sandpack format
├── package.json
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Building for Production

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License
