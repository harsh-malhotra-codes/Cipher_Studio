'use client';

import React, { useState } from 'react';
import { User, LogOut } from 'lucide-react';
import { useProject } from '../context/ProjectContext';

const UserMenu: React.FC = () => {
  const { state, updateUser } = useProject();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(state.user.name);

  const handleSave = () => {
    updateUser({ ...state.user, name });
    setIsEditing(false);
  };

  const handleLogout = () => {
    updateUser({ id: '1', name: 'Guest', email: 'guest@local' });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsEditing(!isEditing)}
        className="flex items-center p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
      >
        <User size={20} />
        <span className="ml-2">{state.user.name}</span>
      </button>
      {isEditing && (
        <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded shadow-lg z-50">
          <div className="p-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700"
              placeholder="Enter name"
            />
            <div className="flex justify-end mt-2">
              <button
                onClick={() => setIsEditing(false)}
                className="mr-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-500 text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
          <div className="border-t border-gray-300 dark:border-gray-600 p-2">
            <button
              onClick={handleLogout}
              className="flex items-center w-full text-left px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-700 text-red-500"
            >
              <LogOut size={16} className="mr-2" />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
