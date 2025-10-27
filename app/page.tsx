'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useProject } from '../context/ProjectContext';

const HomePage: React.FC = () => {
  const router = useRouter();
  const { state, createProject } = useProject();

  useEffect(() => {
    if (state.projects.length > 0) {
      router.push('/ide');
    }
  }, [state.projects, router]);

  const handleCreateProject = () => {
    createProject('My React App');
    // Navigation will happen via useEffect when project is created
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to CipherStudio</h1>
        <p className="text-lg mb-8">Your browser-based React IDE</p>
        <button
          onClick={handleCreateProject}
          className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Start Coding
        </button>
      </div>
    </div>
  );
};

export default HomePage;
